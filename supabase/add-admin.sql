-- Gives one person access to /admin.
-- 1. In Supabase, open Authentication > Users > Add user, and create the account with a strong password.
-- 2. Put the same email address below and run this in the SQL Editor. It should return one row.
insert into public.admins (user_id)
select id from auth.users where email = lower('name@example.com')
on conflict do nothing
returning user_id;
