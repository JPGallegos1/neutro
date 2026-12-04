type PageMeta = {
  path: string;
  canonical: string;
  title: string;
  description: string;
  heading: string;
};

const origin = "https://neutro.solutions";

function page(
  path: string,
  title: string,
  description: string,
  heading: string,
): PageMeta {
  const canonical = path === "/" ? `${origin}/` : `${origin}${path}`;
  return { path, canonical, title, description, heading };
}

export const pageMeta = {
  home: page(
    "/",
    "Neutro Solutions: IA que trabaja para tu negocio",
    "Consultoría y desarrollo de IA para dueños de negocio, desde Rosario. Construimos lo que trabaja por vos y lo mantenemos. Primera sesión gratis de 30 min.",
    "Empezá a crear el sistema que te diferencia",
  ),
  nosotros: page(
    "/nosotros",
    "Nosotros | Neutro Solutions",
    "Somos Neutro Solutions: diseñamos webs, tiendas y sistemas para tu negocio. Definimos con vos qué necesitás antes de construir y medimos para decidir mejor.",
    "Quiénes somos y cómo trabajamos",
  ),
  contacto: page(
    "/contacto",
    "Contacto | Neutro Solutions",
    "Escribinos para tu sitio web, sistema a medida o automatización con IA. Somos un estudio de Rosario y trabajamos con empresas de toda Argentina.",
    "Contacto | Neutro Solutions",
  ),
  trabajo: page(
    "/trabajo",
    "Casos de clientes: webs y sistemas en Rosario | Neutro Solutions",
    "Casos reales de Neutro Solutions: webs, tiendas online, catálogos y plataformas a medida. Mirá qué necesitaba cada cliente y qué resolvimos con cada uno.",
    "Casos de clientes",
  ),
  cookies: page(
    "/cookies",
    "Política de cookies | Neutro Solutions",
    "Qué guarda neutro.solutions en tu navegador. No usamos cookies ni banners. Medimos sin cookies y descartamos tu IP.",
    "Política de cookies",
  ),
  privacidad: page(
    "/privacidad",
    "Política de privacidad | Neutro Solutions",
    "Qué datos tuyos tratamos cuando nos escribís, para qué los usamos, cuánto tiempo los guardamos y cómo podés pedir acceso, corrección o que los borremos.",
    "Política de privacidad",
  ),
  terminos: page(
    "/terminos",
    "Términos y condiciones | Neutro Solutions",
    "Las reglas para usar neutro.solutions: qué podés esperar del sitio, qué te pedimos a vos, tus derechos como consumidor y cómo hacer un reclamo si lo necesitás.",
    "Términos y condiciones",
  ),
  alertaEstafa: page(
    "/alerta-estafa",
    "Alerta de estafa | Neutro Solutions",
    "¿Te escribieron en nombre de Neutro Solutions? Te contamos cuáles son nuestros únicos canales oficiales, cómo detectar una suplantación y dónde denunciarla.",
    "Alerta de estafa: cómo reconocer nuestros canales oficiales",
  ),
} as const;

export const organizationLogoPath = "/images/neutro/ns-icono-c-positivo.png";

const organization = {
  "@type": "Organization",
  "@id": `${origin}/#organization`,
  name: "Neutro Solutions",
  alternateName: "Neutro",
  url: `${origin}/`,
  email: "hola@neutro.solutions",
  logo: {
    "@type": "ImageObject",
    url: `${origin}${organizationLogoPath}`,
  },
  areaServed: {
    "@type": "Country",
    name: "Argentina",
  },
  sameAs: [
    "https://www.instagram.com/neutro.solutions",
    "https://www.linkedin.com/in/jp-gallegos",
    "https://x.com/JP__Gallegos",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": `${origin}/#website`,
  url: `${origin}/`,
  name: "Neutro Solutions",
  inLanguage: "es-AR",
  publisher: {
    "@id": `${origin}/#organization`,
  },
};

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [organization, website],
} as const;
