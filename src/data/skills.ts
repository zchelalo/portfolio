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
    items: ['Go', 'TypeScript', 'C#', 'JavaScript', 'SQL', 'HTML/CSS'],
  },
  {
    id: 'backend',
    title: { es: 'Backend y datos', en: 'Backend and data' },
    items: ['PostgreSQL', 'SQL Server', 'Node.js', 'gRPC', 'REST', 'RabbitMQ', 'sqlc', 'Drizzle', 'Zod'],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend y móvil', en: 'Frontend and mobile' },
    items: ['React', 'TanStack', 'Astro', 'Vite', 'Expo'],
  },
  {
    id: 'infrastructure',
    title: { es: 'Infraestructura y entrega', en: 'Infrastructure and delivery' },
    items: ['AWS', 'Docker', 'GitHub Actions', 'NGINX', 'Terraform', 'MinIO', 'Nx'],
  },
  {
    id: 'quality',
    title: { es: 'Pruebas y documentación', en: 'Testing and documentation' },
    items: ['Go testing', 'Playwright', 'Vitest / Jest', 'Technical documentation'],
  },
]

/** Owner-confirmed interests. Phrased as interests, not as delivered work. */
export const interests: Localized = {
  es: 'En ChaosLab estoy trabajando con pools de workers y pruebas de concurrencia en Go. La cancelación con context es uno de los siguientes temas que quiero explorar.',
  en: "In ChaosLab, I'm working with worker pools and concurrency tests in Go. Context cancellation is one of the next topics I want to explore.",
}
