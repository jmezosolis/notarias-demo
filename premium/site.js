(function(){
const $=id=>document.getElementById(id), C=CONFIG, N=C.notaria, S=C.sitio, DEMO=C.DEMO;
const tag=()=>DEMO?'<span class="tag-ej">Ejemplo</span>':"";
const tl="tel:+"+N.lada+N.telefono.replace(/\D/g,"");
const home=!!$("hero");
const base=home?"":"sitio.html";   // enlaces a secciones desde blog.html

const ICONS={
  scale:'<path d="M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  chart:'<path d="M3 3v18h18M7 15l4-4 3 3 5-6"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  building:'<path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M2 21h20M8 8h2M8 12h2M8 16h2"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
  doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/>',
  stamp:'<path d="M8 21h8M5 17h14v-2a4 4 0 0 0-4-4h-1V8a2 2 0 1 0-4 0v3H9a4 4 0 0 0-4 4z"/>'
};
const ico=k=>`<div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]||ICONS.doc}</svg></div>`;
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);

/* Encabezado */
$("hdr").innerHTML=`<a class="logo brand" href="sitio.html" id="brand-top"></a>
<nav id="nav"><a href="${base}#nosotros">NOSOTROS</a><a href="${base}#servicios">SERVICIOS</a><a href="#" data-asistente>ASISTENTE IA</a><a href="blog.html">BLOG</a><a href="${base}#contacto">CONTACTO</a><a class="cta-n" href="index.html">COTIZADOR</a></nav>
<button class="burger" id="burger" aria-label="Menú">☰</button>`;
$("brand-top").innerHTML=brandHTML(false);$("brand-top").setAttribute("aria-label",N.nombre);
$("burger").onclick=()=>$("nav").classList.toggle("open");
$("nav").onclick=e=>{if(e.target.tagName==="A")$("nav").classList.remove("open")};

/* Pie */
$("pie").innerHTML=`<span>© ${new Date().getFullYear()} ${N.nombre}. Todos los derechos reservados.</span><span><a href="index.html">Cotizador en línea</a> · <a href="blog.html">Blog</a> · <a href="panel.html">Panel</a> · <a href="${N.avisoPrivacidad}">Aviso de privacidad</a></span>`;

/* Chat y botón subir */
$("chat-root").innerHTML=`<aside class="chat" id="chat"><div class="hd"><span>${N.nombre}</span><button id="chat-x" aria-label="Cerrar">✕</button></div><div class="m">${S.mensajeChat}</div><a class="o" id="wa" target="_blank" rel="noopener">Abrir chat</a></aside>
<a class="wa-fab" id="fab" target="_blank" rel="noopener" aria-label="WhatsApp" hidden><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.8 2.1 1.2 1.1 2.2 1.400 2.500 1.500.3.1.5.1.6-.1l.9-1.100c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.100.200.100.800-.1 1.400z"/></svg></a>`;
const wl="https://wa.me/"+N.whatsapp+"?text="+encodeURIComponent("Hola, quisiera información sobre un trámite notarial.");
$("wa").href=wl;$("fab").href=wl;
$("chat-x").onclick=()=>{$("chat").remove();$("fab").hidden=false};
const up=$("up");up.onclick=()=>scrollTo({top:0,behavior:"smooth"});
addEventListener("scroll",()=>{up.style.display=scrollY>500?"block":"none"});

document.title=(home?N.nombre:"Blog | "+N.nombre);
document.querySelector('meta[name="description"]').content=C.textos.subtitulo;

/* Tarjetas de blog (compartido) */
const postHTML=p=>`<article class="post" id="post-${p.id}"><div class="img">${p.imagen?`<img src="${p.imagen}" alt="" style="width:100%;height:100%;object-fit:cover">`:"BLOG"}</div><div class="in"><span class="cat-t">${p.categoria}</span><h3>${p.titulo}</h3><p>${p.extracto}</p><div class="body"><p>${p.cuerpo}</p></div><button data-p="${p.id}">Leer más</button></div></article>`;
function wirePosts(root){root.onclick=e=>{const b=e.target.closest("button[data-p]");if(!b)return;const a=b.closest(".post");a.classList.toggle("open");b.textContent=a.classList.contains("open")?"Cerrar":"Leer más"}}

/* Blog completo */
if($("blog-full")){
  $("blog-full").innerHTML=`<div class="eyebrow">Blog</div><h2 style="color:#141414">Artículos y noticias${DEMO?tag():""}</h2><div class="bgrid" id="bg">${S.blog.map(postHTML).join("")}</div>`;
  wirePosts($("bg"));
}
if(!home)return;

/* Portada */
$("hero").insertAdjacentHTML("afterbegin",S.diapositivas.map((d,i)=>`<div class="slide${i?"":" on"}"><h1>${d.titulo}</h1><p>${d.texto}</p><a class="cta" href="${d.enlace}">${d.boton}</a></div>`).join(""));
$("dots").innerHTML=S.diapositivas.map((_,i)=>`<button class="${i?"":"on"}" aria-label="Diapositiva ${i+1}"></button>`).join("");
const SL=[...document.querySelectorAll(".slide")],D=[...document.querySelectorAll(".dots button")];let si=0,t;
const go=n=>{si=n;SL.forEach((s,k)=>s.classList.toggle("on",k===n));D.forEach((d,k)=>d.classList.toggle("on",k===n))};
const auto=()=>{clearInterval(t);if(SL.length>1)t=setInterval(()=>go((si+1)%SL.length),7000)};
D.forEach((d,k)=>d.onclick=()=>{go(k);auto()});auto();

/* Nosotros */
const nos=S.nosotros;
$("nosotros").innerHTML=`<div class="eyebrow">${nos.etiqueta}</div><h2>${nos.titulo}</h2><p class="lead">${nos.texto}</p><div class="vals">${nos.valores.map(v=>`<div class="val">${ico(v.icono)}<b>${v.t}</b></div>`).join("")}</div>`;

/* Servicios */
$("servicios").innerHTML=`<div class="eyebrow">Mercado legal</div><h2>Nuestros servicios</h2><p class="lead">La mayor experiencia con nuestros servicios jurídicos.</p>
<div class="cats">${S.categorias.map((c,i)=>`<div class="cat" data-i="${i}">${ico(c.icono)}<h3>${c.t}</h3><ul>${c.items.map(x=>`<li>${x}</li>`).join("")}</ul><button>Ver más</button></div>`).join("")}</div>
<h3 class="subt">Servicios más solicitados</h3><p class="subp">Conozca los servicios que nuestros clientes solicitan con mayor frecuencia.</p>
<div class="pop-grid">${S.masSolicitados.map(m=>`<div class="pop-card"><h3>${m.t}</h3><p>${m.d}</p><a href="${m.enlace}">Cotizar</a></div>`).join("")}</div>`;
$("servicios").onclick=e=>{const b=e.target.closest(".cat button");if(!b)return;const c=b.closest(".cat");c.classList.toggle("open");b.textContent=c.classList.contains("open")?"Ver menos":"Ver más"};

/* Cifras */
if(S.cifras&&S.cifras.length){$("cifras").hidden=false;$("cifras").innerHTML=`<div class="stats">${S.cifras.map(c=>`<div><b>${c.n}</b><span>${c.t}</span></div>`).join("")}</div>`}

/* Testimonios */
if(S.testimonios&&S.testimonios.length){
  $("testimonios").hidden=false;
  $("testimonios").innerHTML=`<div class="eyebrow" style="color:#777">Testimonios</div><h2>Nuestros clientes dicen${DEMO?tag():""}</h2><div class="tgrid" style="margin-top:26px">${S.testimonios.map(x=>`<div class="tcard"><b>${x.nombre}</b><small>${x.fecha}</small><div class="stars">${stars(x.estrellas)}</div><p>${x.texto}</p></div>`).join("")}</div>`;
}

/* Blog (vista previa) */
if(S.blog&&S.blog.length){
  $("blog").hidden=false;
  $("blog").innerHTML=`<div class="eyebrow" style="color:#777">Blog</div><h2>Últimas noticias${DEMO?tag():""}</h2><div class="bgrid" id="bg">${S.blog.slice(0,3).map(postHTML).join("")}</div><div class="more"><a class="cta" style="background:#141414;color:#fff" href="blog.html">VER PUBLICACIONES</a></div>`;
  wirePosts($("bg"));
}

/* Contacto */
const q=encodeURIComponent(S.mapa.consulta);
const soc=Object.entries(S.redes).filter(([,u])=>u).map(([k,u])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${k}">${k[0].toUpperCase()+k[1]}</a>`).join("");
$("contacto").innerHTML=`<div class="eyebrow">¿Necesita ayuda?</div><h2>Permítanos asesorarle</h2>
<div class="cgrid">
 <form class="box" id="fc" novalidate>
  <label for="cn">Nombre</label><input id="cn" autocomplete="name"><div class="err" id="e-cn"></div>
  <label for="cm">Correo</label><input id="cm" type="email" autocomplete="email"><div class="err" id="e-cm"></div>
  <label for="ct">Teléfono</label><input id="ct" type="tel" autocomplete="tel"><div class="err" id="e-ct"></div>
  <label for="cq">¿En qué podemos ayudarle?</label><textarea id="cq" maxlength="600"></textarea><div class="cnt" id="cnt">0 de 600 caracteres</div><div class="err" id="e-cq"></div>
  <label for="cr" id="crl">Seguridad</label><input id="cr" type="number" inputmode="numeric"><div class="err" id="e-cr"></div>
  <div class="chk"><input type="checkbox" id="cv"><label for="cv" style="margin:0;font-weight:400">He leído y acepto el <a href="${N.avisoPrivacidad}" target="_blank" style="text-decoration:underline">Aviso de Privacidad</a>.</label></div><div class="err" id="e-cv"></div>
  <button class="cta" type="submit">CONTACTAR AHORA</button>
  <p class="cnt" id="cok"></p>
 </form>
 <div>
  <div class="dato"><h3>Ubicación</h3><p>${N.direccion}</p></div>
  <div class="dato"><h3>Teléfono</h3><p><a href="${tl}">${N.telefono}</a>${N.celular?` · Cel. <a href="https://wa.me/${N.whatsapp}">${N.celular}</a>`:""}</p></div>
  <div class="dato"><h3>Correo</h3><p><a href="mailto:${N.correo}">${N.correo}</a></p></div>
  <div class="dato"><h3>Horarios</h3><p>${N.horario}</p></div>
  ${soc?`<div class="soc">${soc}</div>`:""}
  <iframe class="map" title="Mapa" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe>
 </div>
</div>`;
let a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8);
$("crl").textContent=`Seguridad: ¿cuánto es ${a} + ${b}?`;
$("cq").oninput=()=>$("cnt").textContent=`${$("cq").value.length} de 600 caracteres`;
$("fc").onsubmit=e=>{
  e.preventDefault();["cn","cm","ct","cq","cr","cv"].forEach(k=>$("e-"+k).textContent="");let ok=true;const er=(k,m)=>{$("e-"+k).textContent=m;ok=false};
  if($("cn").value.trim().length<3)er("cn","Ingrese su nombre.");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($("cm").value))er("cm","Ingrese un correo válido.");
  if($("ct").value.replace(/\D/g,"").length<10)er("ct","Ingrese un teléfono válido.");
  if($("cq").value.trim().length<5)er("cq","Cuéntenos brevemente en qué podemos ayudarle.");
  if(+$("cr").value!==a+b)er("cr","Confirme que no es un robot para continuar.");
  if(!$("cv").checked)er("cv","Debe aceptar el aviso de privacidad para continuar.");
  if(!ok)return;
  if(window.Leads)Leads.save({origen:"formulario de contacto",nombre:$("cn").value.trim(),telefono:$("ct").value.replace(/\D/g,""),correo:$("cm").value.trim(),tramite:"",monto:0,mensaje:$("cq").value.trim()});
  const msg=`Solicitud de contacto\nNombre: ${$("cn").value}\nCorreo: ${$("cm").value}\nTeléfono: ${$("ct").value}\n\n${$("cq").value}`;
  open("https://wa.me/"+N.whatsapp+"?text="+encodeURIComponent(msg),"_blank","noopener");
  $("cok").innerHTML=`Se abrió WhatsApp con su mensaje. ¿Prefiere correo? <a href="mailto:${N.correo}?subject=${encodeURIComponent("Contacto desde el sitio")}&body=${encodeURIComponent(msg)}" style="text-decoration:underline">Enviar por correo</a>.`;
};
})();
