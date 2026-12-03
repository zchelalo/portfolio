import type { Localized } from './types'

export type EducationEntry = {
  institution: string
  degree: Localized
  start: number
  end: number
}

export type CertificationEntry = {
  name: string
  issuer: string
  /** ISO date, verified against the public credential on 2026-12-01. */
  issued: string
  expires: string
  href: string
}

/**
 * Degree confirmed by the owner. The English label is descriptive; it does not
 * assert a separate credential or an international equivalence.
 */
export const education: EducationEntry[] = [
  {
    institution: 'Universidad Tecnológica de Nogales',
    degree: {
      es: 'Ingeniería en Desarrollo y Gestión de Software',
      en: 'Degree in Software Development and Management',
    },
    start: 2021,
    end: 2025,
  },
  {
    institution: 'CECyTES',
    degree: {
      es: 'Técnico en Programación',
      en: 'Programming Technician',
    },
    start: 2018,
    end: 2021,
  },
]

export const certifications: CertificationEntry[] = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    issued: '2025-07-15',
    expires: '2028-07-15',
    href: 'https://www.credly.com/badges/64a93635-8011-48a2-9394-341902de61c2/public_url',
  },
]

/** Formats an ISO date as a month and year in the page locale. */
export function formatMonth(iso: string, locale: 'es' | 'en'): string {
  const [year, month] = iso.split('-').map(Number)
  const months = {
    es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  }
  return `${months[locale][month - 1]} ${year}`
}
