export interface SeoMetadata {
  title: string;
  description: string;
  siteName: string;
  canonical: string;
  keywords: string[];
  author: string;
  locale: string;
  ogImage: string;
  ogImageAlt: string;
  twitterHandle?: string;
  sameAs?: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroContent {
  headingLine1: string;
  role: string;
  subtitle: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  videoSrc: string;
}

export interface SkillCard {
  title: string;
  content: string;
  icon?: string;
}

export interface ProjectItem {
  image?: string;
  title: string;
  description: string;
  githubUrl?: string;
  /** Destacado: se muestra como caso principal con descripción completa. */
  featured?: boolean;
  /** Tipo de documento para la ilustración esquemática cuando no hay captura. */
  documentLabel?: string;
  /** Proyecto hecho en equipo (el repositorio puede pertenecer a otra persona). */
  team?: boolean;
}

export interface ContactContent {
  title: string;
  nameLabel: string;
  emailLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
}

export interface JourneyItem {
  period: string;
  title: string;
  organization: string;
  summary: string;
  tags: string[];
}

interface EducationItem {
  period: string;
  title: string;
  organization: string;
  summary: string;
  issuedAt?: string;
}

export interface JourneyContent {
  title: string;
  experienceTitle: string;
  educationTitle: string;
  experience: JourneyItem[];
  education: EducationItem[];
}

export interface FooterContent {
  name: string;
  roles: string[];
  email: string;
  socialLinks: { label: string; href: string; icon?: string }[];
  signature: string;
  copyright: string;
}

export const seo: SeoMetadata = {
  title: 'Jhordie Roque | Desarrollador Full Stack',
  description:
    'Portafolio de Jhordie Roque, desarrollador full stack. Sistemas de ventas e inventario, desarrollo de ERP e integraciones con SUNAT.',
  siteName: 'Portafolio Jhordie Roque',
  canonical: 'https://jhordie.me',
  keywords: ['Portafolio', 'Desarrollador Full Stack', 'Frontend', 'Backend', 'Laravel', 'NextJS', 'Astro', 'NuxtJS', 'Spring Boot'],
  author: 'Jhordie Roque',
  locale: 'es_PE',
  ogImage: '/assets/img-principal.png',
  ogImageAlt: 'Vista principal del portafolio de Jhordie Roque',
  twitterHandle: '@roke741',
  sameAs: [
    'https://github.com/roke741',
    'https://www.linkedin.com/in/jordie-roke'
  ]
};

export const header = {
  brand: 'Jhordie Roque',
  navItems: [
    { label: 'Proyectos', href: '/#projects' },
    { label: 'Trayectoria', href: '/#journey' },
    { label: 'Formación', href: '/#formation' },
    { label: 'Habilidades', href: '/#skills' },
    { label: 'Blog', href: '/blog' },
    { label: 'Universidad', href: '/uni' },
    { label: 'Contacto', href: '/#contact' }
  ] satisfies NavItem[]
};

export const hero: HeroContent = {
  headingLine1: 'Jhordie Roque',
  role: 'Sistemas que conectan ventas y datos.',
  subtitle:
    'Soy desarrollador full stack. Trabajo en facturación, inventario e integraciones con servicios como SUNAT.',
  ctaPrimary: { label: 'Ver proyectos', href: '#projects' },
  ctaSecondary: { label: 'Descargar CV', href: '/assets/CV-JORDIE-ROQUE-PROGRAMADOR-2026.pdf' },
  videoSrc: '/assets/space_nebula_loop_animation.mp4'
};

export const sectionTitles = {
  skills: 'Habilidades',
  projects: 'Proyectos',
  journey: 'Trayectoria',
  contact: 'Contacto'
};

export const journey: JourneyContent = {
  title: 'Trayectoria',
  experienceTitle: 'Experiencia',
  educationTitle: 'Formación',
  experience: [
    {
      period: '2024 — Actualidad',
      title: 'Desarrollador Full Stack',
      organization: 'Compuusa',
      summary:
        'Desarrollo interfaces, APIs y automatizaciones para los procesos administrativos y comerciales de un ERP.',
      tags: ['Next.js', 'Laravel', 'PostgreSQL', 'Docker', 'Java']
    },
    {
      period: '2023 — 2024',
      title: 'Desarrollo de productos académicos',
      organization: 'B4nvest',
      summary:
        'Desarrollé un sistema de suscripciones y una plataforma educativa con paneles interactivos para visualizar datos financieros.',
      tags: ['Nuxt', 'TypeScript', 'Laravel', 'MySQL']
    },
    {
      period: '2022 — 2023',
      title: 'Desarrollador Freelance',
      organization: 'Freelance',
      summary:
        'Construí aplicaciones web para clientes independientes, desde el diseño de la arquitectura hasta las integraciones y la entrega.',
      tags: ['Next.js', 'Tailwind CSS', 'JavaScript', 'React', 'Node.js', 'Python', 'Java']
    }
  ],
  education: [
    {
      period: 'Mar. de 2023 — Actualidad',
      title: 'Ingeniería de Sistemas e Informática',
      organization: 'Universidad Tecnológica del Perú',
      summary:
        'Formación en desarrollo de software y arquitectura de sistemas. Pertenezco al tercio superior.'
    },
    {
      period: 'Feb. — Oct. de 2024',
      title: 'Programación Web Full Stack',
      organization: 'Egg Live',
      summary: 'Curso de casi un año con formación en React y Spring Boot.',
      issuedAt: '2024-12'
    },
    {
      period: 'Oct. de 2022 — Feb. de 2023',
      title: 'Desarrollo Web Full Stack',
      organization: 'Certus',
      summary:
        'Cursé el programa con la Beca Bicentenario del Ministerio de Trabajo y Promoción del Empleo.'
    },
    {
      period: 'Mar. de 2019 — Nov. de 2021',
      title: 'Computación e Informática',
      organization: 'Honorio Delgado Espinoza',
      summary:
        'Egresé en el tercio superior, con formación en lógica de programación y estructuras de datos.'
    }
  ]
};

export const skillColumns: SkillCard[][] = [
  [
    { title: 'Lenguajes', content: 'PHP · Python · TypeScript · JavaScript · Java · SQL' },
    { title: 'Bases de datos', content: 'PostgreSQL · MySQL · MongoDB' },
    { title: 'DevOps', content: 'Linux · Docker · VPS · GitHub Actions' }
  ],
  [
    { title: 'Herramientas', content: 'VS Code · IntelliJ · Cursor · Git · GitHub · Postman · Figma · LLM' },
    { title: 'Frameworks', content: 'Laravel · React · Next.js · Astro · Spring Boot · Nuxt' }
  ]
];

export const projects: ProjectItem[] = [
  {
    image: '/assets/peruzon.png',
    title: 'Peruzon',
    featured: true,
    description: 'Reúne la gestión de productos, clientes, proveedores y facturas. Está hecho con PHP, MySQL y Bootstrap.',
    githubUrl: 'https://github.com/roke741/Peruzon'
  },
  {
    image: '/assets/Factugo.png',
    title: 'FactuGo',
    featured: true,
    description: 'Sistema de ventas desarrollado en Java con MySQL.',
    githubUrl: 'https://github.com/roke741/FACTUGO'
  },
  {
    title: 'Laravel SIRE SUNAT',
    featured: true,
    documentLabel: 'Registros de compras y ventas',
    description: 'Paquete de Laravel para consultar los registros de compras y ventas del SIRE de SUNAT.',
    githubUrl: 'https://github.com/roke741/laravel-sire-sunat'
  },
  {
    title: 'Guías Electrónicas',
    featured: true,
    documentLabel: 'Guía de remisión',
    description: 'Módulo para gestionar guías de remisión electrónicas, validar documentos y llevar el control de los despachos.',
    githubUrl: 'https://github.com/roke741/guias-sunat'
  },
  {
    title: 'My Cash',
    description: 'Aplicación móvil de finanzas personales para registro de gastos, control de presupuestos y seguimiento de metas de ahorro.',
    githubUrl: 'https://github.com/roke741/my-cash'
  },
  {
    title: 'Clone Egg',
    description: 'Réplica funcional de plataforma educativa centrada en flujo real de usuario, navegación clara y consistencia visual.',
    githubUrl: 'https://github.com/roke741/clone-egg'
  },
  {
    image: '/assets/bot_r.png',
    title: 'BOT_R (Script)',
    description: 'Script de automatización con Python para extracción y consulta de información pública mediante técnicas de web scraping.',
    githubUrl: 'https://github.com/roke741/BOT_R'
  },
  {
    image: '/assets/Sneakers.png',
    title: 'Sneakers',
    team: true,
    description: 'E-commerce orientado a venta de zapatillas por temporada, con catálogo dinámico y foco en experiencia de usuario.',
    githubUrl: 'https://github.com/jorgeayaladev/Sneakers'
  },
  {
    image: '/assets/Telco.png',
    title: 'Telco Telefonia',
    description:
      'Plataforma web para servicios de telefonía desarrollada con Angular y Spring Boot, integrada con bases de datos relacionales y NoSQL.'
  }
];

export const contact: ContactContent = {
  title: 'Contacto',
  nameLabel: 'Nombre completo',
  emailLabel: 'Correo electrónico',
  messageLabel: 'Mensaje',
  messagePlaceholder: 'Cuéntame brevemente sobre tu proyecto o necesidad',
  submitLabel: 'Enviar mensaje'
};

export const footer: FooterContent = {
  name: 'Jhordie Roque',
  roles: ['Desarrollador Full Stack'],
  email: 'jordieroque741@gmail.com',
  socialLinks: [
    { label: 'Facebook', href: 'https://www.facebook.com/jhordie.roke' },
    { label: 'GitHub', href: 'https://github.com/roke741' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jordie-roke' },
    { label: 'X', href: 'https://x.com/JhordieRoque' },
    { label: 'Instagram', href: 'https://www.instagram.com/jhordie_roque/' }
  ],
  signature: 'Diseñado y desarrollado por Jhordie Roque',
  copyright: '© Jhordie Roque 2026. Todos los derechos reservados.'
};
