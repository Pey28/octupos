// ─── Site-wide configuration ────────────────────────────────────────────────

export const SITE = {
  name: 'Atai Solutions',
  url: 'https://ataisolutions.com',
  tagline: 'Agentes de IA que trabajan por tu empresa',
  description:
    'Atai Solutions diseña agentes de IA y automatizaciones a medida para empresas en Costa Rica y América Latina.',
  defaultOgImage: '/og-default.png',
  locale: 'es_CR',
  lang: 'es',
  author: 'Atai Solutions',
  twitterHandle: '@ataisolutions',
  email: 'hola@ataisolutions.com',
  address: {
    locality: 'San José',
    region: 'San José',
    country: 'CR',
    countryName: 'Costa Rica',
  },
} as const;

// ─── Navigation ─────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  cta?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Blog', href: '/blog' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Contacto', href: '/contacto', cta: true },
];

// ─── Services ────────────────────────────────────────────────────────────────

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
  icon: string;
  href: string;
}

export const SERVICES: Service[] = [
  {
    id: 'agentes-ia',
    title: 'Agentes de IA Personalizados',
    shortDescription:
      'Agentes autónomos que califican leads, responden clientes y procesan documentos sin intervención humana.',
    description:
      'Construimos agentes de IA entrenados con el contexto específico de tu empresa. Pueden manejar conversaciones, tomar decisiones, escalar casos complejos y ejecutar acciones en tus sistemas.',
    features: [
      'Agentes multi-paso con memoria y contexto',
      'Integración con CRM, ERP y herramientas propias',
      'Escalamiento inteligente a agentes humanos',
      'Panel de monitoreo y métricas en tiempo real',
    ],
    icon: 'bot',
    href: '/servicios#agentes-ia',
  },
  {
    id: 'automatizacion',
    title: 'Automatización de Procesos',
    shortDescription:
      'Eliminamos el trabajo repetitivo con flujos automáticos que conectan tus herramientas y datos.',
    description:
      'Mapeamos tus procesos operativos e implementamos automatizaciones end-to-end: desde la captura de datos hasta la generación de reportes y notificaciones.',
    features: [
      'Automatización de flujos de trabajo (n8n, Make, Zapier)',
      'Procesamiento automático de documentos e emails',
      'Sincronización de datos entre plataformas',
      'Alertas y reportes automáticos',
    ],
    icon: 'bolt',
    href: '/servicios#automatizacion',
  },
  {
    id: 'atencion-cliente',
    title: 'Atención al Cliente con IA',
    shortDescription:
      'Chatbots y asistentes entrenados con el conocimiento de tu empresa para atender 24/7.',
    description:
      'Desplegamos asistentes conversacionales en tu web, WhatsApp o app que resuelven el 80% de las consultas frecuentes y transfieren los casos complejos a tu equipo con el contexto completo.',
    features: [
      'Entrenamiento con documentación y FAQs propias',
      'Integración con WhatsApp Business API',
      'Handoff contextual a agentes humanos',
      'Análisis de sentimiento y satisfacción',
    ],
    icon: 'headset',
    href: '/servicios#atencion-cliente',
  },
  {
    id: 'integraciones',
    title: 'Integraciones y APIs',
    shortDescription:
      'Conectamos tu stack tecnológico para que los datos fluyan sin fricción entre sistemas.',
    description:
      'Desarrollamos integraciones robustas entre plataformas SaaS, bases de datos y APIs propias. Eliminamos los silos de información que frenan tu operación.',
    features: [
      'APIs REST y webhooks',
      'Integraciones con Salesforce, HubSpot, SAP',
      'ETL y sincronización de bases de datos',
      'Monitoreo y manejo de errores automático',
    ],
    icon: 'puzzle',
    href: '/servicios#integraciones',
  },
  {
    id: 'analisis-datos',
    title: 'Análisis de Datos con IA',
    shortDescription:
      'Dashboards e insights accionables que transforman tu data en decisiones de negocio.',
    description:
      'Implementamos pipelines de datos y modelos analíticos que permiten a tu equipo entender el negocio en tiempo real, predecir tendencias y detectar anomalías.',
    features: [
      'Dashboards interactivos (Metabase, Looker)',
      'Modelos predictivos y detección de anomalías',
      'Reportes automáticos por email/Slack',
      'Data warehouse y modelado dimensional',
    ],
    icon: 'chart',
    href: '/servicios#analisis-datos',
  },
  {
    id: 'consultoria',
    title: 'Consultoría Estratégica en IA',
    shortDescription:
      'Te ayudamos a identificar qué procesos automatizar primero y cómo maximizar el ROI.',
    description:
      'Auditamos tus procesos actuales, priorizamos las oportunidades de automatización con mayor impacto y diseñamos la hoja de ruta tecnológica para los próximos 12-18 meses.',
    features: [
      'Auditoría de procesos y mapa de automatización',
      'Selección y evaluación de herramientas',
      'Estimación de ROI y casos de negocio',
      'Acompañamiento en la implementación',
    ],
    icon: 'lightbulb',
    href: '/servicios#consultoria',
  },
];

// ─── Trust signals ────────────────────────────────────────────────────────────

export const STATS = [
  { value: '+50', label: 'Empresas beneficiadas' },
  { value: '+300', label: 'Procesos automatizados' },
  { value: '8.000+', label: 'Horas ahorradas al mes' },
  { value: '98%', label: 'Satisfacción de clientes' },
] as const;

// ─── Organization JSON-LD schema ─────────────────────────────────────────────

export const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  description: SITE.description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.country,
  },
  sameAs: [
    'https://www.linkedin.com/company/ataisolutions',
    'https://twitter.com/ataisolutions',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    availableLanguage: ['Spanish'],
    email: SITE.email,
  },
} as const;
