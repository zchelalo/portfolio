# Notas editoriales

Registro de hechos confirmados, sustituciones deliberadas y textos que no deben publicarse
sin una nueva confirmación del propietario.

## Nombres de empresas

Instrucción vigente del propietario: **no publicar nombres de empresas privadas**. En
`src/data/experience.ts` se usan descriptores (`Software empresarial`, `Servicios
tecnológicos`, `Desarrollo de software`) en lugar de los nombres legales. Cargo, fechas,
contexto y aportaciones se conservan. Restaurar un nombre requiere autorización escrita y
actualizar a la vez `scripts/validate-content.mjs`.

## Puesto actual

Periodo confirmado: diciembre de 2025 — actualidad. Cargo confirmado: Líder Técnico.
Equipo actual: cuatro personas; llegó a seis. Apoyo temporal a la organización y las prácticas
de Scrum de un equipo de diseño de seis personas.

Stack confirmado: C# y React en la mayoría de los proyectos; Go y React en algunos; Nx en
herramientas internas como Comledge. También forma parte del puesto la migración a Go y React
de un producto de control de asistencia que ya se vende a otras empresas.

Hechos publicados, confirmados como entregados o aplicados:

- Formatos de comentarios y documentación de tareas.
- Flujo de Git para orden del repositorio y trabajo en equipo.
- Scripts y orden de ejecución para la persona encargada de los despliegues.
- Orientación al equipo para mejorar su trabajo con Claude, adaptando prácticas del flujo
  con OpenCode.
- Corrección de procedimientos almacenados antiguos: de varias horas a unos minutos con los
  mismos datos y filtros.
- Normalización de secciones de contabilidad y facturación para reducir duplicación.
- Entrega en equipo de un flujo de firma documental con aceptación/rechazo y autorizaciones,
  además de ECO y BOM.
- Implementación de un flujo dinámico de procesos industriales con inspección de calidad y
  retrabajo.
- Migración en curso de un producto de control de asistencia a Go y React.

No se publica la propuesta de CI/CD como entregada: todavía no tiene avance. No se publican
nombres de clientes ni detalles de los repositorios privados de firma y procesos industriales.
Tampoco proyectos internos, URLs administrativas ni cifras financieras.

## Disponibilidad

Confirmado: actualmente tiene un puesto fijo, escucha propuestas de empleo o de trabajo
independiente y puede reubicarse. La ubicación pública se limita a México; no se publica
ciudad ni estado.

## Certificación

AWS Certified Cloud Practitioner verificada en el enlace público del CV el 1 de diciembre de
2026: emitida el 15 de julio de 2025 y con vencimiento el 15 de julio de 2028, a nombre de
Eduardo Antonio Saavedra Quijada. El sitio publica solo el nombre de la credencial,
Amazon Web Services, las fechas y el enlace. No se publican otros datos personales de la
credencial ni se implican certificaciones adicionales.

## Formación

Fechas confirmadas: las del portafolio anterior.

- Universidad Tecnológica de Nogales: 2021–2025.
- CECyTES: 2018–2021.

## Afirmaciones por confirmar

- NeuraClinic: el propietario confirmó el 2 de diciembre de 2026 que **toda la aplicación
  está en producción**; el estado público dice «En producción» / «In production». Las
  capturas del caso siguen siendo de un entorno local con API ficticia, y no se publican
  métricas de negocio ni datos clínicos reales.
- Aportación individual: los textos de los casos están en primera persona y se derivan del
  contenido ya publicado. Si alguna parte fue trabajo de equipo, ajustar la redacción.
- ChaosLab: la visibilidad del repositorio sigue sin confirmar; no se enlaza. La CLI ejecuta
  solicitudes concurrentes con un pool acotado, configurable con `-workers` (3 por defecto) y
  limitado al número de solicitudes. `go test ./...` pasa en el checkout local. La ruta
  secuencial permanece en la capa de carga como referencia.
- Artículos: no hay primera pieza revisada. No habilitar la sección ni la navegación.
- Comledge: el propietario autorizó el 2 de diciembre de 2026 enlazar su repositorio público
  (`https://github.com/zchelalo/comledge`) como código fuente. No hay URL de despliegue.
  El repositorio de Cestia también es público (`https://github.com/zchelalo/cestia`). La
  aplicación se dio de baja; el caso queda como proyecto archivado, solo con enlace al código.

## Decisiones visuales V3

- Las previews de proyecto usan capturas reales: expediente de NeuraClinic, biblioteca de
  Comledge y lista de Cestia. ChaosLab usa la terminal con la leyenda de ejemplo ilustrativo.
- Se retiró la etiqueta «Mi aportación» / «My contribution» de portada, índice y fichas. La
  responsabilidad se expresa en la prosa del caso y, cuando aporta, en el campo `role`.
- El retrato recupera la inclinación de 2° y se endereza al pasar el puntero. La línea de
  experiencia se pinta con el desplazamiento; sin movimiento reducido, la línea está
  completa. El contacto es más compacto.
- Los diagramas de los casos se construyen con HTML y CSS, sin imágenes ni librerías en
  tiempo de ejecución. NeuraClinic, Comledge y Cestia se contrastaron con documentación y
  pruebas locales; ChaosLab con la CLI y la capa de carga del checkout.
- No hay control manual de movimiento: el propietario pidió que las animaciones estén
  siempre activas. La preferencia `prefers-reduced-motion` del sistema sigue prevaleciendo:
  detiene el cursor y muestra la línea de experiencia completa. Sin JavaScript, el cursor
  queda estático y el selector de tema se oculta.

## Currículum

Orden confirmado por el propietario: **NeuraClinic, Comledge, Cestia**. Los PDF de
`public/files/` se regeneran con `pnpm run build:cv` desde `scripts/cv/`. El CV mantiene los
nombres de empresas que ya publicaba; la política de anonimizar el sitio no se aplicó al CV
en este encargo.

Actualización del 3 de diciembre de 2026: ambos CV incluyen el equipo de cuatro personas
(anteriormente seis), los resultados de SQL, la normalización de contabilidad y facturación,
la entrega en equipo de firma/ECO/BOM, los flujos industriales y la migración en curso. El
stack del puesto es `C# · React · Go · SQL · Nx · Git`; se añadieron C#, Nx, SQL Server, RabbitMQ, sqlc y
Terraform al inventario del CV. Se regeneraron ambos PDF y se verificaron en dos páginas.

No se modificaron los nombres de empresas, el puesto concurrente, sus fechas, las
afirmaciones de cobertura o downtime, el primer lugar académico ni el póster
de COMIA. Confirmado por el propietario el 4 de diciembre de 2026:

- Los nombres de empresas se mantienen en los PDF públicos.
- El solapamiento con el puesto concurrente es correcto: trabajó en ambos lados al mismo tiempo.
- Las afirmaciones de cobertura, downtime, primer lugar académico y COMIA son correctas.
- Node.js y SQL Server se añaden al inventario web; también se usa PostgreSQL en el trabajo.

## ChaosLab

Estado verificado contra el checkout local en `fdff648`: la CLI ejecuta
`GenerateLoadConcurrent(false)`, por lo que no lee el cuerpo; el límite de 1 MB solo se aplica
cuando la medición del cuerpo está activa. La etiqueta del diagrama y la terminal se alinearon
con ese comportamiento, y la terminal compacta declara `-requests 5`.

## Pendientes antes de publicar

- Regenerar los PDF de `public/files/` con `pnpm run build:cv` si cambian las fechas o los
  datos de formación. Los CV actuales mantienen sus propios enlaces y contenido.
- Conservar el script y el inventario de capturas si se recapturan imágenes.
- Verificar en CloudFront el índice de directorios, el root object y la página 404 después
  del primer despliegue.
