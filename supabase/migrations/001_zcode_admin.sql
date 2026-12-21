-- ZCODE Studio admin CMS schema. Run in Supabase SQL editor (new project recommended).
create extension if not exists pgcrypto;
create table if not exists public.zcode_projects (
  id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null,
  outcome text default '', role text default '', year text default '', live text default '', color text default '#0B6B4F',
  stack jsonb default '[]', images jsonb default '[]', problem text default '', built jsonb default '[]',
  highlights jsonb default '[]', result text default '', featured boolean default false,
  published boolean default true, sort_order int default 99, created_at timestamptz default now(), updated_at timestamptz default now());
create table if not exists public.zcode_services (
  id uuid primary key default gen_random_uuid(), slug text unique not null, title text not null,
  description text default '', price text default '', usd text default '', items jsonb default '[]',
  published boolean default true, sort_order int default 99, created_at timestamptz default now());
create table if not exists public.zcode_packages (
  id uuid primary key default gen_random_uuid(), name text not null, price text default '', usd text default '',
  range_label text default '', for_who text default '', items jsonb default '[]', featured boolean default false,
  published boolean default true, sort_order int default 99, created_at timestamptz default now());
create table if not exists public.zcode_faqs (
  id uuid primary key default gen_random_uuid(), question text not null, answer text default '',
  published boolean default true, sort_order int default 99, created_at timestamptz default now());
create table if not exists public.zcode_testimonials (
  id uuid primary key default gen_random_uuid(), name text not null, role text default '', quote text not null,
  published boolean default true, sort_order int default 99, created_at timestamptz default now());
create table if not exists public.zcode_posts (
  id uuid primary key default gen_random_uuid(), slug text unique not null, title text not null,
  excerpt text default '', body text default '', cover_image text default '', pinned boolean default false,
  published boolean default false, sort_order int default 99, created_at timestamptz default now());
create table if not exists public.zcode_leads (
  id uuid primary key default gen_random_uuid(), name text not null, contact text not null, type text default '',
  budget text default '', timeline text default '', message text default '', status text default 'new',
  notes text default '', sort_order int default 99, created_at timestamptz default now());
create table if not exists public.zcode_site_settings (
  id uuid primary key default gen_random_uuid(), key text unique not null, value text default '',
  sort_order int default 99, created_at timestamptz default now());
-- RLS on, no public policies: only the server-side service role can read/write.
alter table public.zcode_projects enable row level security;
alter table public.zcode_services enable row level security;
alter table public.zcode_packages enable row level security;
alter table public.zcode_faqs enable row level security;
alter table public.zcode_testimonials enable row level security;
alter table public.zcode_posts enable row level security;
alter table public.zcode_leads enable row level security;
alter table public.zcode_site_settings enable row level security;
-- Storage bucket for media uploads (public read).
insert into storage.buckets (id, name, public) values ('zcode-media','zcode-media',true)
on conflict (id) do update set public = true;
