import type { Localized } from './types'

export type SkillGroup = {
  id: string
  title: Localized
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: { es: 'Lenguajes', en: 'Languages' },
    items: ['Go', 'TypeScript', 'JavaScript', 'SQL', 'HTML/CSS'],
  },
  {
    id: 'backend',
    title: { es: 'Backend y datos', en: 'Backend and data' },
    items: ['PostgreSQL', 'gRPC', 'REST', 'RabbitMQ', 'sqlc', 'Drizzle', 'Zod'],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend y móvil', en: 'Frontend and mobile' },
    items: ['React', 'TanStack', 'Astro', 'Vite', 'Expo'],
  },
  {
    id: 'infrastructure',
    title: { es: 'Infraestructura y entrega', en: 'Infrastructure and delivery' },
    items: ['AWS', 'Docker', 'GitHub Actions', 'NGINX', 'Terraform', 'MinIO'],
  },
  {
    id: 'quality',
    title: { es: 'Pruebas y documentación', en: 'Testing and documentation' },
    items: ['Go testing', 'Playwright', 'Vitest / Jest', 'Technical writing'],
  },
]

/** Owner-confirmed interests. Phrased as interests, not as delivered work. */
export const interests: Localized = {
  es: 'Fuera del backend de producto, me interesan la infraestructura, la automatización y CI/CD. Estoy explorando límites y cancelación con contexto en Go dentro de ChaosLab.',
  en: 'Beyond product backend work, I am interested in infrastructure, automation and CI/CD. I am exploring limits and context cancellation in Go through ChaosLab.',
}
