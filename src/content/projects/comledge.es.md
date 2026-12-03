---
project: comledge
locale: es
title: Comledge
summary: Base de conocimiento con artículos versionados, búsqueda y permisos de acceso por artículo.
hook: Búsqueda con ACL y versionado
role: Backend y producto
period: '2026 — Actualidad'
status: Herramienta interna
order: 2
featured: true
stack:
  - Go
  - React
  - TypeScript
  - PostgreSQL
  - MinIO
  - Playwright
highlights:
  - Control de acceso por tipo, nivel y artículo individual.
  - Búsqueda que aplica las reglas de acceso antes de devolver resultados.
  - Ciclo de vida de artículos con versiones, publicación y archivo.
  - Edición y publicación separadas, con historial de versiones.
links:
  - label: Código fuente
    href: https://github.com/zchelalo/comledge
    kind: source
---

## Contexto

Comledge es una plataforma privada para organizar conocimiento dentro de una organización. Reúne artículos, clasificaciones, versiones, publicación, adjuntos, colecciones y administración de usuarios bajo un mismo sistema de permisos.

Construí Comledge como un monorepo Nx: una API en Go, una SPA en React y pruebas end-to-end con Playwright. El producto no tiene una URL pública de despliegue; el repositorio es público y este caso se apoya en el trabajo real y en un entorno local con datos de ejemplo.

## Problema

Cuando el conocimiento de una organización vive en documentos sueltos, aparecen tres problemas al mismo tiempo: no se sabe cuál es la versión vigente, no hay una forma consistente de encontrarla y no todos deberían ver lo mismo. Publicar un documento es fácil; gobernar quién lo lee, quién lo edita y qué versión está activa es el problema real.

## Enfoque

Modelé el artículo como una pieza de conocimiento con identidad, versiones y un estado de publicación. La clasificación por tipo y nivel define una primera frontera de acceso; el artículo puede añadir reglas propias.

La búsqueda y los listados no traen todo al cliente para filtrar después. La consulta SQL aplica las reglas de tipo y nivel, ordena y pagina por cursor; el servidor resuelve las reglas por artículo y descarta lo que el usuario no puede leer. Si los candidatos visibles no llenan la página, el caso de uso sigue avanzando dentro de un presupuesto de escaneo.

El trabajo incluyó autenticación, usuarios, roles y permisos, ciclo de vida de artículos, importación y exportación de Markdown, adjuntos privados, enlaces externos, colecciones con autoría y auditoría de acciones administrativas.

## Arquitectura

La API es un monolito modular en Go con módulos de `article`, `audit`, `auth` y `user`. La separación es interna: un solo despliegue, límites por dominio y acceso a datos encapsulado. La web usa React, Vite y TanStack Router; PostgreSQL conserva el modelo relacional y MinIO cubre el almacenamiento de archivos en desarrollo.

La paginación usa un cursor. En el orden por actualización, la clave combina `updated_at` e `id`; el segundo campo desempata artículos con la misma marca de tiempo y permite reanudar desde una posición estable. En los demás listados, el cursor se apoya en el `id`. Los adjuntos se guardan como objetos privados, con metadatos y reglas de acceso en la base de datos. Las exportaciones permiten obtener Markdown desde la interfaz y texto o PDF a través de HTTP.

## Decisiones

- **Monolito modular por alcance.** Elegí un monolito modular porque es una herramienta interna con un solo despliegue. Los límites por dominio permiten extraer una parte si hace falta, pero no lo presento como una separación automática.
- **Permisos antes de devolver la página.** La consulta filtra por reglas de tipo y nivel antes de paginar; la comprobación por artículo se hace en el servidor antes de responder. Así el cliente no recibe resultados que no puede leer y el filtro no se aplica sobre una página ya recortada.
- **Dos ejes de acceso.** Las reglas por tipo y nivel reducen configuración repetitiva; las reglas por artículo permiten excepciones concretas.
- **Roles y permisos directos.** Los roles agrupan capacidades, pero un usuario también puede recibir permisos globales específicos. La rotación de contraseña invalida tokens emitidos previamente mediante una versión de credencial.
- **Versión y publicación separadas.** Editar no equivale a publicar. El ciclo de vida conserva historial y permite archivar sin borrar el contenido.
- **Paginación por cursor.** La paginación por cursor permite continuar desde una clave de ordenación estable y reduce algunos problemas de la paginación por offset. Su comportamiento ante cambios depende del orden y de los campos que puedan modificarse: ordenar por `updated_at` e `id` evita empates, pero editar un artículo puede moverlo entre páginas.
- **Adjuntos privados.** Los archivos se guardan como objetos privados y sus permisos se resuelven con los mismos criterios que el artículo.
- **Auditoría de acciones.** Las operaciones administrativas dejan registro para poder reconstruir quién cambió qué.

## Resultados y estado

Comledge cubre autenticación, usuarios y permisos, artículos y versiones, publicación, importación Markdown, adjuntos, enlaces externos, búsqueda con ACL y auditoría. La administración de colecciones y la definición de permisos todavía no tienen una experiencia completa, y prefiero mostrarlo así en lugar de presentarlas como terminadas.

Para las capturas preparé un artículo de ejemplo, «Guía de incorporación al equipo», con secciones, una tabla y un enlace de recursos. El entorno es local y los datos son ficticios; no se publican nombres de organizaciones, contenido documental, endpoints internos ni direcciones de despliegue.
