/* Asistente virtual — SIMULADO (sin IA real).
   Flujo guiado con botones + reconocimiento simple de palabras clave.
   Para conectar IA real: reemplazar la lógica de entrada() por una llamada
   a un servidor intermedio (Cloudflare Worker / Edge Function); la clave de
   API nunca debe estar en el navegador. El resto del flujo no cambia. */
(function(){
  const C=window.CONFIG,N=C.notaria,P=(C.premium&&C.premium.asistente)||{};
  const nombre=P.nombre||"Asistente virtual";
  const fmt=n=>n.toLocaleString("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0});
  const honor=v=>{let prev=0,t=0;for(const x of C.tramosHonorarios){if(v>prev)t+=(Math.min(v,x.hasta)-prev)*x.pct;prev=x.hasta;if(v<=x.hasta)break}return Math.max(t,C.honorariosMinimos)};
  const fijos=()=>Object.values(C.gastosFijos).reduce((a,b)=>a+b,0);
  const estimar={
    compraventa:v=>{const h=honor(v);return h*(1+C.iva)+v*C.isai+Math.max(v*C.registro,C.registroMinimo)+fijos()},
    donacion:v=>{const h=honor(v)*0.9;return h*(1+C.iva)+Math.max(v*C.registro,C.registroMinimo)+fijos()},
    testamento:()=>{const h=C.testamento.publicoAbierto;return h*(1+C.iva)+C.testamento.registroAviso},
    poder:()=>{const h=C.poderes.administracion;return h*(1+C.iva)+600}
  };
  const TRAM={compraventa:"Compraventa de inmueble",donacion:"Donación",testamento:"Testamento",poder:"Poder"};
  const REQ={
    compraventa:"Compraventa: identificación oficial de las partes, CURP, RFC, comprobante de domicilio, escritura o título del inmueble, recibo de predial al corriente, certificado de libertad de gravamen y avalúo.",
    donacion:"Donación: identificación del donante y donatario, CURP, RFC, escritura del inmueble, predial al corriente y acta que acredite el parentesco si aplica.",
    testamento:"Testamento: identificación oficial, CURP, acta de nacimiento, datos de herederos y descripción de bienes. Se otorga en una cita.",
    poder:"Poder: identificación oficial de quien otorga y de quien recibe, CURP y la descripción de las facultades que desea conceder."
  };
  const st={paso:"menu",datos:{}};

  const root=document.createElement("div");root.id="asi";
  root.innerHTML=`<style>
#asi{font-family:Poppins,Roboto,system-ui,sans-serif}
#asi .fab{position:fixed;right:20px;bottom:76px;z-index:60;border:0;border-radius:999px;background:var(--navy,#162843);color:#fff;padding:13px 20px;font:600 15px Poppins,sans-serif;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.35);display:flex;gap:8px;align-items:center}
#asi .fab i{width:9px;height:9px;border-radius:50%;background:#4cd37b;display:block}
#asi .abox{padding:0;margin:0;position:fixed;right:20px;top:84px;z-index:61;width:min(380px,calc(100vw - 32px));height:min(560px,calc(100vh - 110px));background:#fff;border-radius:18px;box-shadow:0 20px 50px rgba(0,0,0,.4);display:none;flex-direction:column;overflow:hidden;color:#1c2430}
#asi .abox.on{display:flex}
#asi .ahd{background:var(--navy,#162843);color:#fff;padding:13px 16px;display:flex;justify-content:space-between;align-items:center}
#asi .ahd b{font-size:16px;font-weight:600}#asi .ahd small{display:block;font-size:11px;color:var(--sky,#a8d4f0);font-weight:400}
#asi .ahd button{background:rgba(255,255,255,.15);border:0;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer}
#asi .log{flex:1;overflow:auto;padding:14px;background:#f3f5f8;display:flex;flex-direction:column;gap:8px}
#asi .m{max-width:86%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.45;white-space:pre-wrap}
#asi .m.b{background:#fff;border:1px solid #e0e6ee;align-self:flex-start;border-bottom-left-radius:4px}
#asi .m.u{background:var(--navy,#162843);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
#asi .opts{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start}
#asi .opts button{background:#fff;border:1px solid var(--blue,#3d8fd6);color:var(--navy,#162843);padding:7px 12px;border-radius:999px;font:500 13.5px Poppins,sans-serif;cursor:pointer}
#asi .opts button:hover{background:var(--tint,#e5f1fb)}
#asi .typing{color:#7b8696;font-size:13px;align-self:flex-start}
#asi form{display:flex;gap:8px;padding:10px;border-top:1px solid #e3e8ef;background:#fff}
#asi form input{flex:1;border:1px solid #d5deea;border-radius:999px;padding:10px 14px;font:14.5px Roboto,sans-serif}
#asi form button{border:0;background:var(--navy,#162843);color:#fff;border-radius:999px;padding:0 16px;cursor:pointer}
#asi a.wa{display:inline-block;background:#25d366;color:#fff;padding:9px 16px;border-radius:999px;text-decoration:none;font-weight:600;font-size:14px;align-self:flex-start}
#asi .aviso{font-size:11px;color:#7b8696;text-align:center;padding:0 10px 8px;background:#fff}
</style>
<section class="abox" id="asi-box" aria-label="${nombre}">
 <div class="ahd"><div><b>${nombre}</b><small>${N.nombre} · demostración simulada</small></div><button id="asi-x" aria-label="Cerrar">✕</button></div>
 <div class="log" id="asi-log" aria-live="polite"></div>
 <form id="asi-f"><input id="asi-i" placeholder="Escriba su mensaje…" autocomplete="off"><button>Enviar</button></form>
 <div class="aviso">Orientación general; no constituye asesoría legal ni cotización formal.</div>
</section>`;
  document.body.appendChild(root);
  const q=id=>root.querySelector("#"+id),log=q("asi-log");
  const scroll=()=>{log.scrollTop=log.scrollHeight};
  const user=t=>{const d=document.createElement("div");d.className="m u";d.textContent=t;log.appendChild(d);scroll()};

  function bot(texto,opts,extra){
    const ty=document.createElement("div");ty.className="typing";ty.textContent="escribiendo…";log.appendChild(ty);scroll();
    return new Promise(res=>setTimeout(()=>{
      ty.remove();
      const d=document.createElement("div");d.className="m b";d.textContent=texto;log.appendChild(d);
      if(extra)log.appendChild(extra);
      if(opts){
        const o=document.createElement("div");o.className="opts";
        opts.forEach(([k,t])=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>{o.remove();user(t);flujo(k)};o.appendChild(b)});
        log.appendChild(o);
      }
      scroll();res();
    },500+Math.random()*350));
  }
  const MENU=[["cotizar","Cotizar un trámite"],["requisitos","Requisitos"],["horario","Horario y ubicación"],["humano","Hablar con la notaría"]];
  const TRAM_OPTS=Object.keys(TRAM).map(k=>["t:"+k,TRAM[k]]);
  const POST=[["dejar","Que me contacten"],["cotizador","Ver cotizador detallado"],["menu","Volver al menú"]];

  function guardarContacto(){
    const d=st.datos;
    if(window.Leads)Leads.save({origen:d.tramite?"asistente (cotización)":"asistente",nombre:d.nombre,telefono:d.telefono,correo:"",tramite:d.tramite?TRAM[d.tramite]:"",monto:d.monto?Math.round(d.monto):0,mensaje:d.tramite?"Solicitó contacto desde el asistente":"Solicitó hablar con la notaría"});
    const msg=`Hola, soy ${d.nombre}. ${d.tramite?"Me interesa: "+TRAM[d.tramite]+(d.monto?" (estimado "+fmt(d.monto)+")":"")+". ":""}Mi teléfono: ${d.telefono}`;
    const a=document.createElement("a");a.className="wa";a.target="_blank";a.rel="noopener";a.textContent="Continuar por WhatsApp";
    a.href="https://wa.me/"+N.whatsapp+"?text="+encodeURIComponent(msg);
    return a;
  }

  async function flujo(k){
    if(k==="menu"){st.paso="menu";return bot("¿En qué más puedo ayudarle?",MENU)}
    if(k==="cotizar"){st.paso="menu";return bot("Claro. ¿Qué trámite le interesa?",TRAM_OPTS)}
    if(k.startsWith("t:")){
      const t=k.slice(2);st.datos.tramite=t;
      if(t==="compraventa"||t==="donacion"){st.paso="valor";return bot("¿Cuál es el valor aproximado del inmueble en pesos? (por ejemplo 1500000)")}
      st.datos.monto=estimar[t]();st.paso="menu";
      return bot(`Estimación orientativa para ${TRAM[t].toLowerCase()}: ${fmt(st.datos.monto)} (honorarios, IVA y gastos básicos).\n\nEs un cálculo de ejemplo; el monto final lo confirma la notaría.`,POST);
    }
    if(k==="cotizador"){location.href="index.html";return}
    if(k==="requisitos")return bot("¿De qué trámite quiere conocer los requisitos?",Object.keys(TRAM).map(x=>["r:"+x,TRAM[x]]));
    if(k.startsWith("r:"))return bot(REQ[k.slice(2)]+"\n\nLa lista final puede variar según su caso.",[["dejar","Que me contacten"],["menu","Volver al menú"]]);
    if(k==="horario")return bot(`Horario: ${N.horario}\nDirección: ${N.direccion}\nTeléfono: ${N.telefono}`,[["humano","Hablar con la notaría"],["menu","Volver al menú"]]);
    if(k==="humano"||k==="dejar"){st.paso="nombre";return bot("Con gusto. Le pediré dos datos para que la notaría se comunique con usted.\n\n¿Cuál es su nombre?")}
    if(k==="acepto"){
      st.paso="menu";const wa=guardarContacto();
      return bot(`Listo, ${st.datos.nombre}. Su solicitud quedó registrada y la notaría le contactará. También puede escribir directo por WhatsApp.`,[["menu","Volver al menú"]],wa);
    }
    if(k==="norecibir"){st.paso="menu";return bot("De acuerdo, no guardé sus datos. ¿Puedo ayudarle con otra cosa?",MENU)}
  }

  function intencion(t){
    t=t.toLowerCase();
    if(/compra|venta|casa|terreno|inmueble|escritur/.test(t))return "t:compraventa";
    if(/donaci/.test(t))return "t:donacion";
    if(/testament|herencia/.test(t))return "t:testamento";
    if(/poder/.test(t))return "t:poder";
    if(/requisit|document|papeles/.test(t))return "requisitos";
    if(/horari|ubic|direcci|donde|dónde|mapa/.test(t))return "horario";
    if(/cuesta|precio|cotiz|costo|cuánto|cuanto/.test(t))return "cotizar";
    if(/human|persona|llamar|contact|cita|notari|asesor/.test(t))return "humano";
    return null;
  }

  async function entrada(t){
    t=t.trim();if(!t)return;user(t);
    if(st.paso==="valor"){
      const v=parseFloat(t.replace(/[^\d.]/g,""));
      if(!(v>0))return bot("No pude leer ese monto. Escríbalo solo con números, por ejemplo 1500000.");
      st.datos.monto=estimar[st.datos.tramite](v);st.paso="menu";
      return bot(`Estimación orientativa para ${TRAM[st.datos.tramite].toLowerCase()} de ${fmt(v)}: ${fmt(st.datos.monto)} (honorarios, IVA, impuestos, registro y gastos básicos).\n\nEs un cálculo de ejemplo; el monto final lo confirma la notaría.`,POST);
    }
    if(st.paso==="nombre"){
      if(t.length<3)return bot("¿Me indica su nombre completo, por favor?");
      st.datos.nombre=t;st.paso="tel";
      return bot(`Mucho gusto, ${t}. ¿A qué número de teléfono podemos llamarle? (10 dígitos)`);
    }
    if(st.paso==="tel"){
      const d=t.replace(/\D/g,"");
      if(d.length<10)return bot("Ese número parece incompleto. Escriba los 10 dígitos de su teléfono.");
      st.datos.telefono=d;st.paso="aviso";
      return bot("Para guardar sus datos necesito su autorización conforme al aviso de privacidad de la notaría. ¿Nos autoriza a contactarle?",[["acepto","Sí, autorizo"],["norecibir","No, gracias"]]);
    }
    const k=intencion(t);
    if(k)return flujo(k);
    return bot("Soy un asistente en demostración y por ahora respondo sobre trámites, requisitos, horario y contacto. ¿Qué desea hacer?",MENU);
  }

  q("asi-f").onsubmit=e=>{e.preventDefault();const i=q("asi-i");const v=i.value;i.value="";entrada(v)};
  function abrir(){
    q("asi-box").classList.add("on");
    if(!log.children.length)bot(P.bienvenida||`Hola, soy el ${nombre} de ${N.nombre}. Puedo orientarle sobre trámites y ayudarle a contactar a la notaría. ¿Qué necesita?`,MENU);
    setTimeout(()=>q("asi-i").focus(),50);
  }
  q("asi-x").onclick=()=>q("asi-box").classList.remove("on");
  window.abrirAsistente=abrir;
  /* Cualquier elemento con data-asistente (botón del menú superior) abre el chat */
  document.addEventListener("click",e=>{const t=e.target.closest("[data-asistente]");if(t){e.preventDefault();const n=document.getElementById("nav");if(n)n.classList.remove("open");abrir()}});
})();
