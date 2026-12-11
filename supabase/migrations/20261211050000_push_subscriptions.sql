begin;

create table public.push_subscriptions (
  endpoint text primary key check (
    char_length(endpoint) <= 2048
    and endpoint ~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)*notify\.windows\.com|([a-z0-9-]+\.)*push\.apple\.com)/'
  ),
  user_id uuid not null references auth.users (id) on delete cascade,
  p256dh text not null check (p256dh ~ '^[A-Za-z0-9_-]{87}$'),
  auth_key text not null check (auth_key ~ '^[A-Za-z0-9_-]{22}$')
);
create index push_subscriptions_user_idx on public.push_subscriptions (user_id);
alter table public.push_subscriptions enable row level security;
revoke all on public.push_subscriptions from public, anon, authenticated;
grant select, delete on public.push_subscriptions to authenticated;
create policy push_subscriptions_own on public.push_subscriptions for all to authenticated
  using ((select auth.uid()) = user_id);

create function public.register_push_subscription(p_endpoint text, p_p256dh text, p_auth_key text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := (select auth.uid());
begin
  if v_user is null then return false; end if;

  perform 1 from public.consents where user_id = v_user and purpose = 'notifications' and granted for share;
  if not found then return false; end if;

  insert into public.push_subscriptions (endpoint, user_id, p256dh, auth_key)
  values (p_endpoint, v_user, p_p256dh, p_auth_key)
  on conflict (endpoint) do update set user_id = excluded.user_id
  where public.push_subscriptions.p256dh = excluded.p256dh
    and public.push_subscriptions.auth_key = excluded.auth_key;
  return found;
end;
$$;
revoke all on function public.register_push_subscription(text, text, text) from public, anon, authenticated;
grant execute on function public.register_push_subscription(text, text, text) to authenticated;

create function public.clear_revoked_push_subscriptions()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  delete from public.push_subscriptions where user_id = new.user_id;
  return new;
end;
$$;
create trigger consents_clear_revoked_push after insert or update on public.consents
  for each row when (new.purpose = 'notifications' and not new.granted)
  execute function public.clear_revoked_push_subscriptions();

commit;
