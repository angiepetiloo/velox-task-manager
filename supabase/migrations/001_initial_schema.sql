-- profiles (extends auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- boards
create table boards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- columns
create table columns (
  id uuid primary key default gen_random_uuid(),
  board_id uuid not null references boards(id) on delete cascade,
  name text not null,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- tasks
create table tasks (
  id uuid primary key default gen_random_uuid(),
  column_id uuid not null references columns(id) on delete cascade,
  title text not null,
  description text,
  priority text not null check (priority in ('low', 'medium', 'high')),
  due_date date,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- updated_at trigger
create or replace function handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_profiles_updated_at before update on profiles for each row execute procedure handle_updated_at();
create trigger set_boards_updated_at before update on boards for each row execute procedure handle_updated_at();
create trigger set_columns_updated_at before update on columns for each row execute procedure handle_updated_at();
create trigger set_tasks_updated_at before update on tasks for each row execute procedure handle_updated_at();

-- RLS
alter table profiles enable row level security;
alter table boards enable row level security;
alter table columns enable row level security;
alter table tasks enable row level security;

-- Profiles: Users can only access their own profile
create policy "Users can only access their own profile" on profiles
  for all using (id = auth.uid());

-- Boards: Users can only access their own boards
create policy "Users can only access their own boards" on boards
  for all using (user_id = auth.uid());

-- Columns: Secured via board relationship
create policy "Users can only access columns in their boards" on columns
  for all using (
    exists (
      select 1 from boards
      where boards.id = columns.board_id
      and boards.user_id = auth.uid()
    )
  );

-- Tasks: Secured via column -> board relationship
create policy "Users can only access tasks in their boards" on tasks
  for all using (
    exists (
      select 1 from columns
      join boards on boards.id = columns.board_id
      where columns.id = tasks.column_id
      and boards.user_id = auth.uid()
    )
  );

-- Profile creation trigger
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'display_name', 'New User'), new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
