-- University Insider: tables, access rules and image storage.
-- Visitors can read published content and send inquiries or newsletter sign-ups.
-- Only users listed in public.admins can read or change anything else.
begin;

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.content (
  list text not null check (list in ('countries', 'universities', 'news', 'scholarships', 'profiles', 'guides', 'team')),
  id text not null check (char_length(id) between 1 and 200),
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  status text not null default 'draft' check (status in ('draft', 'published')),
  position integer not null default 0,
  created_at timestamptz not null default now(),
  primary key (list, id)
);

create table public.site_settings (
  id integer primary key default 1 check (id = 1),
  data jsonb not null check (jsonb_typeof(data) = 'object')
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320 and email like '%_@_%'),
  phone text not null check (char_length(phone) between 1 and 50),
  destination text not null check (char_length(destination) between 1 and 100),
  level text not null check (char_length(level) between 1 and 50),
  message text not null check (char_length(message) between 1 and 5000),
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) between 3 and 320 and email like '%_@_%' and email = lower(email)),
  created_at timestamptz not null default now()
);

create schema if not exists private;
create function private.is_admin() returns boolean
  language sql stable security definer set search_path = ''
  as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

alter table public.admins enable row level security;
alter table public.content enable row level security;
alter table public.site_settings enable row level security;
alter table public.inquiries enable row level security;
alter table public.subscribers enable row level security;

revoke all on public.admins, public.content, public.site_settings, public.inquiries, public.subscribers from anon, authenticated;
grant select on public.content, public.site_settings to anon, authenticated;
grant insert, update, delete on public.content to authenticated;
grant insert, update on public.site_settings to authenticated;
grant select on public.admins to authenticated;
grant insert (name, email, phone, destination, level, message) on public.inquiries to anon, authenticated;
grant select, delete on public.inquiries to authenticated;
grant update (handled) on public.inquiries to authenticated;
grant insert (email) on public.subscribers to anon, authenticated;
grant select, delete on public.subscribers to authenticated;

create policy "Users can see their own admin entry" on public.admins for select to authenticated using (user_id = (select auth.uid()));

create policy "Visitors read published content" on public.content for select to anon using (status = 'published');
create policy "Admins read all content" on public.content for select to authenticated using (status = 'published' or (select private.is_admin()));
create policy "Admins add content" on public.content for insert to authenticated with check ((select private.is_admin()));
create policy "Admins change content" on public.content for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "Admins delete content" on public.content for delete to authenticated using ((select private.is_admin()));

create policy "Anyone reads settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Admins add settings" on public.site_settings for insert to authenticated with check ((select private.is_admin()));
create policy "Admins change settings" on public.site_settings for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

create policy "Anyone sends an inquiry" on public.inquiries for insert to anon, authenticated with check (handled = false);
create policy "Admins read inquiries" on public.inquiries for select to authenticated using ((select private.is_admin()));
create policy "Admins update inquiries" on public.inquiries for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "Admins delete inquiries" on public.inquiries for delete to authenticated using ((select private.is_admin()));

create policy "Anyone subscribes" on public.subscribers for insert to anon, authenticated with check (true);
create policy "Admins read subscribers" on public.subscribers for select to authenticated using ((select private.is_admin()));
create policy "Admins delete subscribers" on public.subscribers for delete to authenticated using ((select private.is_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/webp', 'image/png', 'image/jpeg', 'image/svg+xml']);
create policy "Admins read media" on storage.objects for select to authenticated using (bucket_id = 'media' and (select private.is_admin()));
create policy "Admins upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media' and (select private.is_admin()));
create policy "Admins delete media" on storage.objects for delete to authenticated using (bucket_id = 'media' and (select private.is_admin()));

commit;
