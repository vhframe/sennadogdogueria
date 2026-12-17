-- ============================================================================
-- SENNA DOG DOGUERIA — SCRIPT SQL COMPLETO PARA SUPABASE (PostgreSQL)
-- Execute este script inteiro no SQL Editor do seu projeto Supabase.
-- ============================================================================

-- 1. Função de atualização automática de timestamp
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 2. TABELA PRINCIPAL DO PORTFÓLIO (portfolio_config)
-- ============================================================================
create table if not exists public.portfolio_config (
  id text primary key check (id = 'main'),
  brand_name text not null check (char_length(brand_name) between 1 and 80),
  unit_name text not null check (char_length(unit_name) between 1 and 80),
  logo_url text not null check (char_length(logo_url) between 1 and 500),
  hero_title text not null check (char_length(hero_title) between 1 and 140),
  hero_subtitle text not null check (char_length(hero_subtitle) between 1 and 220),
  promo_text text not null default '' check (char_length(promo_text) <= 140),
  hero_image_url text not null check (char_length(hero_image_url) between 1 and 500),
  gallery_images text[] not null default '{}' check (coalesce(array_length(gallery_images, 1), 0) <= 6),
  menu_url text not null check (char_length(menu_url) between 1 and 500),
  menu_button_label text not null check (char_length(menu_button_label) between 1 and 60),
  whatsapp_1_number text not null check (whatsapp_1_number ~ '^[0-9]{10,15}$'),
  whatsapp_1_label text not null check (char_length(whatsapp_1_label) between 1 and 60),
  whatsapp_2_number text not null check (whatsapp_2_number ~ '^[0-9]{10,15}$'),
  whatsapp_2_label text not null check (char_length(whatsapp_2_label) between 1 and 60),
  whatsapp_message text not null check (char_length(whatsapp_message) between 1 and 240),
  address_text text not null check (char_length(address_text) between 1 and 180),
  opening_hours text not null check (char_length(opening_hours) <= 100),
  location_url text not null check (char_length(location_url) between 1 and 500),
  location_button_label text not null check (char_length(location_button_label) between 1 and 60),
  instagram_url text not null check (char_length(instagram_url) between 1 and 500),
  instagram_handle text not null check (char_length(instagram_handle) between 1 and 60),
  instagram_button_label text not null check (char_length(instagram_button_label) between 1 and 60),
  footer_text text not null check (char_length(footer_text) between 1 and 160),
  show_promo_banner boolean not null default true,
  show_menu_button boolean not null default true,
  show_whatsapp_1_button boolean not null default true,
  show_whatsapp_2_button boolean not null default true,
  show_location_button boolean not null default true,
  show_instagram_button boolean not null default true,
  show_floating_whatsapp boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_portfolio_config_updated_at on public.portfolio_config;
create trigger trg_portfolio_config_updated_at
  before update on public.portfolio_config
  for each row execute function public.handle_updated_at();

alter table public.portfolio_config enable row level security;

drop policy if exists "Leitura pública do portfólio" on public.portfolio_config;
create policy "Leitura pública do portfólio"
  on public.portfolio_config
  for select
  to anon, authenticated
  using (id = 'main');

drop policy if exists "Edição restrita a autenticados" on public.portfolio_config;
create policy "Edição restrita a autenticados"
  on public.portfolio_config
  for all
  to authenticated
  using (id = 'main')
  with check (id = 'main');

-- ============================================================================
-- 3. TABELA DE HORÁRIOS DE FUNCIONAMENTO (opening_hours)
-- ============================================================================
create table if not exists public.opening_hours (
  day_of_week smallint primary key check (day_of_week between 0 and 6),
  day_label text not null check (char_length(day_label) between 2 and 10),
  opens_at text not null default '17:30' check (opens_at ~ '^[0-2][0-9]:[0-5][0-9]$'),
  closes_at text not null default '23:30' check (closes_at ~ '^[0-2][0-9]:[0-5][0-9]$'),
  is_open boolean not null default true,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_opening_hours_updated_at on public.opening_hours;
create trigger trg_opening_hours_updated_at
  before update on public.opening_hours
  for each row execute function public.handle_updated_at();

alter table public.opening_hours enable row level security;

drop policy if exists "Leitura pública dos horários" on public.opening_hours;
create policy "Leitura pública dos horários"
  on public.opening_hours
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Edição de horários autenticada" on public.opening_hours;
create policy "Edição de horários autenticada"
  on public.opening_hours
  for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 4. TABELA DE DESTAQUES DA MARCA (highlights)
-- ============================================================================
create table if not exists public.highlights (
  id smallserial primary key,
  sort_order smallint not null unique,
  emoji text not null check (char_length(emoji) between 1 and 8),
  title text not null check (char_length(title) between 1 and 80),
  description text not null check (char_length(description) between 1 and 220),
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_highlights_updated_at on public.highlights;
create trigger trg_highlights_updated_at
  before update on public.highlights
  for each row execute function public.handle_updated_at();

alter table public.highlights enable row level security;

drop policy if exists "Leitura pública dos destaques" on public.highlights;
create policy "Leitura pública dos destaques"
  on public.highlights
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Edição de destaques autenticada" on public.highlights;
create policy "Edição de destaques autenticada"
  on public.highlights
  for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 5. TABELA DE MÉTRICAS DE CLIQUES DO LINK NA BIO (link_clicks)
-- ============================================================================
create table if not exists public.link_clicks (
  id bigint generated always as identity primary key,
  button_key text not null check (button_key in ('menu', 'whatsapp_1', 'whatsapp_2', 'location', 'instagram', 'floating_whatsapp')),
  user_agent text default '' check (char_length(coalesce(user_agent, '')) <= 300),
  clicked_at timestamptz not null default now()
);

create index if not exists idx_link_clicks_button_date
  on public.link_clicks (button_key, clicked_at desc);

alter table public.link_clicks enable row level security;

drop policy if exists "Registro público de cliques" on public.link_clicks;
create policy "Registro público de cliques"
  on public.link_clicks
  for insert
  to anon, authenticated
  with check (button_key in ('menu', 'whatsapp_1', 'whatsapp_2', 'location', 'instagram', 'floating_whatsapp'));

drop policy if exists "Leitura de cliques restrita a autenticados" on public.link_clicks;
create policy "Leitura de cliques restrita a autenticados"
  on public.link_clicks
  for select
  to authenticated
  using (true);

-- ============================================================================
-- 6. DADOS INICIAIS (SEED)
-- ============================================================================
insert into public.portfolio_config (
  id,
  brand_name,
  unit_name,
  logo_url,
  hero_title,
  hero_subtitle,
  promo_text,
  hero_image_url,
  gallery_images,
  menu_url,
  menu_button_label,
  whatsapp_1_number,
  whatsapp_1_label,
  whatsapp_2_number,
  whatsapp_2_label,
  whatsapp_message,
  address_text,
  opening_hours,
  location_url,
  location_button_label,
  instagram_url,
  instagram_handle,
  instagram_button_label,
  footer_text
)
values (
  'main',
  'Senna Dog Dogueria',
  'Unidade Vetorazzo',
  '/assets/aistudio/images__5__8247e6bb.jpeg',
  'O SEU HOT DOG FAVORITO ESTÁ AQUI!',
  'Hot dogs prensados e hambúrgueres artesanais, quentinhos e recheados de sabor!',
  'Hot Dogs Prensados & Hambúrgueres Artesanais na Unidade Vetorazzo!',
  '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.536.16_fcad7a96.jpeg',
  array[
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.536.16_fcad7a96.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.5sada6.16_78af88f6.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_319.56.16_b66d688f.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.56.16_92574b11.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-16_at_19.56.16sda_3905d191.jpeg'
  ],
  'https://sennadog.menudino.com/',
  'CARDÁPIO DIGITAL',
  '5517991747057',
  'WHATSAPP 1 · VETORAZZO',
  '5517992147047',
  'WHATSAPP 2 · VETORAZZO',
  'Olá! Vim pelo Instagram da Senna Dog e gostaria de fazer um pedido!',
  'Unidade Vetorazzo — São José do Rio Preto, SP',
  'Todos os dias (Dom a Sáb) · 17:30 às 23:30',
  'https://www.google.com/maps/search/?api=1&query=Senna+Dog+Dogueria+Vetorazzo+Sao+Jose+do+Rio+Preto',
  'LOCALIZAÇÃO NO GOOGLE MAPS',
  'https://www.instagram.com/sennadogdogueria/',
  '@sennadogdogueria',
  'INSTAGRAM OFICIAL',
  'Senna Dog – O verdadeiro sabor do hot dog prensado!'
)
on conflict (id) do update set
  menu_url = excluded.menu_url,
  hero_subtitle = excluded.hero_subtitle,
  promo_text = excluded.promo_text,
  opening_hours = excluded.opening_hours,
  gallery_images = excluded.gallery_images;

insert into public.opening_hours (day_of_week, day_label, opens_at, closes_at, is_open)
values
  (0, 'DOM', '17:30', '23:30', true),
  (1, 'SEG', '17:30', '23:30', true),
  (2, 'TER', '17:30', '23:30', true),
  (3, 'QUA', '17:30', '23:30', true),
  (4, 'QUI', '17:30', '23:30', true),
  (5, 'SEX', '17:30', '23:30', true),
  (6, 'SÁB', '17:30', '23:30', true)
on conflict (day_of_week) do update set
  opens_at = excluded.opens_at,
  closes_at = excluded.closes_at,
  is_open = excluded.is_open;

insert into public.highlights (sort_order, emoji, title, description, is_active)
values
  (1, '🌭', 'Hot Dogs prensados.', 'Pão tostado na chapa, dourado por fora e super suculento por dentro.', true),
  (2, '🍔', 'Hambúrgueres artesanais.', 'Blend suculento na brasa/chapa com cheddar derretido, bacon e pão brioche.', true),
  (3, '🔥', 'Ingredientes selecionados.', 'Carnes temperadas na casa, molhos especiais e insumos frescos todo dia.', true),
  (4, '🧀', 'Muito recheio e sabor.', 'Cheddar cremoso, catupiry e batata palha crocante sem economia.', true),
  (5, '🚀', 'Entrega rápida.', 'Pedido direto no cardápio ou WhatsApp para chegar quentinho até você.', true),
  (6, '❤️', 'Qualidade em cada pedido.', 'Capricho na montagem de cada prensado, burger e combo.', true)
on conflict (sort_order) do nothing;
