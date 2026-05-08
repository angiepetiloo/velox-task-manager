-- Drop everything to start fresh with new schema
drop table if exists public.tasks cascade;
drop table if exists public.columns cascade;
drop table if exists public.boards cascade;
drop table if exists public.profiles cascade;

drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();
drop function if exists public.handle_updated_at();
