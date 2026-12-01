-- Crie primeiro o usuário no Auth > Users. Troque o e-mail abaixo pelo real DA CONTA DE TESTE.
-- Execute somente no SQL Editor administrativo; jamais no navegador.
insert into public.mv_staff(user_id)
select id from auth.users where email = 'atendente@example.test'
on conflict do nothing;
select u.email, s.user_id from public.mv_staff s join auth.users u on u.id=s.user_id;
