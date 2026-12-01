export const statuses = ['Recebida','Em análise','Aprovada','Recusada','Concluída'];
export const nextStatuses = s => ({'Recebida':['Em análise'],'Em análise':['Aprovada','Recusada'],'Aprovada':['Concluída']}[s] || []);
export function validateRequest(v){
  const data = Object.fromEntries(['order_number','product','kind','reason'].map(k=>[k,String(v[k]??'').trim()]));
  if(data.order_number.length<3 || data.order_number.length>60 || data.product.length<2 || data.product.length>120 || data.reason.length<5 || data.reason.length>1000 || !['Troca','Devolução'].includes(data.kind)) throw Error('Confira os campos obrigatórios e seus limites.');
  return data;
}
export function validatePhoto(file){
  const ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[file.type];
  if(!ext || file.size<1 || file.size>5242880) throw Error('Use PNG, JPEG ou WebP de até 5 MB.');
  return ext;
}
export function validateConfig({url,key}){
  const u=new URL(url); if(u.protocol!=='https:' || !/^[a-z0-9-]+\.supabase\.co$/.test(u.hostname) || u.pathname!=='/' || u.search || u.hash || u.username || u.password || /seu-projeto/i.test(u.hostname)) throw Error('Configure a URL HTTPS do seu projeto em config.js.');
  if(key.startsWith('sb_publishable_') && !key.includes('SUBSTITUA')) return;
  // Chave anon JWT antiga: recuse service_role e qualquer outro papel.
  try {const payload=JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))); if(payload.role==='anon') return;} catch{}
  throw Error('Configure somente a chave publishable ou anon.');
}
export class Api {
  constructor(config, fetcher=globalThis.fetch.bind(globalThis)){validateConfig(config); this.base=config.url.replace(/\/$/,''); this.key=config.key; this.fetcher=fetcher; this.token=null; this.user=null;}
  async call(path,{method='GET',body,headers={},binary=false}={}){
    const h={apikey:this.key,...(this.token?{Authorization:`Bearer ${this.token}`}:{}) ,...headers};
    if(body!==undefined && !(body instanceof Blob)){h['Content-Type']='application/json'; body=JSON.stringify(body);}
    const res=await this.fetcher(this.base+path,{method,headers:h,body});
    if(!res.ok){const err=Error(`Operação recusada ou indisponível (HTTP ${res.status}). Confira credenciais, campos e permissões.`);err.status=res.status;throw err;}
    if(binary)return res.blob(); if(res.status===204)return null; const text=await res.text();return text?JSON.parse(text):null;
  }
  async login(email,password){const d=await this.call('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});this.token=d.access_token;this.user=d.user;return this.user;}
  async logout(){try{if(this.token) await this.call('/auth/v1/logout',{method:'POST'});}finally{this.token=null;this.user=null;}}
  isStaff(){return this.call('/rest/v1/rpc/mv_is_staff',{method:'POST',body:{}});}
  list(){return this.call('/rest/v1/mv_requests?select=*&order=created_at.desc');}
  create(data){return this.call('/rest/v1/mv_requests',{method:'POST',body:validateRequest(data),headers:{Prefer:'return=representation'}}).then(rows=>rows[0]);}
  change(id,status){if(!statuses.includes(status))throw Error('Status inválido.');return this.call('/rest/v1/mv_requests?id=eq.'+encodeURIComponent(id),{method:'PATCH',body:{status},headers:{Prefer:'return=representation'}}).then(rows=>{if(rows.length!==1)throw Error('Solicitação não encontrada ou sem permissão.');return rows[0];});}
  history(id){return this.call('/rest/v1/mv_events?request_id=eq.'+encodeURIComponent(id)+'&select=previous_status,new_status,created_at&order=id.asc');}
  upload(id,file){const ext=validatePhoto(file);return this.call('/storage/v1/object/mv-evidence/'+encodeURIComponent(id)+'/'+crypto.randomUUID()+'.'+ext,{method:'POST',body:file,headers:{'Content-Type':file.type,'x-upsert':'false'}});}
  files(id){return this.call('/storage/v1/object/list/mv-evidence',{method:'POST',body:{prefix:id,limit:100,offset:0}});}
  photo(id,name){return this.call('/storage/v1/object/authenticated/mv-evidence/'+encodeURIComponent(id)+'/'+encodeURIComponent(name),{binary:true});}
}
