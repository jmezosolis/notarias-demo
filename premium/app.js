const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString("es-MX",{style:"currency",currency:"MXN"});
function honorariosPorValor(v){
  let prev=0,tot=0;
  for(const t of CONFIG.tramosHonorarios){
    if(v>prev) tot += (Math.min(v,t.hasta)-prev)*t.pct;
    prev=t.hasta; if(v<=t.hasta)break;
  }
  return Math.max(tot,CONFIG.honorariosMinimos);
}
const campoNum = (id,lbl,ph)=>`<label class="lb" for="${id}">${lbl}</label><input class="f" id="${id}" type="number" min="0" step="any" inputmode="decimal" placeholder="${ph||""}"><div class="err" id="e-${id}"></div>`;
const campoSel = (id,lbl,opts)=>`<div class="q">${lbl}</div><input type="hidden" id="${id}" value="${opts[0][0]}"><div class="choices" data-for="${id}">${opts.map((o,i)=>`<button type="button" class="ch${i?"":" sel"}" data-v="${o[0]}">${o[1]}</button>`).join("")}</div>`;

const ICON = {
  compraventa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  donacion:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8c-2 0-4-1-4-3a2 2 0 0 1 4 1 2 2 0 0 1 4-1c0 2-2 3-4 3z"/></svg>',
  testamento:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  poder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14 6 4 4M3 21l4-1 11-11-3-3L4 17z"/><path d="M12 21h9"/></svg>'
};

const ACTOS = {
  compraventa:{
    nombre:"Compraventa", desc:"Inmuebles", campos:()=>campoNum("valor","Valor de la operación (MXN)","1,500,000"),
    validar:()=>+$("valor").value>0 || (err("valor","Ingrese un valor mayor a cero."),false),
    calcular(){
      const v=+$("valor").value, h=honorariosPorValor(v);
      const l=[["Honorarios notariales",h],["IVA sobre honorarios",h*CONFIG.iva],
        ["Impuesto sobre adquisición de inmuebles (ISAI)",v*CONFIG.isai],
        ["Derechos de registro",Math.max(v*CONFIG.registro,CONFIG.registroMinimo)]];
      for(const k in CONFIG.gastosFijos) l.push([k,CONFIG.gastosFijos[k]]);
      return l;
    }},
  donacion:{
    nombre:"Donación", desc:"Inmuebles", campos:()=>campoNum("valor","Valor del inmueble (MXN)","1,000,000")+campoSel("parent","Relación entre donante y donatario",[["directa","Línea directa"],["conyuge","Cónyuge"],["otro","Otro parentesco / tercero"]]),
    validar:()=>+$("valor").value>0 || (err("valor","Ingrese un valor mayor a cero."),false),
    calcular(){
      const v=+$("valor").value,p=$("parent").value, h=honorariosPorValor(v)*0.9;
      const isai = p==="otro" ? v*CONFIG.isai : v*CONFIG.donacionLineaDirectaIsai;
      const l=[["Honorarios notariales",h],["IVA sobre honorarios",h*CONFIG.iva],
        [p==="otro"?"Impuesto sobre adquisición (ISAI)":"ISAI (parentesco con beneficio)",isai],
        ["Derechos de registro",Math.max(v*CONFIG.registro,CONFIG.registroMinimo)]];
      for(const k in CONFIG.gastosFijos) l.push([k,CONFIG.gastosFijos[k]]);
      return l;
    }},
  testamento:{
    nombre:"Testamento", desc:"Testamento público abierto", campos:()=>campoSel("ttipo","Tipo de otorgante",[["normal","Persona general"],["mayor","Adulto mayor (60+)"]])+campoNum("tcant","Número de testadores","1"),
    validar:()=>{const n=+$("tcant").value;return (n>=1&&Number.isInteger(n))||(err("tcant","Ingrese 1 o más."),false)},
    calcular(){
      const n=+$("tcant").value, d=$("ttipo").value==="mayor"?CONFIG.testamento.adultoMayorDescuento:1;
      const h=CONFIG.testamento.publicoAbierto*n*d;
      return [["Honorarios (testamento público abierto)"+(d<1?" con descuento":""),h],["IVA sobre honorarios",h*CONFIG.iva],["Aviso al Registro de Testamentos",CONFIG.testamento.registroAviso*n]];
    }},
  poder:{
    nombre:"Poderes", desc:"Generales y especiales", campos:()=>campoSel("ptipo","Tipo de poder",[["pleitos","Pleitos y cobranzas"],["administracion","Actos de administración"],["dominio","Actos de dominio"],["especial","Especial"]])+campoNum("pcant","Número de otorgantes","1"),
    validar:()=>{const n=+$("pcant").value;return (n>=1&&Number.isInteger(n))||(err("pcant","Ingrese 1 o más."),false)},
    calcular(){
      const n=+$("pcant").value, base=CONFIG.poderes[$("ptipo").value];
      const h=base+(n-1)*CONFIG.poderes.porOtorganteExtra;
      return [["Honorarios",h],["IVA sobre honorarios",h*CONFIG.iva],["Gestoría y copias",600]];
    }}
};

let acto=null,lineas=[],capA=0,capB=0;
function err(id,m){const e=$("e-"+id);if(e)e.textContent=m;return false}
function clr(){document.querySelectorAll(".err").forEach(e=>e.textContent="")}
function show(n){
  ["p1","p2","p3"].forEach((p,i)=>$(p).hidden=(i+1)!==n);
  [1,2,3].forEach(i=>{const t=$("t"+i);t.className="st"+(i===n?" on":i<n?" done":"");t.querySelector("i").textContent=i<n?"✓":i});
  $("l1").classList.toggle("on",n>1);$("l2").classList.toggle("on",n>2);
  document.querySelector(".wrap").scrollIntoView({behavior:"smooth",block:"start"});
}

$("actos").innerHTML=Object.entries(ACTOS).filter(([k])=>CONFIG.actosActivos.includes(k)).sort((a,b)=>CONFIG.actosActivos.indexOf(a[0])-CONFIG.actosActivos.indexOf(b[0])).map(([k,a])=>`<button class="acto" data-a="${k}"><div class="ico">${ICON[k]}</div><b>${a.nombre}</b><span>${a.desc}</span></button>`).join("");
$("actos").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;acto=b.dataset.a;$("t-acto").textContent=ACTOS[acto].nombre;$("campos").innerHTML=ACTOS[acto].campos();clr();show(2)};
$("campos").onclick=e=>{const b=e.target.closest(".ch");if(!b)return;const g=b.parentElement;g.querySelectorAll(".ch").forEach(x=>x.classList.toggle("sel",x===b));$(g.dataset.for).value=b.dataset.v};
$("back1").onclick=()=>show(1);
$("back2").onclick=()=>show(2);

$("fparams").onsubmit=e=>{
  e.preventDefault();clr();
  if(!ACTOS[acto].validar())return;
  lineas=ACTOS[acto].calcular();
  const total=lineas.reduce((s,l)=>s+l[1],0);
  $("tot").textContent=fmt(total);
  $("desglose").innerHTML="<table>"+lineas.map(l=>`<tr><td>${l[0]}</td><td>${fmt(l[1])}</td></tr>`).join("")+`<tr class="sum"><td>Total</td><td>${fmt(total)}</td></tr></table>`;
  $("desglose").classList.add("blur");$("desglose").setAttribute("aria-hidden","true");
  $("flead").hidden=false;$("share").hidden=true;
  capA=2+Math.floor(Math.random()*8);capB=2+Math.floor(Math.random()*8);
  $("caplbl").textContent=`Confirme que no es un robot: ¿cuánto es ${capA} + ${capB}?`;$("cap").value="";
  show(3);
};

function textoCotizacion(){
  const total=lineas.reduce((s,l)=>s+l[1],0);
  return `Cotización estimada · ${CONFIG.notaria.nombre}\nTrámite: ${ACTOS[acto].nombre}\n`+
    lineas.map(l=>`• ${l[0]}: ${fmt(l[1])}`).join("\n")+`\nTOTAL ESTIMADO: ${fmt(total)}\n\n`+
    `Estimación referencial, no constituye cotización formal. No incluye ISR/cedular del vendedor o donante.\n`+
    `Contacto: ${CONFIG.notaria.telefono} · ${CONFIG.notaria.correo}`;
}
const leadTxt=()=>`\nSolicitante: ${$("nom").value} · ${$("tel").value} · ${$("mail").value}`;

$("flead").onsubmit=e=>{
  e.preventDefault();clr();let ok=true;
  if($("nom").value.trim().length<3)ok=err("nom","Ingrese su nombre.");
  if($("tel").value.replace(/\D/g,"").length<10)ok=err("tel","Ingrese un teléfono válido.");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($("mail").value))ok=err("mail","Ingrese un correo válido.");
  if(+$("cap").value!==capA+capB)ok=err("cap","Confirme que no es un robot para continuar.");
  if(!$("priv").checked)ok=err("priv","Debe aceptar el aviso de privacidad para continuar.");
  if(!ok)return;
  $("desglose").classList.remove("blur");$("desglose").removeAttribute("aria-hidden");
  $("flead").hidden=true;$("share").hidden=false;
  if(window.Leads)Leads.save({origen:"cotizador",nombre:$("nom").value.trim(),telefono:$("tel").value.replace(/\D/g,""),correo:$("mail").value.trim(),tramite:ACTOS[acto].nombre,monto:Math.round(lineas.reduce((s,l)=>s+l[1],0)),mensaje:"Solicitó cotización en línea"});
  $("msg-ok").textContent="Gracias. Puede enviar esta cotización a la notaría o compartirla.";
};
$("wa").onclick=()=>open(`https://wa.me/${CONFIG.notaria.whatsapp}?text=${encodeURIComponent(textoCotizacion()+leadTxt())}`,"_blank","noopener");
$("em").onclick=()=>{location.href=`mailto:${CONFIG.notaria.correo}?subject=${encodeURIComponent("Cotización "+ACTOS[acto].nombre)}&body=${encodeURIComponent(textoCotizacion()+leadTxt())}`};
$("cp").onclick=async()=>{try{await navigator.clipboard.writeText(textoCotizacion());$("msg-ok").textContent="Copiado al portapapeles."}catch{$("msg-ok").textContent="No se pudo copiar automáticamente."}};
$("nuevo").onclick=()=>{$("flead").reset();clr();show(1)};

/* Datos de contacto, textos y marca */
const N=CONFIG.notaria, X=CONFIG.textos, tel=N.telefono.replace(/\D/g,""), tl="tel:+"+N.lada+tel;
document.title="Cotizador | "+N.nombre;
document.querySelector('meta[name="description"]').content=X.subtitulo;
$("hero-eyebrow").textContent=X.etiqueta;$("hero-h1").innerHTML=X.titulo;$("hero-p").textContent=X.subtitulo;
$("h-tel").href=tl;$("h-tel-t").textContent=N.telefono;
$("h-mail").href="mailto:"+N.correo;$("h-sitio").href=N.sitio;
$("avlink").href=$("f-aviso").href=N.avisoPrivacidad;$("avlink").target="_blank";
$("f-desc").textContent=N.descripcion;$("f-seal").textContent=N.marca.numero;
$("f-dir").textContent=N.direccion;$("f-hor").textContent=N.horario;
$("f-tel").textContent=N.telefono;$("f-tel").href=tl;
$("f-mail").textContent=N.correo;$("f-mail").href="mailto:"+N.correo;
$("f-copy").textContent=`© ${new Date().getFullYear()} ${N.nombre}. Todos los derechos reservados.`;
$("demo").hidden=!CONFIG.DEMO;
