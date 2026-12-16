-- ============================================================================
-- Rahmani-Roudès Insights — Supabase / PostgreSQL Initial Schema & RLS Policies
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  organization text not null default '',
  role text not null default 'customer' check (role in ('customer', 'corporate_admin', 'admin')),
  stripe_customer_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Collections (6 editorial research pillars)
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text not null,
  title text not null,
  summary text not null,
  color_hex text not null default '#14253A',
  topics text[] not null default '{}',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Reports
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null,
  collection_slug text not null references public.collections(slug) on update cascade,
  status text not null default 'draft' check (status in ('draft', 'in_review', 'published', 'archived')),
  is_demo boolean not null default true,
  is_executive_only boolean not null default false,
  editorial_presentation text not null,
  questions_answered text[] not null default '{}',
  key_takeaways text[] not null default '{}',
  target_audience text[] not null default '{}',
  topics text[] not null default '{}',
  format text not null default 'Digital PDF (A4)',
  page_count int,
  price_eur int not null default 79,
  has_free_sample boolean not null default false,
  sample_storage_path text,
  full_storage_path text,
  cover_theme text not null default '#14253A',
  published_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Commercial Offers (5 fixed tiers, admin-editable prices)
create table if not exists public.offers (
  id text primary key,
  slug text not null unique,
  name text not null,
  billing_period text not null check (billing_period in ('free', 'one_time', 'annual')),
  price_eur int not null,
  max_seats int not null default 1,
  tagline text not null,
  features text[] not null default '{}',
  exclusions text[] not null default '{}',
  highlighted boolean not null default false,
  stripe_price_id text,
  updated_at timestamptz not null default now()
);

-- 5. Orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  email text not null,
  offer_id text not null references public.offers(id),
  report_slug text references public.reports(slug),
  amount_eur int not null,
  vat_rate numeric(5,2) not null default 20.00,
  currency text not null default 'EUR',
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'refunded')),
  stripe_session_id text unique,
  stripe_payment_intent_id text,
  invoice_number text unique,
  is_sandbox boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Subscriptions
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  offer_id text not null references public.offers(id),
  status text not null default 'active' check (status in ('active', 'past_due', 'canceled', 'expired')),
  stripe_subscription_id text unique,
  current_period_start timestamptz not null default now(),
  current_period_end timestamptz not null,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Report Entitlements (single-report purchases or manual grants)
create table if not exists public.entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  report_slug text not null references public.reports(slug) on delete cascade,
  source text not null default 'purchase' check (source in ('purchase', 'subscription', 'corporate_seat', 'admin_grant')),
  granted_at timestamptz not null default now(),
  expires_at timestamptz,
  unique (user_id, report_slug, source)
);

-- 8. Corporate Licenses & Named Seats (max 10 seats for Corporate Membership)
create table if not exists public.corporate_licenses (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references public.profiles(id) on delete cascade,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  organization_name text not null,
  max_seats int not null default 10,
  status text not null default 'active' check (status in ('active', 'suspended', 'expired')),
  created_at timestamptz not null default now()
);

create table if not exists public.corporate_seats (
  id uuid primary key default gen_random_uuid(),
  license_id uuid not null references public.corporate_licenses(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  user_id uuid references public.profiles(id) on delete set null,
  assigned_at timestamptz not null default now(),
  unique (license_id, email)
);

-- 9. Free Sample Requests
create table if not exists public.free_sample_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  full_name text not null default '',
  organization text not null default '',
  report_slug text not null references public.reports(slug) on delete cascade,
  delivered_at timestamptz not null default now()
);

-- 10. Editorial Pages (Admin-managed copy)
create table if not exists public.editorial_pages (
  slug text primary key,
  title text not null,
  subtitle text not null,
  body_markdown text not null,
  updated_at timestamptz not null default now()
);

-- 11. Minimal Privacy-Respecting Analytics Events
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  path text not null,
  report_slug text,
  referrer text,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- 12. Stripe Webhook Idempotency Log
create table if not exists public.webhook_events (
  stripe_event_id text primary key,
  event_type text not null,
  processed_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.collections enable row level security;
alter table public.reports enable row level security;
alter table public.offers enable row level security;
alter table public.orders enable row level security;
alter table public.subscriptions enable row level security;
alter table public.entitlements enable row level security;
alter table public.corporate_licenses enable row level security;
alter table public.corporate_seats enable row level security;
alter table public.free_sample_requests enable row level security;
alter table public.editorial_pages enable row level security;
alter table public.analytics_events enable row level security;
alter table public.webhook_events enable row level security;

-- Helper function for admin checks
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Public read access for published catalog & editorial content
create policy "Public read collections" on public.collections for select using (true);
create policy "Public read offers" on public.offers for select using (true);
create policy "Public read editorial pages" on public.editorial_pages for select using (true);
create policy "Public read published reports" on public.reports
  for select using (status = 'published' or public.is_admin());

-- User-scoped policies
create policy "Users view own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users view own orders" on public.orders
  for select using (auth.uid() = user_id or public.is_admin());

create policy "Users view own subscriptions" on public.subscriptions
  for select using (auth.uid() = user_id or public.is_admin());

create policy "Users view own entitlements" on public.entitlements
  for select using (auth.uid() = user_id or public.is_admin());

create policy "Owners view own corporate licenses" on public.corporate_licenses
  for select using (auth.uid() = owner_user_id or public.is_admin());

create policy "Owners manage own corporate seats" on public.corporate_seats
  for all using (
    exists (
      select 1 from public.corporate_licenses cl
      where cl.id = license_id and (cl.owner_user_id = auth.uid() or public.is_admin())
    )
  );

-- Admin full access policies
create policy "Admins manage collections" on public.collections for all using (public.is_admin());
create policy "Admins manage reports" on public.reports for all using (public.is_admin());
create policy "Admins manage offers" on public.offers for all using (public.is_admin());
create policy "Admins manage editorial pages" on public.editorial_pages for all using (public.is_admin());
create policy "Admins read analytics" on public.analytics_events for select using (public.is_admin());
create policy "Public insert analytics" on public.analytics_events for insert with check (true);
create policy "Public insert free samples" on public.free_sample_requests for insert with check (true);
create policy "Admins read free samples" on public.free_sample_requests for select using (public.is_admin());

-- Private Storage bucket note:
-- Create private bucket `rri-reports-private` in Supabase Storage with public = false.
-- All file downloads must be mediated server-side via signed URLs after entitlement checks.
