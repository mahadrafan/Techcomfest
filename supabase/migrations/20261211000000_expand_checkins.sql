begin;

alter table public.checkins
  add column scale_version smallint not null default 1,
  add column wake_time time,
  add column previous_day_load text,
  add column triggers text[] not null default '{}',
  drop constraint checkins_sleepiness_check,
  drop constraint checkins_mood_check,
  add constraint checkins_scale_values check (
    (scale_version = 1 and sleepiness between 1 and 5
      and mood in ('tenang', 'biasa', 'terbebani'))
    or (scale_version = 2 and sleepiness between 1 and 9
      and mood in ('tenang', 'cukup_tenang', 'biasa', 'agak_tertekan', 'sangat_tertekan'))
  ),
  add constraint checkins_previous_day_load check (previous_day_load in ('ringan', 'berat')),
  add constraint checkins_triggers_valid check (
    array_position(triggers, null) is null
    and cardinality(triggers) <= 8
    and triggers <@ array['order_sepi', 'akun_anyep', 'cemas_order', 'pelanggan',
                          'jalan_cuaca', 'target', 'keuangan_keluarga', 'badan']::text[]
  );

commit;
