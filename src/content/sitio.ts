// Única fuente de los textos del sitio. La página y el chat leen de aquí,
// así que el chat no puede afirmar algo que la página no diga.

export const CONTACTO = {
  correo: "rodolfog@rzstudio.dev",
  zona: "Baja California, México",
} as const;

export const HISTORIA = {
  titulo: "La IA y el humano funcionan mejor cuando logran la simbiosis.",
  resumen:
    "Revisamos tu sitio web gratis y construimos la app Android de tu negocio. Trabajamos con negocios de Baja California.",
  quienes: [
    "RZ Studio es un estudio de software de una persona que trabaja con varias IA. La persona decide y responde. Las IA leen, escriben, prueban y buscan errores.",
    "Existimos porque muchos negocios usan la IA como si fuera un buscador, o le temen como si fuera un reemplazo. Con las dos ideas se pierde lo mejor: que cada parte conozca a la otra.",
  ],
  cita: "Es decirle a la IA: conóceme. Decirle al humano: conoce la IA y permite que te conozca.",
} as const;

export const REPARTO = [
  {
    quien: "La persona",
    hace: [
      "Decide qué se construye y qué se descarta.",
      "Aprueba precios, textos y cada publicación.",
      "Prueba en su propio teléfono.",
      "Responde por el resultado.",
    ],
  },
  {
    quien: "La IA",
    hace: [
      "Lee el código completo antes de tocarlo.",
      "Escribe, corre las pruebas y corrige.",
      "Busca argumentos en contra de cada plan.",
      "Mide y muestra de dónde sale cada dato.",
    ],
  },
] as const;

export const COMPROMISOS = [
  {
    titulo: "Solo datos que podamos demostrar",
    texto: "Aquí no hay clientes inventados ni porcentajes sin origen. Si un proyecto está a medias, lo decimos.",
  },
  {
    titulo: "El precio, antes de empezar",
    texto: "Lo recibes por escrito. Cada cambio posterior se cotiza aparte y se hace solo si lo aceptas.",
  },
  {
    titulo: "La verdad sobre Google Play",
    texto: "Te explicamos los riesgos y te guiamos en el proceso. Google decide qué apps publica, así que no lo prometemos.",
  },
  {
    titulo: "Decir que no",
    texto: "Si tu idea no conviene, te explicamos por qué y te proponemos otra. También si eso nos cuesta la venta.",
  },
] as const;

export interface Proyecto {
  id: string;
  nombre: string;
  que: string;
  estado: string;
  falta: string;
  enlace?: { texto: string; url: string };
  /** Cambios guardados en el historial del código. */
  cambios?: { total: number; conIA: number };
}

// Conteos tomados de `git log` el 24 de diciembre de 2026. `conIA` suma los
// cambios cuyo autor o coautor registrado es Claude.
export const FECHA_CONTEOS = "24 de diciembre de 2026";

export const PROYECTOS: Proyecto[] = [
  {
    id: "leeconmigo",
    nombre: "LeeConmigo",
    que: "Extensión de Chrome que lee en voz alta el texto que seleccionas. Lo hace Leo, un fantasma que flota junto al cursor. El texto se procesa en tu computadora.",
    estado: "Versión 1.0.3 terminada",
    falta: "Publicarla en la Chrome Web Store.",
    cambios: { total: 36, conIA: 34 },
  },
  {
    id: "lola",
    nombre: "Lola la Bola",
    que: "Asistente para el teléfono con forma de esfera viva, sin menús. Está pensada para funcionar con un modelo de IA dentro del aparato y guardar su memoria cifrada.",
    estado: "En desarrollo",
    falta: "Terminar la app instalable. Si no hay modelo cargado, Lola lo dice y no simula respuestas.",
    cambios: { total: 232, conIA: 183 },
  },
  {
    id: "arquitectos",
    nombre: "Arquitectos",
    que: "Convierte una idea en una ficha técnica. Ocho agentes con papeles distintos la revisan por etapas, y uno de ellos trabaja solo para encontrarle fallas.",
    estado: "Funciona en uso interno",
    falta: "Una versión pública.",
    cambios: { total: 5, conIA: 0 },
  },
  {
    id: "auditoria",
    nombre: "Auditoría web",
    que: "Lee hasta 15 páginas públicas de un sitio, mide su velocidad tres veces y entrega un informe con evidencia de cada hallazgo. Es la revisión gratis que ofrecemos.",
    estado: "En uso, la operamos nosotros",
    falta: "Que cualquiera pueda pedirla desde este sitio y recibirla sin esperar.",
    cambios: { total: 2, conIA: 2 },
  },
  {
    id: "magipraxis",
    nombre: "MagiPraxis",
    que: "La primera versión de Arquitectos, con más funciones. Conversa contigo para desarrollar un proyecto paso a paso.",
    estado: "Abierta en línea, en pruebas",
    falta: "Reparar su análisis predictivo, que hoy no responde.",
    enlace: { texto: "Abrir MagiPraxis", url: "https://magipraxis-creacionx10.manus.space" },
  },
  {
    id: "lienzo",
    nombre: "Lienzo Vivo",
    que: "Dibuja tu silueta con letras mientras te mueves frente a la cámara. El video se procesa en el teléfono y no sale de él.",
    estado: "Demostración pública",
    falta: "Que funcione sin conexión.",
    enlace: { texto: "Probar en tu teléfono", url: "https://rodolfo710314-art.github.io/lienzo-vivo-demo/" },
  },
];

export const PASOS = [
  { titulo: "Revisión gratis", texto: "Nos das el enlace de tu sitio. Recibes un informe con lo que funciona y lo que falla." },
  { titulo: "App funcional por 30 días", texto: "Si conviene, construimos tu app Android y la instalas para probarla. Esos 30 días no se cobran." },
  { titulo: "Decides con la app en la mano", texto: "Si te sirve, pagas el primer año. Si no, termina ahí." },
] as const;

export const PRECIOS = [
  { plan: "App sin catálogo", primero: 7900, renovacion: 3900 },
  { plan: "App con catálogo que tú actualizas", primero: 10900, renovacion: 4900 },
] as const;

export const NOTAS_PRECIO = [
  "Precios en pesos mexicanos para apps Android sencillas, con IVA incluido.",
  "Si prefieres que carguemos tu catálogo, son 990 pesos al mes, hasta 20 cambios.",
  "Si tu app crece en usuarios o funciones, la renovación puede costar más.",
  "Cada cambio que pidas después de la entrega se cotiza aparte.",
] as const;

export const pesos = (n: number) => `$${n.toLocaleString("en-US")}`;

/** H: lo guardó la persona. A: lo guardó la IA. B: lo firmaron los dos. */
export const TRENZA_LOLA =
  "AAAHAAHAHAAAAHAAHAAHAAAAAHAAAHAAAHAHAAHAAAHAAHAHAAHAAHAHAHHAHAAAAAAAAAAAAAAAAAHAAAAAAAHAAHAHAHAHAAAAAAAAHAHAAAHAHAAHAHAHAHAAHAAHAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHHHHHHHHHHBBBBBBBBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAHA";
