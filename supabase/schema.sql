-- Fashionix Supabase Database Schema

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Profiles Table (extends Supabase Auth)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  email text,
  avatar_url text,
  bio text,
  gender_preference text,
  style_preferences jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Categories Table
create table if not exists public.categories (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text unique not null,
  description text,
  image text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Products Table
create table if not exists public.products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text unique not null,
  description text,
  price numeric not null,
  original_price numeric,
  category text,
  subcategory text,
  brand text,
  sizes text[] default '{}',
  colors text[] default '{}',
  images text[] default '{}',
  stock integer default 0,
  rating numeric default 0,
  tags text[] default '{}',
  is_featured boolean default false,
  is_trending boolean default false,
  is_new boolean default true,
  external_id text,
  source text,
  source_url text,
  synced_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (external_id, source)
);

-- 4. Wishlist Table
create table if not exists public.wishlist (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, product_id)
);

-- 5. Cart Table
create table if not exists public.cart (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  quantity integer default 1 not null,
  size text,
  color text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, product_id, size, color)
);

-- 6. Orders Table
create table if not exists public.orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  total_amount numeric not null,
  status text default 'Confirmed' not null,
  shipping_address jsonb not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Order Items Table
create table if not exists public.order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references public.orders(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  quantity integer not null,
  price numeric not null,
  size text,
  color text
);

-- 8. Reviews Table
create table if not exists public.reviews (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  review text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. Style Preferences Table
create table if not exists public.style_preferences (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  preferred_styles text[] default '{}',
  favorite_colors text[] default '{}',
  preferred_categories text[] default '{}',
  budget_range text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id)
);

-- 10. AI Conversations Table
create table if not exists public.ai_conversations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text default 'New Style Chat',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. AI Messages Table
create table if not exists public.ai_messages (
  id uuid default uuid_generate_v4() primary key,
  conversation_id uuid references public.ai_conversations(id) on delete cascade not null,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 12. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid default uuid_generate_v4() primary key,
  email text unique not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS) Setup

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.wishlist enable row level security;
alter table public.cart enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;
alter table public.style_preferences enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Policies

-- Profiles
create policy "Public profiles are viewable by everyone." on public.profiles for select using (true);
create policy "Users can insert their own profile." on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile." on public.profiles for update using (auth.uid() = id);

-- Categories & Products (Public read, admin write - assuming admin is managed via app logic or separate role, for now just allow select)
create policy "Categories are viewable by everyone." on public.categories for select using (true);
create policy "Products are viewable by everyone." on public.products for select using (true);
-- Note: Admin write policies should be added later if you use a specific 'admin' role or flag in profiles.

-- Wishlist
create policy "Users can view own wishlist." on public.wishlist for select using (auth.uid() = user_id);
create policy "Users can insert own wishlist." on public.wishlist for insert with check (auth.uid() = user_id);
create policy "Users can delete own wishlist." on public.wishlist for delete using (auth.uid() = user_id);

-- Cart
create policy "Users can view own cart." on public.cart for select using (auth.uid() = user_id);
create policy "Users can insert own cart." on public.cart for insert with check (auth.uid() = user_id);
create policy "Users can update own cart." on public.cart for update using (auth.uid() = user_id);
create policy "Users can delete own cart." on public.cart for delete using (auth.uid() = user_id);

-- Orders
create policy "Users can view own orders." on public.orders for select using (auth.uid() = user_id);
create policy "Users can insert own orders." on public.orders for insert with check (auth.uid() = user_id);
create policy "Users can view own order items." on public.order_items for select using (
  exists (select 1 from public.orders where public.orders.id = public.order_items.order_id and public.orders.user_id = auth.uid())
);
create policy "Users can insert own order items." on public.order_items for insert with check (
  exists (select 1 from public.orders where public.orders.id = order_id and public.orders.user_id = auth.uid())
);

-- Reviews
create policy "Reviews are viewable by everyone." on public.reviews for select using (true);
create policy "Users can insert own reviews." on public.reviews for insert with check (auth.uid() = user_id);
create policy "Users can update own reviews." on public.reviews for update using (auth.uid() = user_id);
create policy "Users can delete own reviews." on public.reviews for delete using (auth.uid() = user_id);

-- Style Preferences
create policy "Users can view own preferences." on public.style_preferences for select using (auth.uid() = user_id);
create policy "Users can insert own preferences." on public.style_preferences for insert with check (auth.uid() = user_id);
create policy "Users can update own preferences." on public.style_preferences for update using (auth.uid() = user_id);

-- AI Conversations & Messages
create policy "Users can view own AI conversations." on public.ai_conversations for select using (auth.uid() = user_id);
create policy "Users can insert own AI conversations." on public.ai_conversations for insert with check (auth.uid() = user_id);
create policy "Users can update own AI conversations." on public.ai_conversations for update using (auth.uid() = user_id);

create policy "Users can view own AI messages." on public.ai_messages for select using (
  exists (select 1 from public.ai_conversations where public.ai_conversations.id = public.ai_messages.conversation_id and public.ai_conversations.user_id = auth.uid())
);
create policy "Users can insert own AI messages." on public.ai_messages for insert with check (
  exists (select 1 from public.ai_conversations where public.ai_conversations.id = conversation_id and public.ai_conversations.user_id = auth.uid())
);

-- Newsletter
create policy "Anyone can insert newsletter subscription." on public.newsletter_subscribers for insert with check (true);

-- Triggers for updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger on_profile_updated before update on public.profiles for each row execute procedure public.handle_updated_at();
create trigger on_product_updated before update on public.products for each row execute procedure public.handle_updated_at();
create trigger on_cart_updated before update on public.cart for each row execute procedure public.handle_updated_at();
create trigger on_order_updated before update on public.orders for each row execute procedure public.handle_updated_at();
create trigger on_style_preferences_updated before update on public.style_preferences for each row execute procedure public.handle_updated_at();
create trigger on_ai_conversations_updated before update on public.ai_conversations for each row execute procedure public.handle_updated_at();

-- 13. Wardrobe Items
create table if not exists public.wardrobe_items (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  image_path text not null,
  image_url text not null,
  name text,
  category text,
  subcategory text,
  color text,
  secondary_color text,
  pattern text,
  material text,
  style text,
  fit text,
  season text,
  formality text,
  ai_confidence numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 14. Saved Outfits
create table if not exists public.saved_outfits (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  occasion text,
  style text,
  item_ids text[] not null,
  ai_description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Wardrobe RLS
alter table public.wardrobe_items enable row level security;
alter table public.saved_outfits enable row level security;

create policy "Users can view own wardrobe items." on public.wardrobe_items for select using (auth.uid() = user_id);
create policy "Users can insert own wardrobe items." on public.wardrobe_items for insert with check (auth.uid() = user_id);
create policy "Users can update own wardrobe items." on public.wardrobe_items for update using (auth.uid() = user_id);
create policy "Users can delete own wardrobe items." on public.wardrobe_items for delete using (auth.uid() = user_id);

create policy "Users can view own saved outfits." on public.saved_outfits for select using (auth.uid() = user_id);
create policy "Users can insert own saved outfits." on public.saved_outfits for insert with check (auth.uid() = user_id);
create policy "Users can update own saved outfits." on public.saved_outfits for update using (auth.uid() = user_id);
create policy "Users can delete own saved outfits." on public.saved_outfits for delete using (auth.uid() = user_id);

create trigger on_wardrobe_items_updated before update on public.wardrobe_items for each row execute procedure public.handle_updated_at();
create trigger on_saved_outfits_updated before update on public.saved_outfits for each row execute procedure public.handle_updated_at();

-- Attempt to create the storage bucket for wardrobe-images
-- Note: In many Supabase setups, you can't run this via raw SQL unless you are superuser.
-- We will try anyway, but the user might need to do this via Dashboard.
insert into storage.buckets (id, name, public) 
values ('wardrobe-images', 'wardrobe-images', false)
on conflict (id) do nothing;

-- Storage Policies for wardrobe-images
create policy "Users can view own wardrobe images" on storage.objects for select using ( bucket_id = 'wardrobe-images' and auth.uid() = owner );
create policy "Users can upload own wardrobe images" on storage.objects for insert with check ( bucket_id = 'wardrobe-images' and auth.uid() = owner );
create policy "Users can delete own wardrobe images" on storage.objects for delete using ( bucket_id = 'wardrobe-images' and auth.uid() = owner );
create policy "Users can update own wardrobe images" on storage.objects for update using ( bucket_id = 'wardrobe-images' and auth.uid() = owner );
