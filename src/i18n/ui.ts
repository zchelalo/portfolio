export const locales = ['es', 'en'] as const
export type Locale = (typeof locales)[number]

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

const es = {
  code: 'es',
  htmlLang: 'es-MX',
  label: 'Español',
  otherLabel: 'English',
  meta: {
    homeTitle: 'Eduardo Saavedra — Ingeniero de software',
    homeDescription:
      'Eduardo Saavedra, ingeniero de software enfocado en backend. Trabajo con Go, AWS y PostgreSQL, además de frontend, móvil e infraestructura. Casos de estudio de NeuraClinic, Comledge, Cestia y ChaosLab.',
    projectsTitle: 'Proyectos — Eduardo Saavedra',
    projectsDescription:
      'Casos de estudio sobre backend, datos, permisos, consistencia y pruebas.',
    notFoundTitle: 'Página no encontrada — Eduardo Saavedra',
  },
  a11y: {
    skip: 'Saltar al contenido',
    menu: 'Abrir menú de navegación',
    theme: 'Cambiar tema de color',
    gallery: 'Abrir captura ampliada',
    close: 'Cerrar',
    previous: 'Anterior',
    next: 'Siguiente',
  },
  nav: {
    work: 'Proyectos',
    experience: 'Experiencia',
    capabilities: 'Tecnologías',
    contact: 'Contacto',
    cv: 'CV',
    home: 'Inicio',
  },
  hero: {
    role: 'Ingeniero de software',
    roleFocus: 'Backend',
    lead: 'Trabajo con Go, AWS y PostgreSQL. Desarrollo servicios backend y también interfaces web y aplicaciones móviles cuando el proyecto lo necesita. Me interesan la infraestructura, la automatización y CI/CD.',
    note: 'México · Abierto a propuestas de empleo o trabajo independiente',
    ctaProjects: 'Ver proyectos',
    ctaCv: 'Descargar CV',
    portraitAlt: 'Retrato de Eduardo Saavedra',
    findMe: 'También estoy en',
    stackLabel: 'Tecnologías principales',
  },
  sections: {
    workTitle: 'Proyectos',
    workLead: 'Aplicaciones y herramientas que he construido.',
    experienceTitle: 'Experiencia',
    capabilitiesTitle: 'Tecnologías e intereses',
    capabilitiesLead: 'Dónde aparece cada herramienta en mi trabajo.',
    educationTitle: 'Formación y certificaciones',
    contactTitle: 'Contacto',
    contactLead: 'Si quieres hablar sobre una oportunidad o un proyecto, puedes escribirme.',
  },
  project: {
    role: 'Rol',
    period: 'Periodo',
    status: 'Estado',
    stack: 'Stack',
    highlights: 'Claves',
    allProjects: 'Todos los proyectos',
    backToProjects: 'Volver a proyectos',
    nextProject: 'Siguiente proyecto',
    live: 'Sitio público',
    private: 'Proyecto privado',
    gallery: 'Galería',
    galleryTitle: 'Capturas de la aplicación',
    demoData: 'Datos ficticios de demostración',
    caseStudy: 'Caso de estudio',
    readCase: 'Ver proyecto',
    repo: 'Código fuente',
  },
  experience: {
    current: 'Actualidad',
    stack: 'Stack',
  },
  contact: {
    email: 'Correo',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'CV en PDF',
  },
  footer: {
    navigation: 'Navegación del pie de página',
    backToTop: 'Volver arriba',
  },
  notFound: {
    code: 'Error 404',
    title: 'Esta página no existe.',
    lead: 'Puede que el enlace haya cambiado o que la página se haya movido. Desde aquí puedes volver al inicio.',
    home: 'Ir al inicio',
    enTitle: 'This page does not exist.',
    enLead: 'The link may have changed or the page may have moved. You can go back to the English home page.',
    enHome: 'English home',
  },
  mockup: {
    terminalTitle: 'chaoslab',
    terminalNote: 'Ejemplo ilustrativo de salida; no es una medición real.',
  },
}

const en: typeof es = {
  code: 'en',
  htmlLang: 'en',
  label: 'English',
  otherLabel: 'Español',
  meta: {
    homeTitle: 'Eduardo Saavedra — Software Engineer',
    homeDescription:
      'Eduardo Saavedra, a software engineer focused on backend development. I work with Go, AWS and PostgreSQL, and with frontend, mobile and infrastructure. Case studies for NeuraClinic, Comledge, Cestia and ChaosLab.',
    projectsTitle: 'Projects — Eduardo Saavedra',
    projectsDescription:
      'Case studies on backend, data, permissions, consistency and testing.',
    notFoundTitle: 'Page not found — Eduardo Saavedra',
  },
  a11y: {
    skip: 'Skip to content',
    menu: 'Open navigation menu',
    theme: 'Toggle color theme',
    gallery: 'Open larger screenshot',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
  },
  nav: {
    work: 'Projects',
    experience: 'Experience',
    capabilities: 'Technologies',
    contact: 'Contact',
    cv: 'Resume',
    home: 'Home',
  },
  hero: {
    role: 'Software Engineer',
    roleFocus: 'Backend',
    lead: 'I work with Go, AWS and PostgreSQL. I build backend services, as well as web and mobile applications when a project calls for them. I am interested in infrastructure, automation and CI/CD.',
    note: 'Mexico · Open to job opportunities and freelance work',
    ctaProjects: 'View projects',
    ctaCv: 'Download resume',
    portraitAlt: 'Portrait of Eduardo Saavedra',
    findMe: 'Also on',
    stackLabel: 'Core technologies',
  },
  sections: {
    workTitle: 'Projects',
    workLead: 'Applications and tools I have built.',
    experienceTitle: 'Experience',
    capabilitiesTitle: 'Technologies and interests',
    capabilitiesLead: 'Where each tool shows up in my work.',
    educationTitle: 'Education and certifications',
    contactTitle: 'Contact',
    contactLead: "If you'd like to discuss an opportunity or a project, feel free to email me.",
  },
  project: {
    role: 'Role',
    period: 'Period',
    status: 'Status',
    stack: 'Stack',
    highlights: 'Key points',
    allProjects: 'All projects',
    backToProjects: 'Back to projects',
    nextProject: 'Next project',
    live: 'Public site',
    private: 'Private project',
    gallery: 'Gallery',
    galleryTitle: 'Application screenshots',
    demoData: 'Fictional demonstration data',
    caseStudy: 'Case study',
    readCase: 'View project',
    repo: 'Source code',
  },
  experience: {
    current: 'Present',
    stack: 'Stack',
  },
  contact: {
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'PDF resume',
  },
  footer: {
    navigation: 'Footer navigation',
    backToTop: 'Back to top',
  },
  notFound: {
    code: 'Error 404',
    title: 'This page does not exist.',
    lead: 'The link may have changed or the page may have moved. You can return to the start from here.',
    home: 'Go home',
    enTitle: 'Esta página no existe.',
    enLead: 'Puede que el enlace haya cambiado o que la página se haya movido. Desde aquí puedes volver al inicio en español.',
    enHome: 'Inicio en español',
  },
  mockup: {
    terminalTitle: 'chaoslab',
    terminalNote: 'Illustrative output example; not a real measurement.',
  },
}

export const ui = { es, en } satisfies Record<Locale, unknown>
export type Dictionary = typeof es

export function getDictionary(locale: Locale): Dictionary {
  return ui[locale]
}

export function homePath(locale: Locale): string {
  return `/${locale}/`
}

export function projectsPath(locale: Locale): string {
  return `/${locale}/projects/`
}

export function projectPath(locale: Locale, slug: string): string {
  return `/${locale}/projects/${slug}/`
}

export function alternateLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es'
}

/** Swap the locale segment of a known localized path. */
export function swapLocale(pathname: string, target: Locale): string {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`
  const match = normalized.match(/^\/(es|en)(\/.*)?$/)
  if (!match) return homePath(target)
  return `/${target}${match[2] ?? '/'}`
}

export function formatPeriod(
  start: string,
  end: string | null,
  locale: Locale,
  currentLabel: string,
): string {
  const [startYear, startMonth] = start.split('-').map(Number)
  const monthNames = {
    es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  }
  const startLabel = `${monthNames[locale][startMonth - 1]} ${startYear}`
  if (!end) return `${startLabel} — ${currentLabel}`
  const [endYear, endMonth] = end.split('-').map(Number)
  return `${startLabel} — ${monthNames[locale][endMonth - 1]} ${endYear}`
}
