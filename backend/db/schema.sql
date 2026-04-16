
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  password text not null,
  role text default 'user'
);


create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  user_id uuid references users(id) on delete cascade,
  created_at timestamp default now()
);

e
create index if not exists idx_tasks_user_id on tasks(user_id);