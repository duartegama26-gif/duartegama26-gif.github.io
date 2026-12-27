// O Ritmo do Dia saiu deste endereço: apaga o app guardado no aparelho e se desliga
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const n of await caches.keys())if(n.startsWith('ritmo-'))await caches.delete(n);
  await self.clients.claim();
  const abas=await self.clients.matchAll({type:'window'});
  await self.registration.unregister();
  for(const a of abas)a.navigate(a.url).catch(()=>{});
})()));
