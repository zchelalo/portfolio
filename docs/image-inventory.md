# Inventario de imágenes

Última actualización: noviembre 2026.

| Archivo público | Origen | Datos | Estado |
|---|---|---|---|
| `src/assets/profile.jpg` | Retrato del propietario | Personales, autorizados | Aprobado |
| `src/assets/projects/neuraclinic/record.png` | Captura local de NeuraClinic; API ficticia | Paciente ficticia | Aprobado |
| `src/assets/projects/neuraclinic/note.png` | Captura local de NeuraClinic; API ficticia | Nota ficticia | Aprobado |
| `src/assets/projects/neuraclinic/assessment.png` | Captura local de NeuraClinic; API ficticia | Evaluación ficticia | Aprobado |
| `src/assets/projects/neuraclinic/patients.png` | Captura local de NeuraClinic; API ficticia | Pacientes ficticios | Aprobado |
| `src/assets/projects/neuraclinic/agenda.png` | Captura local de NeuraClinic; API ficticia | Citas ficticias | Aprobado |
| `src/assets/projects/neuraclinic/agenda-mobile.png` | Captura local de NeuraClinic; API ficticia | Citas ficticias | Aprobado |
| `src/assets/projects/neuraclinic/landing.png` | Landing pública de NeuraClinic | Contenido público | Aprobado |
| `src/assets/projects/neuraclinic/landing-flow.png` | Landing pública de NeuraClinic | Contenido público | Aprobado |
| `src/assets/projects/neuraclinic/instruments.png` | Captura local de NeuraClinic; API ficticia | Instrumento ficticio | Aprobado |
| `src/assets/projects/neuraclinic/patients-mobile.png` | Captura local de NeuraClinic; API ficticia | Pacientes ficticios | Aprobado |
| `src/assets/projects/neuraclinic/record-mobile.png` | Captura local de NeuraClinic; API ficticia | Paciente ficticia | Aprobado |
| `src/assets/projects/neuraclinic/note-mobile.png` | Captura local de NeuraClinic; API ficticia | Nota ficticia | Aprobado |
| `src/assets/projects/comledge/home.png` | Entorno local de Comledge con seed de ejemplo | `admin@example.com` visible como ejemplo | Aprobado |
| `src/assets/projects/comledge/users.png` | Entorno local de Comledge con seed de ejemplo | Usuarios de ejemplo | Aprobado |
| `src/assets/projects/comledge/articles.png` | Entorno local de Comledge con datos de ejemplo | Artículos de ejemplo | Aprobado |
| `src/assets/projects/comledge/article.png` | Entorno local de Comledge con datos de ejemplo | Artículo «Guía de incorporación al equipo» | Aprobado |
| `src/assets/projects/comledge/article-content.png` | Entorno local de Comledge con datos de ejemplo | Artículo con tabla y recursos | Aprobado |
| `src/assets/projects/comledge/sections.png` | Entorno local de Comledge con datos de ejemplo | Sección Engineering | Aprobado |
| `src/assets/projects/comledge/roles.png` | Entorno local de Comledge con datos de ejemplo | Rol Editor | Aprobado |
| `src/assets/projects/comledge/article-types.png` | Entorno local de Comledge con datos de ejemplo | Tipo Guide | Aprobado |
| `src/assets/projects/comledge/home-mobile.png` | Entorno local de Comledge con datos de ejemplo | Artículos de ejemplo | Aprobado |
| `src/assets/projects/comledge/articles-mobile.png` | Entorno local de Comledge con datos de ejemplo | Artículos de ejemplo | Aprobado |
| `src/assets/projects/comledge/article-content-mobile.png` | Entorno local de Comledge con datos de ejemplo | Artículo de ejemplo | Aprobado |
| `src/assets/projects/comledge/sections-mobile.png` | Entorno local de Comledge con datos de ejemplo | Sección Engineering | Aprobado |
| `src/assets/projects/cestia/dashboard.png` | Cestia local; `scripts/capture-cestia.mjs` | Cuentas y gastos ficticios | Captura real local, aprobada |
| `src/assets/projects/cestia/group.png` | Cestia local; `scripts/capture-cestia.mjs` | Grupo «Casa Demo» | Captura real local, aprobada |
| `src/assets/projects/cestia/list.png` | Cestia local; `scripts/capture-cestia.mjs` | Lista y compras ficticias | Captura real local, aprobada |
| `src/assets/projects/cestia/purchase-dialog.png` | Cestia local; `scripts/capture-cestia.mjs` | Formulario con datos ficticios | Captura real local, aprobada |
| `src/assets/projects/cestia/members.png` | Cestia local; `scripts/capture-cestia.mjs` | Ana y Luis Demo | Captura real local, aprobada |
| `src/assets/projects/cestia/invitations.png` | Cestia local; `scripts/capture-cestia.mjs` | Invitación ficticia | Captura real local, aprobada |
| `src/assets/projects/cestia/expenses.png` | Cestia local; `scripts/capture-cestia.mjs` | Gastos ficticios | Captura real local, aprobada |
| `src/assets/projects/cestia/history.png` | Cestia local; `scripts/capture-cestia.mjs` | Historial ficticio | Captura real local, aprobada |
| `src/assets/projects/cestia/list-mobile.png` | Cestia local; `scripts/capture-cestia.mjs` | Lista ficticia en móvil | Captura real local, aprobada |
| `src/assets/projects/cestia/group-mobile.png` | Cestia local; `scripts/capture-cestia.mjs` | Grupo ficticio en móvil | Captura real local, aprobada |
| `src/assets/projects/cestia/expenses-mobile.png` | Cestia local; `scripts/capture-cestia.mjs` | Gastos ficticios en móvil | Captura real local, aprobada |
| `src/assets/projects/cestia/history-mobile.png` | Cestia local; `scripts/capture-cestia.mjs` | Historial ficticio en móvil | Captura real local, aprobada |
| `public/og-default.png` | Generado con `scripts/generate-og.mjs` | Ninguno | Generado |

## Notas

- El caso de NeuraClinic usa `record.png` (expediente con paciente ficticia) como imagen principal y abre la galería con la landing.
- Las capturas de NeuraClinic de la aplicación usan una API ficticia interceptada; la landing se capturó desde su implementación pública.
- Las capturas de Comledge provienen de un stack local aislado con PostgreSQL, MinIO y artículos de ejemplo creados para la revisión.
- Las capturas de Cestia se generaron contra un stack local aislado, con correo en Mailpit y datos ficticios; no son capturas de producción.
- No hay capturas de ChaosLab; la terminal es una ilustración de salida.
- Comledge no incluye enlace de despliegue; su repositorio público sí puede enlazarse.
- Antes de publicar, revisar píxeles, metadatos y texto visible de cada imagen.
- Las capturas originales no se guardan en el repositorio.
