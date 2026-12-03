# chelalo.me

Portafolio personal de Eduardo Saavedra. Sitio bilingüe generado completamente como HTML estático con Astro, desplegado en S3 y servido por CloudFront.

## Stack

- Astro 7 + TypeScript (`output: 'static'`)
- CSS con tokens propios; sin framework de UI en runtime
- Contenido de casos de estudio en Markdown con validación de esquema y secciones
- Imágenes optimizadas con Astro Assets
- Playwright para validación end-to-end
- pnpm 10 como gestor de paquetes

No hay React, servidor de aplicación, API, autenticación ni rutas renderizadas en el cliente.

## Comandos

Requiere Node.js 24 y pnpm 10.15.

```bash
pnpm install --frozen-lockfile
pnpm run dev
pnpm run validate
pnpm run check
pnpm run build
pnpm run test:e2e
```

`pnpm run build` ejecuta primero la validación editorial y genera `dist/`.

Para revisar el artefacto estático antes de publicarlo:

```bash
pnpm run build
node scripts/serve-dist.mjs
```

## Estructura

```text
src/
  assets/              Imágenes importadas y optimizadas por Astro
  components/
    home/              Héroe, proyectos, experiencia, tecnologías, formación, contacto
    layout/            Header, selector de tema, footer
    projects/          Destacado, tarjetas, cabecera, figura, galería y terminal
      figures/         Diagramas estáticos en HTML/CSS de cada caso
    ui/                Iconos y encabezado de sección
  content/projects/    Ocho casos localizados (4 proyectos × ES/EN)
  data/                Perfil, experiencia, formación, certificación, habilidades
  i18n/                Diccionarios y helpers de rutas/localización
  layouts/             BaseLayout
  pages/               Rutas estáticas y endpoints de SEO
  styles/              Tokens, base global, lectura y movimiento
  scripts/             Mejora progresiva (foco, idioma recordado)
scripts/               Validación, capturas, CV, servidor local y generación de OG
tests/                 Pruebas Playwright desktop/móvil
```

## Contenido

Cada caso tiene un archivo `src/content/projects/<proyecto>.<locale>.md`. El frontmatter define slug público (`project`), idioma, orden, resumen breve, gancho técnico (`hook`), rol, periodo, estado, stack, destacados y enlaces permitidos.

El cuerpo necesita al menos cinco secciones `##` con contenido sustantivo. La narrativa es
flexible, pero conviene cubrir contexto, problema, enfoque, arquitectura, decisiones y
estado; los títulos y el orden pueden adaptarse a cada proyecto.

`pnpm run validate` comprueba:

- Pares ES/EN completos y orden único.
- Presencia de `hook` y de al menos cinco secciones.
- Ausencia de cadenas internas prohibidas y de nombres de empresas privadas.
- Comledge solo con su repositorio público; sin URL de despliegue.
- Cestia sin cálculo de deudas.
- ChaosLab con separación entre funciones disponibles y conceptuales.

## Imágenes

Las capturas publicadas se importan desde `src/assets/projects/` y Astro genera variantes WebP responsivas. La portada y el índice muestran una captura por proyecto: expediente de NeuraClinic, biblioteca de Comledge y lista de Cestia; ChaosLab usa la terminal ilustrativa. El caso de NeuraClinic abre con el expediente clínico, no con la landing. Las imágenes de "Trabajo anterior" se retiraron junto con esa sección.

Antes de añadir una captura nueva, sigue [`docs/capture-workflow.md`](docs/capture-workflow.md) y actualiza [`docs/image-inventory.md`](docs/image-inventory.md). Las capturas sin revisar y las sesiones de navegador no se versionan; solo se versionan las copias aprobadas en `src/assets/`.

Para recapturar Cestia, levanta su stack local aislado con API, SPA y Mailpit, y ejecuta:

```bash
node scripts/capture-cestia.mjs
```

El script crea cuentas y datos ficticios mediante la API real y no debe apuntar a producción.

## Currículum

Los PDF de `public/files/` se generan desde las plantillas de `scripts/cv/`:

```bash
pnpm run build:cv
```

`cv-es.html` y `cv-en.html` comparten `cv.css`. El script produce versiones de dos páginas en tamaño Letter, con texto seleccionable y enlaces.

## Navegación

«Proyectos» lleva a la sección de la home (`#projects`); el índice completo se abre desde «Todos los proyectos». La portada muestra un caso destacado y tres tarjetas visuales; el índice usa una cuadrícula de cuatro. Los enlaces a una sección de la misma página llevan el foco al destino, y el menú móvil lo devuelve a su botón al cerrarse.

El guion de `chelalo_` parpadea con una animación de 1,3 s y el retrato está inclinado 2° hasta que el puntero pasa por encima. La reducción de movimiento del sistema detiene el cursor y la pintura progresiva de la línea de experiencia. El selector de tema queda como un único icono en el encabezado y se oculta sin JavaScript. Los cambios de documento usan una transición nativa de 160 ms cuando el navegador la soporta.

No hay sección de artículos mientras no exista una pieza revisada y publicada.

## Privacidad

- No se publican datos clínicos, clientes, usuarios, secretos, endpoints internos ni repositorios privados.
- Comledge no incluye enlace de despliegue; solo su repositorio público.
- NeuraClinic y Comledge usan datos ficticios o de ejemplo.
- Cestia usa capturas de un entorno local con datos ficticios, no de producción.
- El empleador actual no expone nombres de clientes ni proyectos internos.

## Despliegue

`.github/workflows/cd.yaml` publica `dist/` en S3 e invalida CloudFront en cada push a `main`. El workflow `ci.yaml` valida pull requests sin desplegar.

En CloudFront/S3 deben mantenerse:

- `index.html` como default root object.
- Índices de directorio para rutas con slash final (`/es/`, `/es/projects/...`).
- Página de error 404 apuntando a `/404.html` si se desea conservar el diseño en errores de S3.

Conserva el artefacto anterior antes de publicar. Para revertir, vuelve a sincronizar ese artefacto e invalida CloudFront; no dependas de reconstruir una versión antigua.
