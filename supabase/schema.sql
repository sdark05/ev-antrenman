-- Supabase > SQL Editor içinde bir kez çalıştır.
-- Her kullanıcının ayarları ve kayıtları tek satırda durur.
create table if not exists public.user_data (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint data_size check (pg_column_size(data) < 2000000)
);

-- Satır güvenliği: herkes yalnızca kendi satırını görür ve değiştirir.
alter table public.user_data enable row level security;

drop policy if exists "Kendi kayitlari" on public.user_data;
create policy "Kendi kayitlari" on public.user_data
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

revoke all on public.user_data from anon;
grant select, insert, update, delete on public.user_data to authenticated;

-- Kullanıcı kendi hesabını silebilir; kayıtları da birlikte silinir.
create or replace function public.delete_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

revoke execute on function public.delete_account() from public, anon;
grant execute on function public.delete_account() to authenticated;
