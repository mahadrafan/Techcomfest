begin;

create table public.shifts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  started_at timestamptz not null,
  ended_at timestamptz,
  revision integer not null default 0 check (revision >= 0),
  check (ended_at >= started_at)
);

create index shifts_user_latest_idx on public.shifts (user_id, started_at desc, id desc);
create unique index shifts_one_active_per_user on public.shifts (user_id) where ended_at is null;

create table public.breaks (
  id uuid primary key default gen_random_uuid(),
  shift_id uuid not null references public.shifts (id) on delete cascade,
  started_at timestamptz not null,
  ended_at timestamptz,
  check (ended_at >= started_at)
);

create index breaks_shift_latest_idx on public.breaks (shift_id, started_at desc, id desc);
create unique index breaks_one_active_per_shift on public.breaks (shift_id) where ended_at is null;

alter table public.shifts enable row level security;
alter table public.breaks enable row level security;
revoke all on public.shifts, public.breaks from public, anon, authenticated;
grant select on public.shifts, public.breaks to authenticated;

create policy shifts_select_own
  on public.shifts for select to authenticated
  using ((select auth.uid()) = user_id);

create policy breaks_select_own
  on public.breaks for select to authenticated
  using (exists (
    select 1 from public.shifts s
    where s.id = breaks.shift_id and s.user_id = (select auth.uid())
  ));

create function public.transition_shift(
  p_action text,
  p_shift_id uuid,
  p_revision integer
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_shift public.shifts%rowtype;
  v_break public.breaks%rowtype;
  v_at timestamptz;
begin
  if v_user_id is null or p_action is null
    or p_action not in ('start', 'pause', 'resume', 'finish') then
    return false;
  end if;

  -- Serialize commands for the signed-in driver, then check what their page saw.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  select * into v_shift from public.shifts
  where user_id = v_user_id
  order by started_at desc, id desc limit 1;

  if v_shift.id is distinct from p_shift_id
    or v_shift.revision is distinct from p_revision then
    return false;
  end if;

  if p_action = 'start' then
    if v_shift.id is not null and v_shift.ended_at is null then
      return false;
    end if;
    insert into public.shifts (user_id, started_at)
    values (v_user_id, greatest(pg_catalog.clock_timestamp(), v_shift.ended_at + interval '1 microsecond'));
    return true;
  end if;

  if v_shift.id is null or v_shift.ended_at is not null then
    return false;
  end if;

  select * into v_break from public.breaks
  where shift_id = v_shift.id
  order by started_at desc, id desc limit 1;

  v_at := greatest(pg_catalog.clock_timestamp(), v_shift.started_at, v_break.started_at, v_break.ended_at);

  case p_action
    when 'pause' then
      if v_break.id is not null and v_break.ended_at is null then
        return false;
      end if;
      insert into public.breaks (shift_id, started_at)
      values (v_shift.id, greatest(v_at, v_break.started_at + interval '1 microsecond'));
    when 'resume' then
      if v_break.id is null or v_break.ended_at is not null then
        return false;
      end if;
      update public.breaks set ended_at = v_at where id = v_break.id;
    when 'finish' then
      if v_break.id is not null and v_break.ended_at is null then
        update public.breaks set ended_at = v_at where id = v_break.id;
      end if;
  end case;

  update public.shifts
  set revision = revision + 1,
      ended_at = case when p_action = 'finish' then v_at else null end
  where id = v_shift.id;

  return true;
end;
$$;

revoke all on function public.transition_shift(text, uuid, integer) from public, anon, authenticated;
grant execute on function public.transition_shift(text, uuid, integer) to authenticated;

commit;
