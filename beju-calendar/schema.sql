create table public.bookings (
 id uuid primary key default gen_random_uuid(),
 client text not null, event text not null default '', location text not null,
 date date not null, start time not null, "end" time not null,
 shooters text[] not null check (cardinality(shooters)>0), notes text not null default '',
 created_at timestamptz not null default now(), check ("end">start)
);
alter table public.bookings enable row level security;
