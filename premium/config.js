/* =====================================================================
   CONFIGURACIÓN DEL CLIENTE — ÚNICO ARCHIVO QUE SE EDITA POR NOTARÍA
   Ver README.md. Las TARIFAS de abajo son EJEMPLOS: reemplazar por las
   reales del cliente (arancel notarial del estado, ISAI municipal,
   derechos del Registro Público) y poner DEMO: false al validarlas.
   ===================================================================== */
window.CONFIG = {
  DEMO: true,   // true = muestra aviso "tarifas de ejemplo"

  /* ---------- Datos de la notaría ---------- */
  notaria: {
    nombre: "Notaría 63 de Yucatán",
    marca: { numero: "63", linea1: "NOTARÍA 63", linea2: "M.D. MARIO GUZMÁN VEGA", linea3: "NOTARIO DE YUCATÁN" },
    logoImagen: "assets/logo-blanco.png",                    // ruta opcional, ej. "assets/logo-blanco.png" (reemplaza el número "83")
    logoConTexto: true,                // true = mostrar el texto de la marca junto al logo
    descripcion: "Notaría Pública 63 de Yucatán. M.D. Mario Guzmán Vega, Notario. Asesoría y servicios notariales con certeza jurídica.",
    whatsapp: "529990000000",          // país + número, sin +  (POR COMPLETAR)
    correo: "contacto@ejemplo.com",
    telefono: "(999) 000-0000",
    celular: "",
    lada: "52",
    direccion: "Mérida, Yucatán",
    horario: "Lunes a viernes, 9:00 — 17:30 hrs",
    sitio: "sitio.html",               // destino de "Regresar al sitio"
    avisoPrivacidad: "#"
  },

  /* ---------- Colores (cualquier hex) ---------- */
  tema: {
    primario:  "#162843",   // encabezado, botones, total
    primario2: "#0b1a2e",   // fondo de portada
    primario3: "#09162a",   // pie de página
    acento:    "#3d8fd6",   // líneas, etiquetas, selección
    claro:     "#a8d4f0",   // texto claro sobre fondo oscuro
    fondo:     "#f5f7fa",
    destello:  "#1d3a63",   // brillo de degradados
    tinte:     "#e5f1fb"    // fondo claro de íconos y selección
  },

  /* ---------- Textos del cotizador ---------- */
  textos: {
    etiqueta: "Cotizador en línea",
    titulo: "Conozca el costo estimado de su <b>trámite notarial</b>",
    subtitulo: "Calcule en segundos los gastos aproximados de compraventa, donación, testamento y poderes."
  },

  /* ---------- Trámites visibles (quitar o reordenar) ---------- */
  actosActivos: ["compraventa", "donacion", "testamento", "poder"],

  /* ---------- Módulos PREMIUM ---------- */
  premium: {
    asistente: { nombre: "Asistente virtual", bienvenida: "" },   // simulado; bienvenida vacía = texto por defecto
    panel: { pin: "1234" }                                        // DEMO: cambiar. En producción: inicio de sesión real
  },

  /* ---------- Sitio (sitio.html y blog.html) ----------
     Todo el contenido de abajo es DE EJEMPLO: reemplazar por el real
     del cliente. Con DEMO:true las secciones de ejemplo muestran la
     etiqueta "Ejemplo"; las que estén vacías ([] o null) se ocultan. */
  sitio: {
    diapositivas: [
      { titulo: "Conozca el costo estimado de su trámite notarial",
        texto: "Calcule en segundos los gastos aproximados de compraventa, donación, testamento, poderes y más.",
        boton: "VER COTIZADOR", enlace: "index.html" },
      { titulo: "¿Desea comprar una propiedad en México?",
        texto: "Le acompañamos con certeza jurídica, de la revisión de documentos a la escritura.",
        boton: "MÁS INFORMACIÓN", enlace: "#contacto" }
    ],

    nosotros: {
      etiqueta: "Somos su mejor opción",
      titulo: "Notaría Pública 63",
      texto: "Ofrecemos servicios jurídicos al público en general con profesionalismo y certeza. (Texto por completar con la trayectoria real de la notaría.)",
      valores: [
        { icono: "scale",  t: "Honestidad, justicia, equidad y lealtad" },
        { icono: "spark",  t: "Innovación tecnológica" },
        { icono: "chart",  t: "Asesoría clara y oportuna" },
        { icono: "person", t: "Atención personalizada" }
      ]
    },

    categorias: [
      { icono: "building", t: "Inmobiliarios", items: ["Compraventa de inmuebles", "Donación", "Fideicomiso inmobiliario", "Arrendamientos y convenios"] },
      { icono: "briefcase", t: "Corporativos", items: ["Constitución de empresas", "Actas de asamblea", "Poderes de persona moral"] },
      { icono: "doc", t: "Sucesorios", items: ["Testamento", "Adjudicación por herencia", "Testamento universal"] },
      { icono: "stamp", t: "Otros servicios", items: ["Poderes", "Copias certificadas", "Fe de hechos", "Ratificación de firmas"] }
    ],
    masSolicitados: [
      { t: "Escrituración y compraventa de inmuebles", d: "Acompañamiento en la revisión de documentos, pago de impuestos y firma de la escritura.", enlace: "index.html" },
      { t: "Otorgamiento de poderes", d: "Poderes generales y especiales para que alguien actúe en su nombre.", enlace: "index.html" },
      { t: "Testamento", d: "Planee la distribución de sus bienes con seguridad jurídica.", enlace: "index.html" },
      { t: "Donación de inmuebles", d: "Transmita un inmueble en vida a familiares o terceros.", enlace: "index.html" }
    ],

    cifras: [                           // [] para ocultar
      { n: "20+", t: "años de experiencia (ejemplo)" },
      { n: "1,000+", t: "servicios notariales (ejemplo)" },
      { n: "5.0", t: "calificación de clientes (ejemplo)" }
    ],
    testimonios: [                      // [] para ocultar. Usar reseñas reales con permiso.
      { nombre: "Cliente de ejemplo", fecha: "2026", estrellas: 5, texto: "Atención personalizada y respuesta rápida por WhatsApp. (Testimonio de ejemplo.)" },
      { nombre: "Cliente de ejemplo", fecha: "2026", estrellas: 5, texto: "Explicaron todo el proceso con claridad y sin sorpresas. (Testimonio de ejemplo.)" }
    ],

    blog: [                             // contenido de ejemplo: debe revisarlo el notario
      { id: "anticipo", categoria: "Comprar una casa", titulo: "¿Qué debo revisar antes de dar un anticipo para comprar una propiedad?",
        extracto: "Antes de entregar dinero, acuda con su notario para verificar el predio.",
        cuerpo: "Antes de entregar cualquier anticipo conviene consultar con su notario. Se recomienda revisar quién es el propietario, que el inmueble esté libre de gravámenes y que los documentos de propiedad estén en orden. Contenido de ejemplo: sustituir por el texto revisado por la notaría." },
      { id: "poder", categoria: "Poderes", titulo: "¿Qué tipo de poder necesito para que alguien haga un trámite por mí?",
        extracto: "El tipo de poder depende de lo que la otra persona deba hacer en su nombre.",
        cuerpo: "Existen poderes generales y especiales, y su alcance depende de las facultades que usted otorgue. Contenido de ejemplo: sustituir por el texto revisado por la notaría." },
      { id: "donar", categoria: "Donación", titulo: "¿Puedo donar una casa a mis hijos o familiares?",
        extracto: "La donación transmite un inmueble en vida y debe formalizarse ante notario.",
        cuerpo: "Sí, una propiedad puede donarse a familiares o a terceros mediante escritura pública. Contenido de ejemplo: sustituir por el texto revisado por la notaría." },
      { id: "fe", categoria: "Fe de hechos", titulo: "¿Qué es una fe de hechos y cuándo puedo necesitarla?",
        extracto: "El notario deja constancia de hechos que percibe directamente.",
        cuerpo: "Es una actuación en la que el notario hace constar hechos o circunstancias para que existan como prueba. Contenido de ejemplo: sustituir por el texto revisado por la notaría." }
    ],

    mapa: { consulta: "Mérida, Yucatán" },   // dirección completa para el mapa
    redes: { facebook: "", instagram: "", linkedin: "" },
    mensajeChat: "¿Quieres saber el costo del servicio notarial que requieres?<br>¡Cotiza con nosotros sin compromiso!"
  },

  /* ---------- TARIFAS (EJEMPLOS) ---------- */
  iva: 0.16,
  tramosHonorarios: [               // % marginal por tramo de valor
    { hasta: 500000,   pct: 0.0120 },
    { hasta: 1000000,  pct: 0.0090 },
    { hasta: 3000000,  pct: 0.0060 },
    { hasta: Infinity, pct: 0.0040 }
  ],
  honorariosMinimos: 6000,
  isai: 0.02,
  registro: 0.004,
  registroMinimo: 1500,
  gastosFijos: { "Certificados y constancias": 1800, "Gestoría y trámites": 2500, "Avalúo catastral / referencial": 2200 },
  donacionLineaDirectaIsai: 0,
  testamento: { publicoAbierto: 3500, adultoMayorDescuento: 0.5, registroAviso: 900 },
  poderes: { pleitos: 2800, administracion: 3600, dominio: 5200, especial: 2400, porOtorganteExtra: 500 }
};
