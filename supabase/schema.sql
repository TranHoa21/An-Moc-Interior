-- Run in Supabase SQL editor. RLS policies should be added before production.
create table if not exists categories (id uuid primary key default gen_random_uuid(), name text not null, slug text unique not null, type text not null, created_at timestamptz default now());
create table if not exists projects (id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null, excerpt text, content text, cover_image text, gallery jsonb default '[]', category_id uuid references categories(id), is_featured boolean default false, published_at timestamptz, seo jsonb default '{}');
create table if not exists posts (id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null, excerpt text, content text, cover_image text, category_id uuid references categories(id), published_at timestamptz, seo jsonb default '{}');
create table if not exists contacts (id uuid primary key default gen_random_uuid(), name text not null, email text not null, phone text, message text, created_at timestamptz default now());
create table if not exists services (id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null, description text, image text, sort_order integer default 0, is_published boolean default true, seo jsonb default '{}');
create table if not exists materials (id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null, description text, content text, image text, category_id uuid references categories(id), seo jsonb default '{}');
create table if not exists team_members (id uuid primary key default gen_random_uuid(), name text not null, role text, bio text, image text, sort_order integer default 0);
create table if not exists testimonials (id uuid primary key default gen_random_uuid(), client_name text not null, client_role text, quote text not null, project_id uuid references projects(id), sort_order integer default 0, is_published boolean default true);
create table if not exists site_settings (key text primary key, value jsonb not null default '{}', updated_at timestamptz default now());

-- Recommended baseline: public visitors may submit contact forms but only authenticated
-- administrators should read editorial tables. Configure the final policies to match
-- your admin roles before deploying.
alter table contacts enable row level security;
create policy "public can submit contacts" on contacts for insert to anon with check (true);
