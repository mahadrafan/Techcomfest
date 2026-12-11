begin;

create table public.pvt_results (
  user_id uuid not null,
  checkin_date date not null,
  device_type text not null check (device_type in ('touch', 'pointer')),
  median_ms integer not null check (median_ms between 1 and 3000),
  lapse_count smallint not null,
  attempt_count smallint not null check (attempt_count between 1 and 180),
  false_starts smallint not null check (false_starts between 0 and 1000),
  primary key (user_id, checkin_date, device_type),
  foreign key (user_id, checkin_date) references public.checkins (user_id, checkin_date) on delete cascade,
  check (lapse_count between 0 and attempt_count)
);

alter table public.pvt_results enable row level security;
revoke all on public.pvt_results from public, anon, authenticated;
grant select, insert, update on public.pvt_results to authenticated;

create policy pvt_select_own on public.pvt_results
  for select to authenticated using ((select auth.uid()) = user_id);

create policy pvt_insert_today on public.pvt_results
  for insert to authenticated with check (
    (select auth.uid()) = user_id and checkin_date = (now() at time zone 'Asia/Jakarta')::date
  );

create policy pvt_update_today on public.pvt_results
  for update to authenticated
  using ((select auth.uid()) = user_id and checkin_date = (now() at time zone 'Asia/Jakarta')::date)
  with check ((select auth.uid()) = user_id and checkin_date = (now() at time zone 'Asia/Jakarta')::date);

commit;
