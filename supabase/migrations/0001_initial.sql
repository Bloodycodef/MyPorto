create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default 'Wahyu Saputra', role text not null default 'Product Designer & Frontend Developer',
  bio text, location text, email text, avatar_url text, availability text default 'Available for freelance',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists projects (
  id uuid primary key default gen_random_uuid(), slug text unique not null, title text not null, category text, year int,
  description text, content text, image_url text, tags text[] default '{}', featured boolean default false, published boolean default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists skills (id uuid primary key default gen_random_uuid(), name text not null, level text, percent int default 80, sort_order int default 0);
create table if not exists experiences (id uuid primary key default gen_random_uuid(), period text, role text not null, company text, body text, sort_order int default 0);
create table if not exists testimonials (id uuid primary key default gen_random_uuid(), quote text not null, name text, role text, initials text, sort_order int default 0);
create table if not exists messages (id uuid primary key default gen_random_uuid(), name text, email text, message text not null, read boolean default false, created_at timestamptz not null default now());

alter table profiles enable row level security; alter table projects enable row level security; alter table skills enable row level security; alter table experiences enable row level security; alter table testimonials enable row level security; alter table messages enable row level security;
create policy "public profiles" on profiles for select using (true); create policy "public projects" on projects for select using (published = true); create policy "public skills" on skills for select using (true); create policy "public experiences" on experiences for select using (true); create policy "public testimonials" on testimonials for select using (true);
create policy "anyone can send messages" on messages for insert with check (true);
create policy "authenticated manage profiles" on profiles for all using (auth.role() = 'authenticated'); create policy "authenticated manage projects" on projects for all using (auth.role() = 'authenticated'); create policy "authenticated manage skills" on skills for all using (auth.role() = 'authenticated'); create policy "authenticated manage experiences" on experiences for all using (auth.role() = 'authenticated'); create policy "authenticated manage testimonials" on testimonials for all using (auth.role() = 'authenticated'); create policy "authenticated manage messages" on messages for all using (auth.role() = 'authenticated');

insert into projects (slug,title,category,year,description,tags,featured) values
('fintrack-mobile-app','FinTrack Mobile App','UX/UI Design',2024,'A personal finance app that makes managing money feel effortless.',array['Figma','Prototyping','User Research'],true),
('vanta-studio-branding','Vanta Studio Branding','Brand Identity',2023,'A bold identity system for a new generation of creative studios.',array['Brand Strategy','Art Direction','Motion'],true),
('lumina-marketing-site','Lumina Marketing Site','Web Design & Dev',2023,'A high-converting marketing site for an AI startup.',array['Next.js','GSAP','Webflow'],true)
on conflict (slug) do nothing;
