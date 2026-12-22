/**
 * SavvyTech (tech.savvytrix.com): soporte técnico remoto con membresía mensual, rama de Savvytrix.
 *
 * Los planes, la tabla comparativa, las preguntas, los pasos y los textos de la portada se
 * administran en el panel Savvy Sites (cliente interno `savvytech`). Lo de aquí es el RESPALDO
 * (se ve igual si el panel no responde) y lo que aún no está en el panel: servicios, problemas,
 * beneficios, confianza y cobertura.
 *
 * REGLAS: por ahora TODO es remoto (acceso remoto, videollamada o llamada); no prometer visitas a
 * domicilio. No inventar certificaciones, cifras ni testimonios. La membresía se paga por
 * transferencia a cuenta bancaria. SavvyBox no existe todavía: no nombrarlo.
 */

export const TECH_HOST = 'tech.savvytrix.com';
export const TECH_URL = `https://${TECH_HOST}`;
export const TECH_TENANT = 'savvytech';
export const TECH_WA_MESSAGE = 'Hola, quiero información sobre SavvyTech, el soporte técnico de Savvytrix.';

export const TECH_SEO = {
  title: 'SavvyTech · Soporte técnico remoto con plan mensual | Savvytrix',
  description:
    'Computadores, impresoras, internet, Starlink, cámaras y redes: soporte técnico remoto por WhatsApp, videollamada o llamada, con planes mensuales desde $25.000.',
  image: `${TECH_URL}/og-savvytech.jpg`,
};

export interface TechHero {
  eyebrow: string;
  titleTop: string;
  titleMain: string;
  subtitle: string;
  ctaLabel: string;
}

export const TECH_HERO: TechHero = {
  eyebrow: 'SavvyTech, de Savvytrix Solutions',
  titleTop: 'El experto en tecnología de tu región.',
  titleMain: 'Tu tecnología siempre funcionando.',
  subtitle:
    'Computadores, impresoras, internet, Starlink, cámaras y redes. Te atendemos en remoto, por videollamada o por llamada, y con un plan tienes un experto todo el mes.',
  ctaLabel: 'Ver planes',
};

export interface TechPain {
  problem: string;
  solution: string;
}

export const TECH_PAINS: TechPain[] = [
  { problem: 'El computador está lento o se bloquea.', solution: 'Lo revisamos en remoto y lo dejamos ágil otra vez.' },
  { problem: 'Te salió un virus o aparecen ventanas raras.', solution: 'Quitamos el virus y dejamos tu equipo protegido.' },
  { problem: 'El internet se cae a cada rato.', solution: 'Revisamos tu router y tu WiFi, y te decimos si la falla es tuya o del proveedor.' },
  { problem: 'La impresora no imprime.', solution: 'La configuramos de nuevo y reinstalamos lo que haga falta.' },
  { problem: 'Las cámaras no se ven en el celular.', solution: 'Revisamos el grabador y la app hasta que las veas desde donde estés.' },
  { problem: 'No tienes a quién preguntarle rápido.', solution: 'Con un plan nos escribes por WhatsApp y te respondemos con prioridad.' },
];

/** Íconos dibujados como trazos de 24×24 (se pintan con el color de acento). */
export type TechIcon =
  | 'laptop' | 'printer' | 'satellite' | 'camera' | 'wifi' | 'shield'
  | 'router' | 'backup' | 'idea' | 'cart' | 'headset';

export interface TechService {
  icon: TechIcon;
  title: string;
  text: string;
}

export const TECH_SERVICES: TechService[] = [
  { icon: 'laptop', title: 'Mantenimiento de computadores', text: 'Lentitud, errores de Windows, programas que no abren o que se cierran solos.' },
  { icon: 'printer', title: 'Impresoras', text: 'Controladores, impresión en red y errores que no dejan imprimir.' },
  { icon: 'satellite', title: 'Starlink e internet satelital', text: 'Te asesoramos en la compra y te guiamos en la instalación y la configuración del router y la app.' },
  { icon: 'camera', title: 'Cámaras de seguridad (CCTV e IP)', text: 'Grabadores (NVR/DVR), cámaras IP, grabación y acceso desde el celular.' },
  { icon: 'wifi', title: 'Redes y WiFi', text: 'Para hogares y negocios: cobertura, repetidores, redes en malla y claves seguras.' },
  { icon: 'shield', title: 'Virus, formateo y optimización', text: 'Limpieza de virus, reinstalación de Windows cuidando tus archivos y puesta a punto.' },
  { icon: 'router', title: 'Instalación y configuración de equipos', text: 'Routers, grabadores, Smart TV y Roku listos para usar, paso a paso contigo.' },
  { icon: 'backup', title: 'Respaldo de información y antivirus', text: 'Copias de seguridad y un antivirus bien configurado para no perder lo importante.' },
  { icon: 'idea', title: 'Asesoría tecnológica', text: 'Qué computador, cámaras o equipos comprar según lo que necesitas y tu presupuesto.' },
  { icon: 'cart', title: 'Equipos y accesorios', text: 'Te cotizamos computadores, cámaras, routers y accesorios que de verdad te sirven.' },
  { icon: 'headset', title: 'Soporte técnico remoto', text: 'Por acceso remoto, videollamada o llamada, sin que salgas de tu casa o tu negocio.' },
];

/** Plan de membresía. `slug` une la tarjeta con su columna en la tabla comparativa. */
export interface TechPlan {
  slug: string;
  name: string;
  /** Para quién es: "Hogar", "Negocio"… */
  audience: string;
  /** Vacío = sin precio fijo (se cotiza). */
  price: string;
  priceNote: string;
  badge: string;
  featured: boolean;
  highlights: string[];
}

export const TECH_PLANS: TechPlan[] = [
  {
    slug: 'esencial',
    name: 'Esencial',
    audience: 'Para el hogar',
    price: '$25.000',
    priceNote: 'al mes',
    badge: '',
    featured: false,
    highlights: [
      'Soporte remoto por WhatsApp y llamada',
      '1 mantenimiento remoto al mes',
      'Revisión de antivirus y respaldo de 1 equipo',
      '10 % de descuento en instalaciones y configuraciones',
    ],
  },
  {
    slug: 'profesional',
    name: 'Profesional',
    audience: 'Para tu negocio',
    price: '$59.000',
    priceNote: 'al mes',
    badge: 'Más popular',
    featured: true,
    highlights: [
      'Respuesta prioritaria',
      'Mantenimiento remoto de hasta 3 equipos al mes',
      'Revisión mensual de tus cámaras',
      '15 % de descuento en instalaciones y configuraciones',
    ],
  },
  {
    slug: 'total',
    name: 'Total',
    audience: 'Para empresa pequeña o finca',
    price: '$119.000',
    priceNote: 'al mes',
    badge: '',
    featured: false,
    highlights: [
      'Respuesta prioritaria',
      'Mantenimiento remoto de hasta 8 equipos al mes',
      'Revisión semanal de tus cámaras',
      '20 % de descuento en instalaciones y configuraciones',
    ],
  },
  {
    slug: 'empresarial',
    name: 'Empresarial',
    audience: 'Para empresas grandes y varias sedes',
    price: '',
    priceNote: 'Según tus sedes y equipos',
    badge: '',
    featured: false,
    highlights: [
      'Soporte dedicado con técnico asignado',
      'Varias sedes y todos tus equipos',
      'Tiempo de respuesta garantizado por contrato',
      'Informe mensual del estado de tus equipos',
    ],
  },
];

export interface TechCompareRow {
  label: string;
  /** slug del plan → valor; vacío = no incluye. */
  values: Record<string, string>;
}

export const TECH_COMPARE_TITLE = 'Compara los planes';

export const TECH_COMPARE: TechCompareRow[] = [
  { label: 'Soporte', values: { esencial: 'Remoto', profesional: 'Prioritario', total: 'Prioritario', empresarial: 'Técnico asignado' } },
  { label: 'Tiempo de respuesta', values: { esencial: 'Hasta 24 h', profesional: 'Hasta 8 h', total: 'Hasta 4 h', empresarial: 'Pactado por contrato' } },
  { label: 'Mantenimientos remotos al mes', values: { esencial: '1 equipo', profesional: 'Hasta 3 equipos', total: 'Hasta 8 equipos', empresarial: 'A medida' } },
  { label: 'Revisión de cámaras', values: { esencial: '', profesional: 'Mensual', total: 'Semanal', empresarial: 'Continua' } },
  { label: 'Antivirus y respaldo (revisión)', values: { esencial: '1 equipo', profesional: 'Hasta 3 equipos', total: 'Hasta 8 equipos', empresarial: 'A medida' } },
  { label: 'Descuento en instalaciones y configuraciones', values: { esencial: '10 %', profesional: '15 %', total: '20 %', empresarial: 'A convenir' } },
  { label: 'Sedes y equipos cubiertos', values: { esencial: 'Hogar, hasta 3 equipos', profesional: '1 sede, hasta 5 equipos', total: 'Hasta 2 sedes y 15 equipos', empresarial: 'Varias sedes' } },
];

export const TECH_PRICING_TEXTS = {
  eyebrow: 'Planes de membresía',
  title: 'No esperes a que se dañe. Ten un experto todo el mes.',
  intro: 'Pagas una mensualidad fija y tienes a quién escribirle cuando algo falle, más mantenimiento para que no falle.',
  note: 'La membresía se paga mes a mes por transferencia a nuestra cuenta bancaria.',
};

export const TECH_BENEFITS = [
  { title: 'Tranquilidad', text: 'Sabes a quién escribirle cuando algo falla, sin buscar técnico a última hora.' },
  { title: 'Respuesta prioritaria', text: 'Los clientes con plan pasan primero en la fila.' },
  { title: 'Mantenimiento preventivo', text: 'Revisamos tus equipos antes de que fallen, no solo cuando ya se dañaron.' },
  { title: 'Ahorro con descuentos', text: 'Pagas menos en instalaciones y configuraciones que no cubre tu plan.' },
];

export interface TechStep {
  title: string;
  text: string;
}

/** Es una secuencia real: por eso va numerada. */
export const TECH_STEPS: TechStep[] = [
  { title: 'Nos escribes', text: 'Por WhatsApp, por llamada o con el formulario. Nos cuentas qué pasa.' },
  { title: 'Diagnosticamos', text: 'Revisamos en remoto o por videollamada y te decimos qué tiene y cuánto cuesta.' },
  { title: 'Lo resolvemos', text: 'Entramos a tu equipo con tu permiso o te guiamos paso a paso hasta dejarlo funcionando.' },
  { title: 'Te acompañamos', text: 'Con tu plan seguimos pendientes: mantenimientos, revisiones y soporte todo el mes.' },
];

export const TECH_TRUST = [
  { title: 'Servicio profesional', text: 'Te explicamos qué hacemos y por qué, en palabras claras y sin tecnicismos.' },
  { title: 'Garantía del servicio', text: 'Si la falla que resolvimos vuelve por la misma causa, la revisamos de nuevo sin costo.' },
  { title: 'Respuesta rápida', text: 'Te atendemos por WhatsApp, el canal que ya usas todos los días.' },
  { title: 'Respaldo de Savvytrix', text: 'Somos la misma empresa que hace software para comercios y empresas de internet.' },
];

/** Regiones donde trabajamos (atención remota). */
export const TECH_COVERAGE = ['Cartagena', 'Montería', 'Medellín', 'Bogotá', 'Cali', 'Barranquilla', 'Eje Cafetero', 'Urabá'];

export const TECH_FAMILY = [
  { name: 'Savvy Sites', text: 'Páginas web y tiendas en línea', url: 'https://savvytrix.com/' },
  { name: 'SavvyPOS', text: 'Punto de venta e inventario', url: 'https://savvypos.com/' },
  { name: 'Savvy Wisp', text: 'Software para empresas de internet', url: 'https://wisp.savvytrix.com/' },
];

export const TECH_FAQS: { q: string; a: string }[] = [
  { q: '¿Cómo pago la membresía?', a: 'Mes a mes, por transferencia a nuestra cuenta bancaria. Cuando te suscribes te escribimos por WhatsApp para activar tu plan y enviarte los datos de pago.' },
  { q: '¿Atienden a domicilio?', a: 'Por ahora no. Todo el soporte es remoto: entramos a tu equipo con tu permiso, por videollamada o por llamada. Así te atendemos rápido estés donde estés.' },
  { q: '¿Tiene garantía?', a: 'Sí. Si la falla que resolvimos vuelve por la misma causa, la revisamos de nuevo sin costo.' },
  { q: '¿Puedo cambiar de plan?', a: 'Sí, cuando quieras. Nos escribes y el cambio aplica desde el mes siguiente.' },
  { q: '¿Y si necesito algo que mi plan no cubre?', a: 'Te lo cotizamos antes de hacerlo, con el descuento de tu plan. Nunca cobramos algo que no hayas aprobado.' },
];

/** Opciones del formulario de contacto de SavvyTech. */
export const TECH_NEEDS = [
  'Soporte técnico ahora',
  'Quiero un plan de membresía',
  'Computador o impresora',
  'Internet, WiFi o Starlink',
  'Cámaras de seguridad',
  'Asesoría para comprar equipos',
  'Plan Empresarial (varias sedes)',
  'Otro',
];

/**
 * Fotos reales (Unsplash, licencia libre: uso comercial sin atribución obligatoria). Se sirven
 * desde el CDN de Unsplash, que recorta y entrega el formato más liviano (AVIF/WebP).
 */
export const TECH_PHOTOS = {
  hero: 'photo-1713947505684-25b9bf8d544f',
  closing: 'photo-1510519138101-570d1dca3d66',
  pc: 'photo-1705494833979-9377fbdee229',
  printer: 'photo-1650094980833-7373de26feb6',
  starlink: 'photo-1756573346001-6c3ab30e837b',
  camera: 'photo-1585206031650-9e9a7c87dcfe',
  cables: 'photo-1698668975271-2ba9a323be6b',
  tv: 'photo-1567690187548-f07b1d7bf5a9',
  chip: 'photo-1591799264318-7e6ef8ddb7ea',
  call: 'photo-1758611974917-f7f7a58b74b0',
  hands: 'photo-1721332154191-ba5f1534266e',
} as const;

export type TechPhoto = keyof typeof TECH_PHOTOS;

/** URL del CDN de Unsplash recortada al ancho pedido (y alto, si se da). */
export function techImg(photo: TechPhoto, w: number, h?: number): string {
  return `https://images.unsplash.com/${TECH_PHOTOS[photo]}?auto=format&fit=crop&q=72&w=${w}${h ? `&h=${h}` : ''}`;
}

/** srcset de 1x y 2x para una foto mostrada a `w`×`h`. */
export function techSrcset(photo: TechPhoto, w: number, h?: number): string {
  return `${techImg(photo, w, h)} 1x, ${techImg(photo, w * 2, h ? h * 2 : undefined)} 2x`;
}

/** Servicio con foto en el mosaico (el resto va en lista). `icon` une con TECH_SERVICES. */
export const TECH_SERVICE_PHOTOS: Partial<Record<TechIcon, TechPhoto>> = {
  laptop: 'pc',
  satellite: 'starlink',
  camera: 'camera',
  printer: 'printer',
  wifi: 'cables',
  router: 'tv',
  shield: 'chip',
};
