---
project: neuraclinic
locale: es
title: NeuraClinic
summary: Plataforma para psicólogos independientes que reúne agenda, expedientes clínicos, notas y evaluaciones.
hook: Servicios gRPC, outbox y archivos
role: Ingeniería de producto
period: '2026 — Actualidad'
status: En producción
order: 1
featured: true
stack:
  - Go
  - TypeScript
  - React
  - PostgreSQL
  - RabbitMQ
  - AWS
highlights:
  - Separación explícita entre la operación administrativa y el espacio clínico.
  - Servicios organizados por capacidad, con contratos gRPC y bases de datos propias.
  - Exportaciones de pacientes, notas y evaluaciones generadas en el servidor.
  - Gestión de archivos con metadatos en base de datos y URLs prefirmadas.
links:
  - label: Sitio público
    href: https://neuraclinic.app
    kind: live
---

## Contexto

NeuraClinic es un SaaS para psicólogos independientes. Reúne agenda, pacientes, expediente, notas clínicas, evaluaciones, archivos y reportes en un mismo recorrido. Está en producción y separa la administración de la plataforma del trabajo clínico.

## Problema

Un consultorio pequeño suele repartir su operación entre calendario, documentos, mensajería y hojas de cálculo. Cada herramienta conserva una parte del contexto y la sesión necesita todas. Esa fragmentación suma trabajo administrativo y rompe la continuidad entre una cita y la siguiente.

El reto no era solo agregar pantallas: había que modelar pacientes, citas, notas, evaluaciones y archivos sin perder trazabilidad, y separar lo que puede hacer un administrador de lo que corresponde a un psicólogo.

## Enfoque

Tomé el expediente del paciente como unidad central. La agenda prepara la sesión, las notas documentan lo ocurrido, las evaluaciones agregan seguimiento y los reportes permiten compartir información sin reconstruir el caso.

Diseñé y construí la aplicación y su landing. El trabajo incluyó el frontend clínico y administrativo, la integración con servicios backend, autenticación y autorización, gestión de archivos, exportaciones y la landing pública en Astro, con contenido en español e inglés.

## Arquitectura

El frontend usa React, TypeScript, TanStack Router y TanStack Query. La API se organiza alrededor de un gateway en Go y servicios para autenticación, facturación, expediente clínico, archivos, notificaciones y catálogos de ubicación. El servicio de usuarios usa TypeScript y Drizzle sobre PostgreSQL.

Elegí una arquitectura de microservicios para profundizar en los sistemas distribuidos y sus desafíos operativos. Un monolito habría sido suficiente para la demanda inicial; esta decisión me permitió trabajar con comunicación entre servicios, consistencia eventual y la posibilidad de desplegar servicios por separado. A cambio, aumentó la complejidad operativa. La arquitectura permite escalar cada servicio por separado, aunque todavía no he validado su comportamiento bajo cargas elevadas.

Los servicios se comunican por contratos gRPC definidos en protobuf y mantienen bases de datos independientes. Los contratos viven en un repositorio aparte y se validan con Buf: `buf lint` y `buf breaking` contra la rama principal antes de actualizar los servicios. Eso ordena el historial y detecta cambios incompatibles; no impide todos los fallos de integración. Cuando un cambio debe emitir un evento, guardo el cambio y el evento en la misma transacción local con el patrón outbox. Un relay publica los pendientes en RabbitMQ; si la publicación falla, el registro queda pendiente para el siguiente intento.

La creación de un adjunto muestra dónde están los límites. El servicio de archivos reserva la carga y devuelve una URL prefirmada. Al confirmar, escribe el estado del archivo y el evento en la misma transacción; el relay se encarga de publicarlo. Si el expediente falla después de reservar la carga, intenta marcar el adjunto como abandonado. La eliminación del objeto es un intento adicional, no una garantía: no hay una transacción distribuida ni un rollback entre servicios.

Los archivos combinan metadatos en PostgreSQL con almacenamiento compatible con S3 y URLs prefirmadas para carga y descarga.

## Decisiones

- **Límites por capacidad.** Separé autenticación, expediente, archivos y facturación en servicios con contratos gRPC y bases propias. La separación ofrece la posibilidad de desplegar y escalar cada parte por separado, pero añade operación, observabilidad y estados intermedios que un monolito no tendría.
- **Consistencia sin transacciones distribuidas.** Cada servicio conserva su base. Los eventos salen por outbox y los flujos entre servicios se compensan cuando un paso falla. No hay garantía de entrega exactly-once ni rollback global; hay estados explícitos y reintentos.
- **Autorización en dos niveles.** La interfaz protege la navegación, pero las decisiones de acceso también se validan en los servicios. Los flujos administrativos y clínicos usan guardas y permisos distintos.
- **Archivos fuera de la base de datos.** La base conserva metadatos y relaciones; el contenido binario vive en almacenamiento de objetos y se sirve mediante URLs temporales.
- **Reportes del lado del servidor.** Genero las exportaciones de pacientes, notas y evaluaciones en backend para que la pantalla, el PDF y el XLSX salgan del mismo modelo.
- **Catálogo de ubicaciones local.** Las sugerencias de direcciones usan catálogos importados, sin depender de un servicio de geocodificación en tiempo de ejecución.
- **Pruebas en varios anchos.** Valido las rutas públicas del frontend en 320, 768, 1024 y 1440 px para detectar desbordamientos y errores de carga.

## Resultados y estado

NeuraClinic está en producción en `neuraclinic.app`. La aplicación incluye agenda, gestión de pacientes, expediente, notas, evaluaciones y exportaciones. Las capturas de este caso provienen de un entorno local que intercepta la API con respuestas ficticias; no se publican datos clínicos reales ni métricas de negocio.

El siguiente paso es seguir trabajando en observabilidad y automatización operativa, pero esas capacidades todavía no forman parte de lo que presento aquí como terminado.
