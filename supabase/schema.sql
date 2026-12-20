-- NOVERA: catalogue public, administration privée et stockage des photos.
create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null,
  price numeric(10,2) not null check (price > 0),
  color text default '',
  description text default '',
  sizes text[] not null default '{}',
  image_url text default '',
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.store_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.products enable row level security;
alter table public.store_admins enable row level security;

create or replace function public.is_store_admin()
returns boolean language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.store_admins where user_id = auth.uid());
$$;

grant execute on function public.is_store_admin() to anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant select on public.store_admins to authenticated;

create policy "Published products are public"
on public.products for select
using (published = true or public.is_store_admin());

create policy "Admins can insert products"
on public.products for insert to authenticated
with check (public.is_store_admin());

create policy "Admins can update products"
on public.products for update to authenticated
using (public.is_store_admin())
with check (public.is_store_admin());

create policy "Admins can delete products"
on public.products for delete to authenticated
using (public.is_store_admin());

create policy "Admins can read their admin row"
on public.store_admins for select to authenticated
using (user_id = auth.uid());

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Product images are public"
on storage.objects for select
using (bucket_id = 'product-images');

create policy "Admins can upload product images"
on storage.objects for insert to authenticated
with check (bucket_id = 'product-images' and public.is_store_admin());

create policy "Admins can update product images"
on storage.objects for update to authenticated
using (bucket_id = 'product-images' and public.is_store_admin())
with check (bucket_id = 'product-images' and public.is_store_admin());

create policy "Admins can delete product images"
on storage.objects for delete to authenticated
using (bucket_id = 'product-images' and public.is_store_admin());
