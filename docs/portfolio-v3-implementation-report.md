# Informe de implementación V3

Rama: `feature/portfolio-v3-visual-refinement`, creada desde el árbol V2 sin confirmar sobre
`4873359`. No se hizo commit, push ni despliegue.

## Decisiones de diseño

1. **Héroe con identidad y firma técnica.** El nombre sigue siendo el H1, pero comparte
   composición con el retrato (272 px en escritorio, 88 px en móvil) y una fila corta
   `Go · AWS · PostgreSQL`. Se retiraron el eslogan y las métricas. En móvil el retrato
   acompaña al nombre en la primera fila y el cuerpo ocupa todo el ancho.
2. **Proyectos como material, no como texto.** NeuraClinic es un destacado 7/5 con captura;
   Comledge, Cestia y ChaosLab son tarjetas con media 16:10 y un gancho técnico. El índice
   usa una cuadrícula 2×2 con el mismo lenguaje visual, sin repetir la composición exacta de
   la portada. Las capturas van dentro de un marco neutro oscuro para contener el blanco de
   las aplicaciones sin alterar sus colores.
3. **Captura de NeuraClinic.** Se compararon `agenda.png` y `record.png`. La agenda, aunque
   reconocible, aparecía como una cuadrícula vacía a tamaño de preview; el expediente tiene
   contenido legible y comunica mejor el producto. Se eligió `record.png` para portada, índice
   y cabecera del caso.
4. **Casos con una figura técnica.** Cada caso incorpora una figura HTML/CSS: arquitectura y
   flujo de adjunto (NeuraClinic), permisos y ciclo de vida (Comledge), compra con
   idempotencia (Cestia) y ruta de ejecución (ChaosLab). Se validaron contra documentación y
   pruebas locales; se evitó SVG-imagen, Mermaid en runtime y diagramas decorativos.
5. **Autoría sin etiquetas.** Se eliminaron «Mi aportación» / «My contribution» de portada,
   índice y fichas. La prosa sigue en primera persona y el campo `role` se conserva donde
   aclara responsabilidad. Se retiró `contribution` del esquema y del validador; se añadió
   `hook` obligatorio.
6. **Experiencia y tecnologías.** La cronología pasa a línea vertical con marcador actual y
   dos columnas (metadatos / contenido). Las tecnologías pasan a una caja de herramientas con
   dos grupos primarios y tres secundarios; los elementos son texto, no botones. Educación y
   certificación mantienen sus enlaces verificados. Contacto es una sola superficie de cierre.
7. **Movimiento siempre activo.** El guion de `chelalo_` vuelve con un ciclo de 1,3 s y el
   retrato recupera la inclinación de 2° que se endereza al pasar el puntero; los puntos de la
   esquina quedan fijos como retícula recta y coinciden cuando el marco se endereza. No hay panel ni
   control manual de movimiento: el propietario pidió dejarlo siempre activo. La preferencia
   `prefers-reduced-motion` del sistema sigue prevaleciendo (cursor estático y línea completa).
   Sin JavaScript el cursor queda estático; el tema se oculta porque no podría cambiarse.

### Tradeoffs considerados

| Decisión | Alternativa descartada | Motivo |
|---|---|---|
| Tarjetas visuales para los tres proyectos secundarios | Filas de texto con captura pequeña | Las filas no daban interés visual ni paralelismo; se mantuvo el texto breve para no convertirlas en fichas largas. |
| Cursor continuo con control de movimiento | Revelados al hacer scroll | Los reveals comprometen LCP, contraste durante la animación y visibilidad sin JS. El cursor aporta firma sin ocultar contenido. |
| Figuras HTML/CSS | Diagramas como imagen o SVG complejo | Reflujo en móvil, texto seleccionable y equivalente textual; además se revisan contra la implementación. |

## Archivos principales

- **Estilos:** `tokens.css` (paletas V3), `base.css`, `components.css`, `header.css` (nuevo),
  `motion.css`, `prose.css`, `gallery.css`.
- **Layout:** `Header.astro`, `ThemeToggle.astro`, `Footer.astro`. El panel de apariencia se retiró en los ajustes posteriores.
- **Portada:** `Hero.astro`, `SelectedWork.astro`, `ExperienceTimeline.astro`,
  `Capabilities.astro`, `Education.astro`, `Contact.astro`, `index.astro`.
- **Proyectos:** `ProjectFeature.astro`, `ProjectPreview.astro` (nuevo),
  `ProjectHeader.astro`, `ProjectFigure.astro` (nuevo), `ProjectDiagram.astro` (nuevo),
  `figures/*.astro` (cuatro diagramas), `Gallery.astro`, `TerminalDemo.astro`.
- **Datos y contenido:** `content.config.ts`, ocho Markdown, `i18n/ui.ts`, `galleries.ts`,
  `skills.ts`, `experience.ts`, `education.ts`, `validate-content.mjs`.
- **Pruebas:** `home.spec.ts`, `projects.spec.ts`, `a11y-seo.spec.ts`.
- **Documentación:** este informe, `content-notes.md`, `README.md`.

Se eliminaron `ProjectRow.astro` y las referencias a `contribution`. Se añadió
`@fontsource/ubuntu-mono`; el resto de dependencias no cambió.

## Validación ejecutada

| Comprobación | Resultado |
|---|---|
| `pnpm run validate` | 8 casos, 4 proyectos |
| `pnpm run check` | 0 errores, 0 avisos, 0 sugerencias |
| `pnpm run build` | 14 páginas estáticas |
| `pnpm run test:e2e` | **110 correctas, 8 omitidas por configuración, 0 fallos** |
| Matriz 320/390/768/1024/1440/1920, dos temas, ES/EN | 144 combinaciones, 0 desbordamientos, 0 respuestas inesperadas |
| ChaosLab (`go test ./...`) | `cmd`, `httpclient`, `load` y `workerpool` correctos |
| CV regenerado | 2 páginas en ES/EN; orden NeuraClinic, Comledge, Cestia verificado con Ghostscript |
| Axe (WCAG 2.0/2.1/2.2 A y AA) | **0 violaciones en 48 casos** (8 rutas × 2 temas × 1440/390/320) |
| Sin JavaScript | Contenido, menú nativo, galería y línea completa; tema oculto; cursor estático |
| Cursor | Un solo `_`, `brand-blink` 1,3 s, geometría constante, `aria-label="chelalo"` |
| Retrato | `rotate(2deg)` en reposo; enderezado con el puntero; sin desplazamiento de layout |
| Experiencia | Línea pintada según el desplazamiento; completa con movimiento reducido |

### Lighthouse móvil local (13.0.0, simulado, tres corridas)

| Ruta | Rendimiento | LCP | CLS | TBT | Peso |
|---|---|---|---|---|---|
| Portada ES | **98** | 2,10 s | 0,0007 | 0 ms | 238 KB |
| NeuraClinic ES | **98** | 1,95 s | 0–0,0002 | 0 ms | 217 KB |

Línea base V2: portada 97–98 con LCP 2,10–2,25 s y 223 KB; NeuraClinic 98 con 2,10 s. Tras
retirar el panel de apariencia, la portada queda en 98 con 2,10 s y NeuraClinic en 98 con
1,95 s. La precarga de Ubuntu regular y la prioridad baja de los medios no-LCP habían
reducido el LCP desde 2,55 s en la primera iteración. Son datos de laboratorio; no se midió
INP ni datos de campo.

## Revisión visual

Se capturaron 60 imágenes en un directorio temporal fuera del repositorio: portada, índice y los cuatro
casos, ES/EN, claro/oscuro, 1440×900 y 390×844, más 1920, 1024, 768, 320 y el retrato con
hover. Se revisaron
además capturas completas de portada y de cada caso. Comparaciones clave:

- Línea base: `es-1440-dark.png`, del directorio temporal de auditoría (solo NeuraClinic
  con imagen, filas de texto para el resto).
- Después: `home-es-1440-dark.png` y `home-es-full-1440-light.png`, del directorio temporal
  de evidencia (cuatro proyectos con media, destacado y tres tarjetas).
- Detalle: `neuraclinic-es-1440-dark.png`, del mismo directorio (expediente + figura).

Los artefactos viven fuera del repositorio; no se versionan capturas ni informes de navegador.

## Ajustes posteriores del propietario

Después de la primera entrega se aplicaron siete cambios, ya reflejados arriba:

1. Se retiró el panel «Apariencia» y el control de movimiento; queda solo el icono de tema.
   Las animaciones están siempre activas salvo `prefers-reduced-motion`.
2. El retrato vuelve a inclinarse 2° y se endereza al pasar el puntero (solo con hover). El
   hover escala 1,034 para conservar la caja rotada y evitar que la foto parezca encogerse.
   Los puntos son una retícula estática detrás del retrato: se ven desalineados mientras la
   foto está inclinada y coinciden cuando el hover la endereza.
3. La línea de experiencia se pinta conforme se desplaza la página; con movimiento reducido
   se muestra completa.
4. El bloque de contacto redujo su padding interno y el espacio entre titular, correo y
   enlaces.
5. NeuraClinic pasa a «En producción» / «In production»: el propietario confirmó que toda la
   aplicación está desplegada. Las capturas conservan la nota de datos ficticios.
6. La línea de experiencia empieza en el centro del primer marcador, no por encima de él.
7. ChaosLab documenta la ejecución concurrente con `-workers` y el CV prioriza NeuraClinic,
   Comledge y Cestia. `go test ./...` pasa en el checkout de ChaosLab.

Validación de estos ajustes: `check`, `build` y **110 pruebas** correctas; axe 0 violaciones
en 48 casos; matriz de 144 combinaciones sin desbordamiento; Lighthouse portada 98 / LCP
2,10 s y NeuraClinic 98 / LCP 1,95 s.

## Límites y pendientes

- **NeuraClinic:** el propietario confirmó que toda la aplicación está en producción; el
  estado público dice «En producción» / «In production». Las capturas siguen proviniendo de
  un entorno local con respuestas ficticias y no se publican métricas ni datos reales.
- **ChaosLab:** la CLI ejecuta solicitudes concurrentes con un pool acotado (`-workers`, 3 por
  defecto) y las pruebas pasan; la ruta secuencial queda como referencia. La visibilidad del
  repositorio sigue sin confirmar y no se enlaza.
- **Autoría:** los textos parten del contenido ya publicado. Si alguna parte fue trabajo de
  equipo, conviene ajustar la redacción en primera persona.
- **Artículos:** no se activó la sección; no hay una pieza revisada.
- **Nombres de empresas:** se mantienen los descriptores por instrucción del propietario.
- **Datos de las figuras:** se contrastaron con documentación y pruebas locales, pero no se
  ejecutaron los flujos completos de las aplicaciones.
- **Contacto:** la disponibilidad se mantiene solo en el héroe y refleja la confirmación del
  propietario; no se añadió formulario ni backend.
