begin;

create table public.checkins (
  user_id uuid not null references auth.users (id) on delete cascade,
  checkin_date date not null,
  sleep_hours numeric not null check (
    sleep_hours between 0 and 24 and mod(sleep_hours, 0.5) = 0
  ),
  sleepiness smallint not null check (sleepiness between 1 and 5),
  mood text not null check (mood in ('tenang', 'biasa', 'terbebani')),
  health_consent_at timestamptz not null,
  primary key (user_id, checkin_date)
);

alter table public.checkins enable row level security;
revoke all on public.checkins from public, anon, authenticated;
grant select, insert, update on public.checkins to authenticated;

create policy checkins_select_own
  on public.checkins for select to authenticated
  using ((select auth.uid()) = user_id);

create policy checkins_insert_today
  on public.checkins for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and checkin_date = (now() at time zone 'Asia/Jakarta')::date
  );

create policy checkins_update_today
  on public.checkins for update to authenticated
  using (
    (select auth.uid()) = user_id
    and checkin_date = (now() at time zone 'Asia/Jakarta')::date
  )
  with check (
    (select auth.uid()) = user_id
    and checkin_date = (now() at time zone 'Asia/Jakarta')::date
  );

commit;
