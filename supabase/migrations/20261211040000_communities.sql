begin;

create table public.communities (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  invite_code uuid not null unique default gen_random_uuid()
);

create table public.community_members (
  community_id uuid not null references public.communities (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (community_id, user_id)
);
create index community_members_user_idx on public.community_members (user_id);

alter table public.communities enable row level security;
alter table public.community_members enable row level security;
revoke all on public.communities, public.community_members from public, anon, authenticated;
grant select on public.communities, public.community_members to authenticated;
grant insert (owner_id, name) on public.communities to authenticated;
grant delete on public.community_members to authenticated;

create policy communities_owner_read on public.communities for select to authenticated
  using ((select auth.uid()) = owner_id);
create policy communities_owner_create on public.communities for insert to authenticated
  with check ((select auth.uid()) = owner_id);
create policy community_members_own_read on public.community_members for select to authenticated
  using ((select auth.uid()) = user_id);
create policy community_members_own_leave on public.community_members for delete to authenticated
  using ((select auth.uid()) = user_id);

create function public.join_community(p_invite_code uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := (select auth.uid());
  v_community uuid;
begin
  if v_user is null then return null; end if;
  perform 1 from public.consents where user_id = v_user and purpose = 'community' and granted for share;
  if not found then return null; end if;

  select id into v_community from public.communities where invite_code = p_invite_code;
  if v_community is null then return null; end if;
  insert into public.community_members (community_id, user_id)
  values (v_community, v_user) on conflict do nothing;
  return v_community;
end;
$$;

-- Only the owner can read the previous completed week. A cell is hidden
-- unless at least ten consenting members have completed shifts in that week.
create function public.community_weekly_work(p_community_id uuid)
returns table (week_start date, average_work_hours numeric)
language sql stable security definer set search_path = '' as $$
  with local_week as (
    select date_trunc('week', now() at time zone 'Asia/Jakarta')::date as monday
  ), bounds as (
    select monday - 7 as starts_on,
      (monday - 7)::timestamp at time zone 'Asia/Jakarta' as from_at,
      monday::timestamp at time zone 'Asia/Jakarta' as to_at
    from local_week
  ), eligible_shifts as (
    select s.id, s.user_id,
      greatest(s.started_at, w.from_at) as start_at,
      least(s.ended_at, w.to_at) as end_at
    from public.communities c
    join public.community_members m on m.community_id = c.id
    join public.consents pc on pc.user_id = m.user_id and pc.purpose = 'community' and pc.granted
    join public.shifts s on s.user_id = m.user_id
    cross join bounds w
    where c.id = p_community_id and c.owner_id = (select auth.uid())
      and s.started_at < w.to_at and s.ended_at > greatest(w.from_at, m.joined_at)
      and s.started_at >= m.joined_at
  ), by_member as (
    select s.user_id,
      sum(greatest(interval '0', s.end_at - s.start_at - coalesce(b.rest, interval '0'))) as work_time
    from eligible_shifts s
    left join lateral (
      select sum(greatest(interval '0',
        least(coalesce(b.ended_at, s.end_at), s.end_at) - greatest(b.started_at, s.start_at))) as rest
      from public.breaks b where b.shift_id = s.id
    ) b on true
    group by s.user_id
  )
  select starts_on, round(extract(epoch from avg(work_time)) / 3600, 1)
  from by_member cross join bounds
  group by starts_on having count(*) >= 10;
$$;

revoke all on function public.join_community(uuid), public.community_weekly_work(uuid) from public, anon, authenticated;
grant execute on function public.join_community(uuid), public.community_weekly_work(uuid) to authenticated;

commit;
