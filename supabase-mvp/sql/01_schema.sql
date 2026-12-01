-- Execute uma vez em um NOVO projeto Supabase de demonstração.
-- Não executar em produção nem em um banco Lovable existente sem revisão.
begin;
create table public.mv_staff (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.mv_staff enable row level security;
revoke all on public.mv_staff from public, anon, authenticated;
create function public.mv_is_staff() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.mv_staff where user_id = (select auth.uid())); $$;
revoke all on function public.mv_is_staff() from public, anon, authenticated;
grant execute on function public.mv_is_staff() to authenticated;
create table public.mv_requests (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete restrict,
  protocol text not null unique default ('MV-' || upper(replace(gen_random_uuid()::text,'-',''))),
  order_number text not null check (char_length(btrim(order_number)) between 3 and 60),
  product text not null check (char_length(btrim(product)) between 2 and 120),
  kind text not null check (kind in ('Troca','Devolução')),
  reason text not null check (char_length(btrim(reason)) between 5 and 1000),
  status text not null default 'Recebida' check (status in ('Recebida','Em análise','Aprovada','Recusada','Concluída')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index mv_requests_owner_idx on public.mv_requests(owner_id);
create index mv_requests_status_idx on public.mv_requests(status);
create table public.mv_events (
  id bigint generated always as identity primary key,
  request_id uuid not null references public.mv_requests(id) on delete cascade,
  previous_status text,
  new_status text not null,
  actor_id uuid default auth.uid() references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index mv_events_request_idx on public.mv_events(request_id, id);
alter table public.mv_requests enable row level security;
alter table public.mv_events enable row level security;
revoke all on public.mv_requests, public.mv_events from public, anon, authenticated;
grant select on public.mv_requests, public.mv_events to authenticated;
grant insert(order_number,product,kind,reason) on public.mv_requests to authenticated;
grant update(status) on public.mv_requests to authenticated;
create policy mv_request_read on public.mv_requests for select to authenticated
using (owner_id = (select auth.uid()) or (select public.mv_is_staff()));
create policy mv_request_insert on public.mv_requests for insert to authenticated
with check (owner_id = (select auth.uid()) and status = 'Recebida' and not (select public.mv_is_staff()));
create policy mv_request_update on public.mv_requests for update to authenticated
using ((select public.mv_is_staff())) with check ((select public.mv_is_staff()));
create policy mv_event_read on public.mv_events for select to authenticated
using (exists (select 1 from public.mv_requests r where r.id = request_id));
create function public.mv_touch() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.status is distinct from old.status then
    if not ((old.status = 'Recebida' and new.status = 'Em análise') or
      (old.status = 'Em análise' and new.status in ('Aprovada','Recusada')) or
      (old.status = 'Aprovada' and new.status = 'Concluída')) then
      raise exception 'Transição de status inválida' using errcode='23514';
    end if;
    new.updated_at := now();
  end if;
  return new;
end; $$;
create trigger mv_touch before update on public.mv_requests for each row execute function public.mv_touch();
create function public.mv_record_event() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.mv_events(request_id,previous_status,new_status,actor_id) values(new.id,null,new.status,auth.uid());
  elsif old.status is distinct from new.status then
    insert into public.mv_events(request_id,previous_status,new_status,actor_id) values(new.id,old.status,new.status,auth.uid());
  end if;
  return new;
end; $$;
create trigger mv_record_event after insert or update of status on public.mv_requests for each row execute function public.mv_record_event();
revoke all on function public.mv_record_event(), public.mv_touch() from public, anon, authenticated;
-- Bucket privado: caminho <id-da-solicitacao>/<uuid>.<ext>.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('mv-evidence','mv-evidence',false,5242880,array['image/png','image/jpeg','image/webp']);
create policy mv_file_read on storage.objects for select to authenticated
using (bucket_id='mv-evidence' and exists (select 1 from public.mv_requests r where r.id::text=(storage.foldername(name))[1]));
create policy mv_file_insert on storage.objects for insert to authenticated
with check (bucket_id='mv-evidence' and array_length(storage.foldername(name),1)=1
 and storage.extension(name) in ('png','jpg','webp')
 and exists (select 1 from public.mv_requests r where r.id::text=(storage.foldername(name))[1] and r.owner_id=(select auth.uid())));
-- Sem UPDATE/DELETE públicos; administração faz limpeza pelo Storage.
commit;
