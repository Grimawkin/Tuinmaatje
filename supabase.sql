-- Tuinmaatje: database voor Supabase
-- Plak dit in Supabase > SQL Editor > New query en klik op Run.

create table if not exists public.items (
  id          text primary key,
  type        text not null,             -- zone, plant, taak, status
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null,      -- tijd van de wijziging (door de app gezet)
  deleted     boolean not null default false,
  synced_at   timestamptz not null default now()  -- tijd van aankomst op de server (door de trigger gezet)
);

create index if not exists items_synced_at on public.items (synced_at);

-- synced_at altijd door de server laten zetten, zodat geen wijziging gemist wordt
create or replace function public.zet_synced_at() returns trigger
language plpgsql as $$
begin
  new.synced_at := clock_timestamp();
  return new;
end $$;

drop trigger if exists items_synced_at_trg on public.items;
create trigger items_synced_at_trg before insert or update on public.items
for each row execute function public.zet_synced_at();

-- Beveiliging: alleen ingelogde gebruikers (jij en Irene) mogen lezen en schrijven.
alter table public.items enable row level security;

drop policy if exists "ingelogd lezen" on public.items;
create policy "ingelogd lezen" on public.items
  for select to authenticated using (true);

drop policy if exists "ingelogd schrijven" on public.items;
create policy "ingelogd schrijven" on public.items
  for insert to authenticated with check (true);

drop policy if exists "ingelogd wijzigen" on public.items;
create policy "ingelogd wijzigen" on public.items
  for update to authenticated using (true) with check (true);

-- Niemand verwijdert echt: de app markeert items als deleted.

-- ===== Foto's (Supabase Storage) =====
-- Bucket "fotos": privé, max 2 MB per bestand, alleen JPEG (de app verkleint foto's zelf).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', false, 2097152, array['image/jpeg'])
on conflict (id) do nothing;

drop policy if exists "fotos lezen" on storage.objects;
create policy "fotos lezen" on storage.objects for select to authenticated using (bucket_id = 'fotos');
drop policy if exists "fotos uploaden" on storage.objects;
create policy "fotos uploaden" on storage.objects for insert to authenticated with check (bucket_id = 'fotos');
drop policy if exists "fotos wijzigen" on storage.objects;
create policy "fotos wijzigen" on storage.objects for update to authenticated using (bucket_id = 'fotos') with check (bucket_id = 'fotos');
drop policy if exists "fotos verwijderen" on storage.objects;
create policy "fotos verwijderen" on storage.objects for delete to authenticated using (bucket_id = 'fotos');

-- ===== Wakker houden =====
-- Een onschuldige functie die alleen de tijd teruggeeft; de GitHub Action roept hem twee keer per week aan.
create or replace function public.wakker() returns timestamptz
language sql stable as $$ select now() $$;
grant execute on function public.wakker() to anon, authenticated;
