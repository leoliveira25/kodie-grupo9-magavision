// TESTE REAL em projeto Supabase isolado. Cria registros fictícios persistentes.
import assert from 'node:assert/strict';import {Api} from '../site/api.js';
const e=process.env;const config={url:e.SUPABASE_URL,key:e.SUPABASE_KEY};const a=new Api(config),b=new Api(config),s=new Api(config),anon=new Api(config);
const tag=Date.now().toString();const data={order_number:'QA-'+tag,product:'Fone fictício',kind:'Troca',reason:'Teste automatizado fictício'};
let count=0;const check=(name)=>{count++;console.log('PASSOU:',name);};
const denied=async fn=>{let result;try{result=await fn();}catch(err){assert.ok([400,401,403,404].includes(err.status),`Falha inesperada: ${err.status}`);return;}assert.ok(Array.isArray(result)&&result.length===0,'Operação indevida permitida');};
try{
 await denied(()=>anon.list());check('anônimo bloqueado');
 await a.login(e.CLIENT_A_EMAIL,e.CLIENT_A_PASSWORD);await b.login(e.CLIENT_B_EMAIL,e.CLIENT_B_PASSWORD);await s.login(e.STAFF_EMAIL,e.STAFF_PASSWORD);assert.equal(await a.isStaff(),false);assert.equal(await b.isStaff(),false);assert.equal(await s.isStaff(),true);assert.notEqual(a.user.id,b.user.id);assert.notEqual(a.user.id,s.user.id);assert.notEqual(b.user.id,s.user.id);check('3 identidades e papel real');
 const r=await a.create(data);const r2=await b.create({...data,order_number:'QA-B-'+tag});assert.notEqual(r.protocol,r2.protocol);assert.equal(r.status,'Recebida');check('cadastro e protocolos únicos');
 assert.ok((await a.list()).some(x=>x.id===r.id));assert.ok(!(await b.list()).some(x=>x.id===r.id));assert.ok(!(await a.list()).some(x=>x.id===r2.id));check('isolamento entre clientes');
 await denied(()=>b.history(r.id));await denied(()=>a.call('/rest/v1/mv_requests?id=eq.'+r.id,{method:'PATCH',body:{status:'Em análise'},headers:{Prefer:'return=representation'}}));check('cliente não lê histórico alheio nem muda status');
 await denied(()=>a.call('/rest/v1/mv_staff',{method:'POST',body:{user_id:a.user.id}}));await denied(()=>a.call('/rest/v1/mv_requests',{method:'POST',body:{...data,owner_id:b.user.id,status:'Aprovada'}}));check('elevação de privilégio e manipulação de campos bloqueadas');
 await denied(()=>a.call('/rest/v1/mv_requests',{method:'POST',body:{...data,reason:'x'}}));check('restrição no banco');
 assert.ok((await s.list()).some(x=>x.id===r.id));await denied(()=>s.call('/rest/v1/mv_requests?id=eq.'+r.id,{method:'PATCH',body:{status:'Concluída'},headers:{Prefer:'return=representation'}}));await s.change(r.id,'Em análise');await s.change(r.id,'Aprovada');await s.change(r.id,'Aprovada');await s.change(r.id,'Concluída');const hist=await a.history(r.id);assert.deepEqual(hist.map(x=>x.new_status),['Recebida','Em análise','Aprovada','Concluída']);check('transições, histórico e ausência de duplicação');
 await denied(()=>a.call('/rest/v1/mv_events',{method:'POST',body:{request_id:r.id,new_status:'Concluída'}}));check('histórico não editável pelo cliente');
 const png=new Blob([Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aWZsAAAAASUVORK5CYII=','base64')],{type:'image/png'});await a.upload(r.id,png);const files=await a.files(r.id);assert.ok(files.length);const name=files[0].name;assert.ok((await s.photo(r.id,name)).size>0);await denied(()=>b.photo(r.id,name));await denied(()=>b.upload(r.id,png));check('imagem privada: dono e SAC, terceiro bloqueado');
 await a.logout();await a.login(e.CLIENT_A_EMAIL,e.CLIENT_A_PASSWORD);assert.equal((await a.list()).find(x=>x.id===r.id).status,'Concluída');check('persistência após nova sessão');
 console.log(`RESULTADO: ${count} grupos aprovados. Registros QA-${tag} mantidos para auditoria.`);
}catch(err){console.error('FALHOU:',err.message);process.exitCode=1;}finally{await Promise.allSettled([a.logout(),b.logout(),s.logout()]);}
