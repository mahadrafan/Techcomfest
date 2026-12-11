begin;

create table public.driver_settings (
  user_id uuid primary key references auth.users (id) on delete cascade,
  ride_apps text[] not null default '{}' check (
    array_position(ride_apps, null) is null
    and ride_apps <@ array['gojek','grab','maxim','indrive','lainnya']::text[]
  ),
  daily_limit_minutes smallint not null default 480 check (daily_limit_minutes between 30 and 1440),
  departure_time time(0) check (departure_time < time '24:00')
);

create table public.quiet_hours (
  user_id uuid primary key references auth.users (id) on delete cascade,
  starts_at time(0) not null check (starts_at < time '24:00'),
  ends_at time(0) not null check (ends_at < time '24:00'),
  check (starts_at <> ends_at)
);

create table public.consents (
  user_id uuid not null references auth.users (id) on delete cascade,
  purpose text not null check (purpose in ('health','camera','notifications','chat','community')),
  granted boolean not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, purpose)
);

alter table public.driver_settings enable row level security;
alter table public.quiet_hours enable row level security;
alter table public.consents enable row level security;
revoke all on public.driver_settings, public.quiet_hours, public.consents from public, anon, authenticated;
grant select, insert, update on public.driver_settings, public.consents to authenticated;
grant select, insert, update, delete on public.quiet_hours to authenticated;

create policy driver_settings_own on public.driver_settings for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy quiet_hours_own on public.quiet_hours for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy consents_own on public.consents for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create function public.save_driver_settings(
  p_ride_apps text[], p_daily_limit_minutes smallint, p_departure_time time,
  p_quiet_start time, p_quiet_end time
) returns void language plpgsql security invoker set search_path = '' as $$
declare
  v_user uuid := (select auth.uid());
begin
  if v_user is null or (p_quiet_start is null) <> (p_quiet_end is null) then
    raise exception 'Invalid driver settings' using errcode = '22023';
  end if;

  insert into public.driver_settings (user_id, ride_apps, daily_limit_minutes, departure_time)
  values (v_user, p_ride_apps, p_daily_limit_minutes, p_departure_time)
  on conflict (user_id) do update set ride_apps = excluded.ride_apps,
    daily_limit_minutes = excluded.daily_limit_minutes, departure_time = excluded.departure_time;

  if p_quiet_start is null then
    delete from public.quiet_hours where user_id = v_user;
  else
    insert into public.quiet_hours (user_id, starts_at, ends_at)
    values (v_user, p_quiet_start, p_quiet_end)
    on conflict (user_id) do update set starts_at = excluded.starts_at, ends_at = excluded.ends_at;
  end if;
end;
$$;

revoke all on function public.save_driver_settings(text[], smallint, time, time, time) from public, anon, authenticated;
grant execute on function public.save_driver_settings(text[], smallint, time, time, time) to authenticated;

-- A missing preference preserves the original per-check-in consent flow for existing accounts.
create function public.require_active_health_consent()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if exists (
    select 1 from public.consents where user_id = new.user_id and purpose = 'health' and not granted
  ) then
    raise exception 'Health storage consent revoked' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger checkins_health_consent before insert or update on public.checkins
  for each row execute function public.require_active_health_consent();
create trigger reaction_health_consent before insert or update on public.pvt_results
  for each row execute function public.require_active_health_consent();

commit;
