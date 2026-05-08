-- =========================================================
-- Velox seed — single test user
-- Run with: supabase db seed
-- Or paste into Supabase SQL Editor for local dev
-- WARNING: Do NOT run this in production
-- =========================================================

-- Step 1: Create the auth user
-- NOTE: In local Supabase dev, use the Supabase CLI or Dashboard
-- to create the user with email demo@velox.app / Demo1234!
-- The trigger will auto-create the profile.
-- The UUIDs below must match the user created by Supabase Auth.

do $$
declare
  v_user_id uuid;
  v_board1 uuid := gen_random_uuid();
  v_board2 uuid := gen_random_uuid();
  v_board3 uuid := gen_random_uuid();

  -- Board 1 columns
  v_col1_1 uuid := gen_random_uuid();
  v_col1_2 uuid := gen_random_uuid();
  v_col1_3 uuid := gen_random_uuid();
  v_col1_4 uuid := gen_random_uuid();

  -- Board 2 columns
  v_col2_1 uuid := gen_random_uuid();
  v_col2_2 uuid := gen_random_uuid();
  v_col2_3 uuid := gen_random_uuid();
  v_col2_4 uuid := gen_random_uuid();

  -- Board 3 columns
  v_col3_1 uuid := gen_random_uuid();
  v_col3_2 uuid := gen_random_uuid();
  v_col3_3 uuid := gen_random_uuid();
  v_col3_4 uuid := gen_random_uuid();

begin
  -- Get the demo user id (must already exist in auth.users)
  select id into v_user_id
  from auth.users
  where email = 'demo@velox.app'
  limit 1;

  if v_user_id is null then
    -- For local development environments where we might want to insert directly into auth.users 
    -- if it's permitted by the environment, but usually we recommend manual creation.
    raise notice 'Demo user demo@velox.app not found. Please create it first via Supabase dashboard.';
    return;
  end if;

  -- Upsert profile
  insert into public.profiles (id, display_name, avatar_url)
  values (v_user_id, 'Alex Demo', null)
  on conflict (id) do update
    set display_name = excluded.display_name;

  -- ===========================
  -- BOARD 1: Product Roadmap
  -- ===========================
  insert into public.boards (id, user_id, name) values
    (v_board1, v_user_id, 'Product Roadmap')
  on conflict (id) do nothing;

  insert into public.columns (id, board_id, name, position) values
    (v_col1_1, v_board1, 'Backlog',     0),
    (v_col1_2, v_board1, 'In Progress', 1),
    (v_col1_3, v_board1, 'In Review',   2),
    (v_col1_4, v_board1, 'Done',        3)
  on conflict (id) do nothing;

  insert into public.tasks (column_id, title, description, priority, due_date, position) values
    (v_col1_1, 'User authentication flow',      'Design login, signup, and OAuth screens', 'high',   current_date + 7,  0),
    (v_col1_1, 'Notification system',           'Email + in-app push notifications',       'medium', current_date + 14, 1),
    (v_col1_1, 'Dark mode support',             'System-level theme detection',             'low',    null,              2),
    (v_col1_2, 'Kanban drag-and-drop',          'Implement @dnd-kit reordering',            'high',   current_date + 3,  0),
    (v_col1_2, 'Mobile responsive layout',      'Stack columns on small screens',           'high',   current_date + 5,  1),
    (v_col1_3, 'Database schema review',        'Confirm 3NF and RLS policies',             'medium', current_date + 2,  0),
    (v_col1_4, 'Project setup',                 'Next.js + Supabase + Tailwind installed',  'low',    null,              0),
    (v_col1_4, 'Route group structure',         'Auth, dashboard, public groups created',   'low',    null,              1)
  on conflict do nothing;

  -- ===========================
  -- BOARD 2: Marketing Sprint
  -- ===========================
  insert into public.boards (id, user_id, name) values
    (v_board2, v_user_id, 'Marketing Sprint')
  on conflict (id) do nothing;

  insert into public.columns (id, board_id, name, position) values
    (v_col2_1, v_board2, 'Ideas',     0),
    (v_col2_2, v_board2, 'Planned',   1),
    (v_col2_3, v_board2, 'Active',    2),
    (v_col2_4, v_board2, 'Completed', 3)
  on conflict (id) do nothing;

  insert into public.tasks (column_id, title, description, priority, due_date, position) values
    (v_col2_1, 'Product Hunt launch',           'Prepare assets and timing',                'high',   current_date + 30, 0),
    (v_col2_1, 'Comparison blog post',          'Velox vs competitors breakdown',           'medium', null,              1),
    (v_col2_2, 'Social media schedule',         '2-week content calendar',                  'medium', current_date + 10, 0),
    (v_col2_2, 'Landing page copy update',      'Rewrite hero section value prop',          'high',   current_date + 7,  1),
    (v_col2_3, 'Email onboarding sequence',     '3-part welcome email series',              'high',   current_date + 4,  0),
    (v_col2_3, 'SEO keyword research',          'Target Kanban + project management terms', 'medium', current_date + 6,  1),
    (v_col2_4, 'Logo and brand kit',            'Colors, fonts, and icon set finalized',    'low',    null,              0),
    (v_col2_4, 'Beta tester outreach',          '10 beta users recruited and onboarded',    'medium', null,              1)
  on conflict do nothing;

  -- ===========================
  -- BOARD 3: Personal Tasks
  -- ===========================
  insert into public.boards (id, user_id, name) values
    (v_board3, v_user_id, 'Personal Tasks')
  on conflict (id) do nothing;

  insert into public.columns (id, board_id, name, position) values
    (v_col3_1, v_board3, 'Someday',    0),
    (v_col3_2, v_board3, 'This Week',  1),
    (v_col3_3, v_board3, 'Doing',      2),
    (v_col3_4, v_board3, 'Done',       3)
  on conflict (id) do nothing;

  insert into public.tasks (column_id, title, description, priority, due_date, position) values
    (v_col3_1, 'Learn Rust basics',             'Start with The Rust Book online',          'low',    null,              0),
    (v_col3_1, 'Read Clean Architecture',       'Chapters 1-10 this month',                 'low',    null,              1),
    (v_col3_2, 'Grocery shopping',              'Restock kitchen for the week',             'medium', current_date + 1,  0),
    (v_col3_2, 'Dentist appointment',           'Annual checkup',                           'high',   current_date + 3,  1),
    (v_col3_3, 'Portfolio site update',         'Add Velox as featured project',            'high',   current_date + 7,  0),
    (v_col3_3, 'Morning run habit',             '5km every weekday at 6am',                 'medium', null,              1),
    (v_col3_4, 'Set up dev environment',        'Node, Git, VS Code extensions installed',  'low',    null,              0),
    (v_col3_4, 'Buy domain name',               'velox.app registered',                     'low',    null,              1)
  on conflict do nothing;

end $$;
