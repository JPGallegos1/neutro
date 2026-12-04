import { workProjects } from "@/data/work";

export type EjeIaFaq = {
  question: string;
  answer: string;
};

export type EjeIaPageId = "ia-para-pymes" | "consultor-ia" | "crear-app-con-ia";

const origin = "https://neutro.solutions";

function page(
  path: `/${EjeIaPageId}`,
  title: string,
  description: string,
  heading: string,
) {
  return {
    path,
    canonical: `${origin}${path}`,
    title,
    description,
    heading,
    origen: path.slice(1) as EjeIaPageId,
  };
}

export const ejeIaMeta = {
  iaParaPymes: page(
    "/ia-para-pymes",
    "IA para pymes: qué hacer primero, sin saber de tecnología",
    "IA para pymes, negocios y emprendedores explicada en criollo: qué tareas conviene delegar, qué no y cómo ponerla a trabajar. Sesión gratis de 30 min.",
    "IA para pymes: qué podés hacer este mes sin saber de tecnología",
  ),
  consultorIa: page(
    "/consultor-ia",
    "Consultoría de IA para pymes en Argentina | Neutro Solutions",
    "Consultoría de IA para dueños de negocio: definimos qué tareas delegar, lo construimos y lo mantenemos. Primera sesión gratis de 30 minutos.",
    "Consultoría de IA para pymes: te decimos qué hacer y lo construimos",
  ),
  crearAppConIa: page(
    "/crear-app-con-ia",
    "Crear una app con IA sin programar: guía honesta",
    "Cómo crear una app con IA sin saber programar, hasta dónde llega lo casero y cuándo conviene que la construya alguien que la mantenga. Guía en criollo.",
    "Cómo crear una app con IA sin programar (y hasta dónde te sirve)",
  ),
} as const;

export const ejeIaNavLinks = [
  { label: "IA para pymes", href: ejeIaMeta.iaParaPymes.path },
  { label: "Consultoría de IA", href: ejeIaMeta.consultorIa.path },
  { label: "Crear una app con IA", href: ejeIaMeta.crearAppConIa.path },
] as const;

export const ejeIaWorkCases = workProjects.map((project) => ({
  title: project.title,
  href: project.href,
  description: project.description,
}));

export const iaParaPymesFaqs: EjeIaFaq[] = [
  {
    question: "¿Cuánto cuesta ponerle IA a mi negocio?",
    answer:
      "Depende de qué tarea se resuelva y de cuánto haya que conectar. Probar una herramienta común puede costar poco o nada; construir algo que use tu equipo y se mantenga tiene otro alcance. En la sesión gratis te pasamos un rango por escrito antes de que decidas nada.",
  },
  {
    question: "¿Necesito saber de tecnología?",
    answer:
      "No. Tenés que saber qué te hace perder tiempo; de lo técnico nos ocupamos nosotros.",
  },
  {
    question: "¿La IA me va a reemplazar al equipo?",
    answer:
      "En lo que vemos en pymes, el uso útil es sacar tareas repetidas para que el equipo dedique el tiempo a lo que requiere criterio y trato con el cliente.",
  },
  {
    question:
      "¿Es seguro cargar los datos de mis clientes en una herramienta de IA?",
    answer:
      "Depende de la herramienta y de cómo esté configurada: qué datos se envían, quién tiene acceso y dónde se guardan. Por eso conviene definir permisos y qué información no sale del negocio antes de conectar nada.",
  },
  {
    question: "¿Cuánto tarda en estar funcionando?",
    answer: "Depende de la tarea. Lo definimos en la sesión, tarea por tarea.",
  },
  {
    question: "¿Qué pasa si se rompe o cambia una herramienta?",
    answer:
      "Es el punto que más se subestima: las herramientas cambian, las integraciones se cortan y alguien tiene que enterarse. Lo mantenemos nosotros como parte del trabajo.",
  },
  {
    question: "¿Qué es la sesión de 30 minutos?",
    answer:
      "Una charla gratis donde nos contás cómo trabajás y qué te quita tiempo. Salís con una idea clara de qué conviene resolver primero, aunque después decidas no trabajar con nosotros.",
  },
];

export const consultorIaFaqs: EjeIaFaq[] = [
  {
    question: "¿Qué hace un consultor de IA?",
    answer:
      "Te ayuda a decidir qué tareas de tu negocio conviene resolver con IA, en qué orden y con qué herramientas. En Neutro, además, construimos la solución y la mantenemos.",
  },
  {
    question: "¿Cuánto cuesta una consultoría de IA?",
    answer:
      "Depende del alcance. En la sesión gratis te pasamos un rango por escrito antes de que decidas.",
  },
  {
    question: "¿Qué diferencia hay entre un consultor y una agencia de IA?",
    answer:
      "El consultor te asesora; una agencia ejecuta. Nosotros hacemos las dos: te decimos qué conviene y lo construimos.",
  },
  {
    question: "¿Trabajan solo con negocios de Rosario?",
    answer:
      "Estamos en Rosario y trabajamos con negocios de todo el país.",
  },
  {
    question: "¿Necesito tener sistemas o datos ordenados para empezar?",
    answer:
      "No. Muchas veces el primer paso es justamente ordenar lo que tenés en planillas, cuadernos o en la cabeza.",
  },
  {
    question: "¿Qué pasa cuando termina el proyecto?",
    answer:
      "Si lo necesitás, seguimos manteniéndolo. Las herramientas cambian y algo tiene que cuidarlas.",
  },
  {
    question: "¿Cuánto dura la primera sesión y qué incluye?",
    answer:
      "30 minutos, gratis, sin compromiso. Salís con una idea clara de qué conviene hacer primero.",
  },
];

export const crearAppConIaFaqs: EjeIaFaq[] = [
  {
    question: "¿Cómo crear una app con IA sin programar?",
    answer:
      "Elegí una tarea, describí el flujo con palabras simples en una herramienta de IA que genera apps, probá con datos inventados y usala vos antes de pasársela a nadie.",
  },
  {
    question: "¿Es seguro cargar datos de clientes en una app hecha con IA?",
    answer:
      "No conviene hasta definir dónde se guardan, quién accede y qué pasa si alguien deja el equipo. Para probar, usá datos inventados.",
  },
  {
    question: "¿Una app armada con IA se puede usar en un negocio real?",
    answer:
      "Para uso propio y tareas de bajo riesgo, sí. Para algo que use todo el equipo o maneje datos de clientes, necesita permisos, seguridad y mantenimiento.",
  },
  {
    question: "¿Por qué se rompen las apps caseras?",
    answer:
      "Porque dependen de herramientas y conexiones que cambian, y nadie tiene el rol de enterarse y arreglarlas.",
  },
  {
    question: "¿Cuánto cuesta que Neutro construya y mantenga una app?",
    answer:
      "Depende del alcance; en la sesión gratis damos un rango por escrito.",
  },
  {
    question: "¿Puedo llevar la app que ya armé?",
    answer:
      "Sí. Es un buen punto de partida: nos muestra qué necesitás y acorta el trabajo.",
  },
  {
    question: "¿Necesito saber programar?",
    answer:
      "No para probar. Para sostenerla en el tiempo, alguien con la parte técnica resuelta, y de eso nos ocupamos nosotros.",
  },
];

type JsonLdGraphOptions = {
  canonical: string;
  title: string;
  description: string;
  heading: string;
  breadcrumbName: string;
  faqs: readonly EjeIaFaq[];
  includeArticle?: boolean;
  about?: string;
};

export function buildEjeIaJsonLd(options: JsonLdGraphOptions) {
  const {
    canonical,
    title,
    description,
    heading,
    breadcrumbName,
    faqs,
    includeArticle = false,
    about,
  } = options;

  const webpageId = `${canonical}#webpage`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: canonical,
      name: title,
      description,
      inLanguage: "es-AR",
      isPartOf: { "@id": `${origin}/#website` },
      about: about ?? heading,
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: `${origin}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: breadcrumbName,
          item: canonical,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  if (includeArticle) {
    graph.splice(1, 0, {
      "@type": "Article",
      "@id": `${canonical}#article`,
      headline: heading,
      description,
      inLanguage: "es-AR",
      mainEntityOfPage: { "@id": webpageId },
      author: { "@id": `${origin}/#organization` },
      publisher: { "@id": `${origin}/#organization` },
      isPartOf: { "@id": `${origin}/#website` },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
