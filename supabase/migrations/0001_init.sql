-- ============================================================
-- Mayank Hete Portfolio — Initial Schema
-- ============================================================

-- News / updates
create table news (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in ('academic', 'professional')),
  body_md text not null,
  tags text[] default '{}',
  published boolean default true,
  published_at timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index news_published_at_idx on news (published_at desc);
create index news_category_idx on news (category);

-- Projects
create table projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  tagline text,
  body_md text not null,
  tech_stack text[] default '{}',
  tags text[] default '{}',
  repo_url text,
  demo_url text,
  featured boolean default false,
  display_order int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Publications
create table publications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  venue text not null,
  authors text not null,
  abstract text,
  pdf_url text,
  bibtex text,
  published_date date not null,
  created_at timestamptz default now()
);

-- Experience
create table experience (
  id uuid primary key default gen_random_uuid(),
  organization text not null,
  role text not null,
  location text,
  start_date date not null,
  end_date date,
  description_md text not null,
  display_order int default 0,
  created_at timestamptz default now()
);

-- Chatbot audit log
create table chatbot_audit (
  id uuid primary key default gen_random_uuid(),
  user_email text,
  endpoint text,
  input_tokens int,
  output_tokens int,
  success boolean,
  error text,
  created_at timestamptz default now()
);

-- ============================================================
-- Row-Level Security
-- ============================================================
alter table news         enable row level security;
alter table projects     enable row level security;
alter table publications enable row level security;
alter table experience   enable row level security;
alter table chatbot_audit enable row level security;

-- Public can read published news
create policy "public read news"
  on news for select using (published = true);

-- Public can read projects / publications / experience
create policy "public read projects"
  on projects for select using (true);

create policy "public read publications"
  on publications for select using (true);

create policy "public read experience"
  on experience for select using (true);

-- Authenticated admin can do everything
create policy "admin all news"
  on news for all using (auth.role() = 'authenticated');

create policy "admin all projects"
  on projects for all using (auth.role() = 'authenticated');

create policy "admin all publications"
  on publications for all using (auth.role() = 'authenticated');

create policy "admin all experience"
  on experience for all using (auth.role() = 'authenticated');

create policy "admin read audit"
  on chatbot_audit for select using (auth.role() = 'authenticated');

create policy "admin insert audit"
  on chatbot_audit for insert with check (auth.role() = 'authenticated');

-- Allow service role to insert audit (for API routes)
create policy "service insert audit"
  on chatbot_audit for insert with check (true);
