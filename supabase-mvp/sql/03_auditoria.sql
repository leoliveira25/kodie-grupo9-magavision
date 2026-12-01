-- Apenas para o administrador, no SQL Editor (não comprova RLS por si só).
select tablename, rowsecurity from pg_tables where schemaname='public' and tablename like 'mv_%';
select tablename, policyname, roles, cmd from pg_policies where (schemaname='public' and tablename like 'mv_%') or (schemaname='storage' and policyname like 'mv_%');
select protocol, order_number, kind, status, created_at, updated_at from public.mv_requests order by created_at desc;
select r.protocol, e.previous_status, e.new_status, e.created_at from public.mv_events e join public.mv_requests r on r.id=e.request_id order by e.id;
select status, count(*) from public.mv_requests group by status;
select id, public, file_size_limit from storage.buckets where id='mv-evidence';
-- Deve retornar zero linhas: solicitações sem evento inicial.
select r.id from public.mv_requests r where not exists(select 1 from public.mv_events e where e.request_id=r.id and e.previous_status is null);
