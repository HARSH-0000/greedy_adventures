-- Run this in the Supabase SQL editor before enabling booking requests.
create extension if not exists pgcrypto;

create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text not null,
  package_id text not null,
  package_name text not null,
  destination text not null,
  currency text not null check (currency in ('THB', 'INR')),
  price_per_person numeric(12, 2) not null,
  booking_date date not null,
  party_size integer not null check (party_size between 1 and 6),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'declined', 'cancelled')),
  source text not null default 'greedy-adventures-ai-assistant'
);

create index if not exists booking_requests_created_at_idx
  on public.booking_requests (created_at desc);

create index if not exists booking_requests_booking_date_idx
  on public.booking_requests (booking_date);

-- Keep Row Level Security enabled. The API route writes with the
-- service-role key, which must remain server-side and must never be
-- exposed through NEXT_PUBLIC_* variables.
alter table public.booking_requests enable row level security;
