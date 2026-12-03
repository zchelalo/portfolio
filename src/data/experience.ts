import type { Localized } from './types'

export type ExperienceHighlight = {
  title: Localized
  body: Localized
}

export type ExperienceEntry = {
  id: string
  /**
   * Public descriptor, not the legal employer name. The owner asked that
   * private company names stay off the site; restore them only with written
   * authorization and update docs/content-notes.md at the same time.
   */
  org: Localized
  /** Concrete product or team context, without client or brand names. */
  context: Localized
  role: Localized
  start: string
  end: string | null
  summary: Localized
  highlights: ExperienceHighlight[]
  stack: string[]
}

/**
 * Dates are month-precision. The current role's start date (December 2025)
 * and title were confirmed by the owner; earlier roles come from the
 * existing portfolio history.
 */
export const experience: ExperienceEntry[] = [
  {
    id: 'current',
    org: { es: 'Software empresarial', en: 'Enterprise software' },
    context: {
      es: 'Liderazgo técnico de una línea de producto interno. C# y React en la mayoría de los proyectos; Go y React en algunos, y Nx en herramientas internas como Comledge.',
      en: 'Technical leadership for an internal product line. C# and React in most projects; Go and React in some, and Nx in internal tools such as Comledge.',
    },
    role: { es: 'Líder Técnico', en: 'Technical Lead' },
    start: '2025-12',
    end: null,
    summary: {
      es: 'Dirijo un equipo de cuatro personas, que llegó a seis, y coordino la entrega técnica de software empresarial. Durante un periodo apoyé la organización y las prácticas de Scrum de un equipo de diseño de seis personas.',
      en: 'I lead a team of four people, which grew to six, and coordinate technical delivery for enterprise software. For a period, I also supported the organization and Scrum practices of a six-person design team.',
    },
    highlights: [
      {
        title: { es: 'Rendimiento SQL', en: 'SQL performance' },
        body: {
          es: 'Corregí procedimientos almacenados antiguos que tardaban varias horas y pasaron a unos minutos con los mismos datos y filtros.',
          en: 'I fixed legacy stored procedures that took several hours and reduced them to minutes with the same data and filters.',
        },
      },
      {
        title: { es: 'Contabilidad y facturación', en: 'Accounting and billing' },
        body: {
          es: 'Normalicé secciones de ambos módulos para reducir duplicación de información y ordenar los datos que consumen las consultas.',
          en: 'I normalized sections of both modules to reduce duplicated information and organize the data used by queries.',
        },
      },
      {
        title: { es: 'Firma documental y ECO/BOM', en: 'Document signing and ECO/BOM' },
        body: {
          es: 'El equipo entregó un flujo para solicitar firmas, aceptar o rechazar documentos y gestionar autorizaciones, además de órdenes de cambio de ingeniería (ECO) y listas de materiales (BOM).',
          en: 'The team delivered a flow to request signatures, accept or reject documents and manage authorizations, plus engineering change orders (ECOs) and bills of materials (BOMs).',
        },
      },
      {
        title: { es: 'Procesos industriales y calidad', en: 'Industrial processes and quality' },
        body: {
          es: 'Implementé un flujo dinámico para etapas como galvanizado, pintura y lijado, con inspección de calidad y decisión de aprobar o enviar a retrabajo.',
          en: 'I implemented a dynamic flow for stages such as galvanizing, painting and sanding, with quality inspection and a decision to approve or send back for rework.',
        },
      },
      {
        title: { es: 'Migración a Go y React', en: 'Migration to Go and React' },
        body: {
          es: 'Estoy migrando a Go y React un producto de control de asistencia que ya se vende a otras empresas.',
          en: 'I am migrating an attendance product that is already sold to other companies to Go and React.',
        },
      },
      {
        title: { es: 'Entrega al equipo interno', en: 'Internal delivery' },
        body: {
          es: 'Mejoramos el flujo de Git, la documentación en código y la entrega de tareas para facilitar los despliegues del personal interno; también compartí prácticas de Claude y OpenCode con el equipo.',
          en: 'We improved the Git workflow, in-code documentation and task handoff to make deployments easier for internal staff; I also shared Claude and OpenCode practices with the team.',
        },
      },
    ],
    stack: ['C#', 'React', 'Go', 'SQL', 'Nx', 'Git'],
  },
  {
    id: 'monitoring',
    org: { es: 'Servicios tecnológicos', en: 'Technology services' },
    context: {
      es: 'Monitoreo, integraciones y un portal para clientes.',
      en: 'Monitoring, integrations and a client portal.',
    },
    role: { es: 'Ingeniero de Software', en: 'Software Engineer' },
    start: '2025-02',
    end: '2025-05',
    summary: {
      es: 'Desarrollé herramientas para monitorear servidores, integrar servicios externos y ofrecer un portal móvil a clientes.',
      en: 'I built tools for server monitoring, third-party integrations, and a mobile client portal.',
    },
    highlights: [
      {
        title: { es: 'Monitoreo de servidores', en: 'Server monitoring' },
        body: {
          es: 'Construí una aplicación web para consultar el estado y rendimiento de varios servidores desde un solo lugar.',
          en: 'I built a web application to view the status and performance of multiple servers in one place.',
        },
      },
      {
        title: { es: 'Proxy de integración', en: 'Integration proxy' },
        body: {
          es: 'Desarrollé un proxy para consumir una API externa y mantener sus credenciales aisladas.',
          en: 'I developed a proxy to consume a third-party API and keep its credentials isolated.',
        },
      },
      {
        title: { es: 'Portal móvil', en: 'Mobile portal' },
        body: {
          es: 'Desarrollé un portal para iOS y Android con Expo.',
          en: 'I built an iOS and Android portal with Expo.',
        },
      },
    ],
    stack: ['TypeScript', 'Node.js', 'Expo', 'React'],
  },
  {
    id: 'product',
    org: { es: 'Desarrollo de software', en: 'Software development' },
    context: {
      es: 'Microservicios en producción y un producto completo en TypeScript.',
      en: 'Production microservices and a complete TypeScript product.',
    },
    role: { es: 'Ingeniero de Software', en: 'Software Engineer' },
    start: '2023-09',
    end: '2024-10',
    summary: {
      es: 'Mantuve microservicios en producción, diseñé esquemas PostgreSQL y desarrollé una aplicación en TypeScript.',
      en: 'I maintained production microservices, designed PostgreSQL schemas, and built a TypeScript application.',
    },
    highlights: [
      {
        title: { es: 'Microservicios en producción', en: 'Production microservices' },
        body: {
          es: 'Mantuve y corregí errores en cuatro microservicios: tres con Node.js y Express y uno con Java y Spring Boot.',
          en: 'I maintained and fixed bugs in four microservices: three using Node.js and Express and one using Java and Spring Boot.',
        },
      },
      {
        title: { es: 'Desarrollo de aplicación', en: 'Application development' },
        body: {
          es: 'Desarrollé una aplicación con Hono, Drizzle y Zod, con autenticación JWT y refresh tokens.',
          en: 'I built an application using Hono, Drizzle, and Zod, with JWT authentication and refresh tokens.',
        },
      },
      {
        title: { es: 'Infraestructura y pruebas', en: 'Infrastructure and testing' },
        body: {
          es: 'Trabajé con Docker y NGINX, pruebas unitarias con Jest, documentación con TypeDoc y scripts de automatización.',
          en: 'I worked with Docker and NGINX, Jest unit tests, TypeDoc documentation, and automation scripts.',
        },
      },
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'NGINX'],
  },
]
