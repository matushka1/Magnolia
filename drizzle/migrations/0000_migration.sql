create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  product_interest text not null,
  product_slug text,
  message text not null default '',
  locale text not null default 'ka',
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table public.inquiries enable row level security;
create index idx_inquiries_created_at on public.inquiries(created_at desc);