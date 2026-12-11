begin;

create table public.screenings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  recorded_at timestamptz not null default now(),
  gad2_score smallint not null check (gad2_score between 0 and 6),
  phq2_score smallint not null check (phq2_score between 0 and 6),
  phq4_score smallint generated always as (gad2_score + phq2_score) stored
);
create index screenings_user_latest_idx on public.screenings (user_id, recorded_at desc);
alter table public.screenings enable row level security;
revoke all on public.screenings from public, anon, authenticated;
grant select on public.screenings to authenticated;
create policy screenings_own on public.screenings for select to authenticated using ((select auth.uid()) = user_id);

create function public.record_phq4(p_gad2_score smallint, p_phq2_score smallint)
returns text language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := (select auth.uid());
  v_at timestamptz;
begin
  if v_user is null then return 'unauthenticated'; end if;
  if p_gad2_score is null or p_gad2_score not between 0 and 6
    or p_phq2_score is null or p_phq2_score not between 0 and 6 then return 'invalid_score'; end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('phq4:' || v_user::text, 0));
  perform 1 from public.consents where user_id = v_user and purpose = 'health' and granted for share;
  if not found then return 'consent_required'; end if;

  v_at := pg_catalog.clock_timestamp();
  if exists (
    select 1 from public.screenings where user_id = v_user and recorded_at > v_at - interval '14 days'
  ) then return 'too_soon'; end if;

  insert into public.screenings (user_id, recorded_at, gad2_score, phq2_score)
  values (v_user, v_at, p_gad2_score, p_phq2_score);
  return 'saved';
end;
$$;
revoke all on function public.record_phq4(smallint, smallint) from public, anon, authenticated;
grant execute on function public.record_phq4(smallint, smallint) to authenticated;

commit;
