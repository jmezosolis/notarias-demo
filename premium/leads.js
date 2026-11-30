/* Almacén de contactos (Premium).
   DEMO: guarda en el navegador (localStorage). En producción se sustituye
   por una base de datos (p. ej. Supabase) cambiando solo este archivo:
   mismas funciones save / all / update / remove / clear / csv. */
window.Leads=(function(){
  const K="leads_"+((window.CONFIG&&CONFIG.notaria.marca.numero)||"x");
  const load=()=>{try{return JSON.parse(localStorage.getItem(K)||"[]")}catch(e){return[]}};
  const store=a=>{try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}};
  const esc=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"';
  return{
    save(l){
      const a=load();
      const r=Object.assign({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),fecha:new Date().toISOString(),estado:"nuevo",notas:""},l);
      a.unshift(r);store(a);return r;
    },
    all:load,
    update(id,patch){const a=load();const i=a.findIndex(x=>x.id===id);if(i>=0){Object.assign(a[i],patch);store(a)}},
    remove(id){store(load().filter(x=>x.id!==id))},
    clear(){store([])},
    csv(){
      const c=["fecha","origen","estado","nombre","telefono","correo","tramite","monto","mensaje","notas"];
      return "﻿"+[c.join(",")].concat(load().map(l=>c.map(k=>esc(l[k])).join(","))).join("\r\n");
    }
  };
})();
