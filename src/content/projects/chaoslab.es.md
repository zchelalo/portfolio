---
project: chaoslab
locale: es
title: ChaosLab
summary: CLI en Go para explorar carga HTTP local, concurrencia y límites de ejecución.
hook: Worker pool y pruebas en Go
role: Proyecto personal
period: '2026 — Actualidad'
status: Funcional
order: 4
featured: false
stack:
  - Go
  - HTTP
  - Concurrency
  - Testing
highlights:
  - Pool de workers acotado, configurable con `-workers` y limitado al número de solicitudes.
  - Cliente HTTP con timeout y redirects deshabilitados; límite de lectura de 1 MB cuando se mide el cuerpo.
  - Restricción deliberada a `127.0.0.1` y a un máximo de 20 solicitudes.
  - Ruta secuencial conservada como referencia para comparar.
---

## Contexto

ChaosLab es un laboratorio personal para aprender concurrencia en Go construyendo una herramienta de carga HTTP. El objetivo no es competir con un load tester comercial, sino entender el ciclo completo de una solicitud, los límites de recursos y las decisiones de cancelación que suelen quedar ocultas detrás de una interfaz.

El proyecto se desarrolla por niveles: primero una base secuencial medible, después concurrencia acotada, cancelación y métricas. La CLI ya ejecuta la carga con un pool de workers; la cancelación con contexto, los percentiles, un proxy local con inyección de fallos y una TUI son extensiones posteriores.

## Problema

Las herramientas de carga suelen mostrar un resultado sin explicar qué se está midiendo. Para aprender, necesitaba una CLI pequeña donde cada límite fuera explícito: cuántas solicitudes se aceptan, cuánto puede crecer una respuesta, qué ocurre con un timeout y cómo se distingue un error de transporte de un HTTP no exitoso.

También necesitaba una frontera de seguridad clara. Generar tráfico contra servicios de terceros sin autorización no es aceptable, así que la herramienta rechaza destinos que no sean locales.

## Enfoque

La CLI ejecuta solicitudes concurrentes con un pool de workers acotado. `-workers` fija el tamaño del pool (3 por defecto) y el generador lo limita al número de solicitudes, así que no se crean más goroutines de las necesarias. La ruta secuencial permanece en la capa de carga como referencia, pero la CLI usa la ruta concurrente.

La seguridad y la medición se diseñaron antes que la velocidad: el generador valida el destino, mientras que el cliente HTTP concentra el timeout, los redirects y la lectura opcional del cuerpo. La clasificación de resultados pertenece al dominio de carga.

## Arquitectura

La implementación usa la biblioteca estándar de Go. `cmd/main.go` parsea `-url`, `-requests` y `-workers`, construye el cliente y el generador, ejecuta `GenerateLoadConcurrent` y muestra un resumen. `internal/httpclient` encapsula el transporte; `internal/load` contiene la ejecución, la clasificación y la ruta secuencial; `internal/workerpool` implementa el pool acotado con `sync.WaitGroup`.

El cliente configura un timeout de dos segundos, deshabilita redirects y puede leer el cuerpo con un límite de 1 MB. La CLI actual ejecuta la ruta concurrente sin medir el cuerpo, así que el límite de lectura no se ejerce en esa ejecución; la categoría de respuestas incompletas solo puede contabilizar respuestas cuando se mide el cuerpo. El generador valida el esquema `http`, el host `127.0.0.1`, entre 1 y 20 solicitudes y limita el pool al total de solicitudes.

## Decisiones

- **Medir antes de optimizar.** La ejecución secuencial sigue disponible como línea base. Sin ella, comparar la concurrencia sería solo una impresión.
- **Límites visibles.** El máximo de solicitudes y la validación del destino son parte del contrato. El límite de lectura de 1 MB solo se aplica cuando la ejecución mide el cuerpo.
- **Fallar de forma explícita.** Una URL inválida, un esquema no permitido o un host externo se rechazan antes de enviar tráfico.
- **Clasificación útil.** El resumen separa respuestas exitosas, HTTP no exitosas y fallos de solicitud. La categoría de respuestas incompletas solo puede ser distinta de cero cuando la ejecución lee el cuerpo.
- **Concurrencia acotada.** Un pool fijo evita lanzar una goroutine por solicitud sin control; el tamaño se configura con `-workers` y nunca supera el total de solicitudes.
- **Tiempo agregado, no tiempo de pared.** `Total Elapsed Time` suma las duraciones individuales. Con solicitudes concurrentes, esa suma puede superar el tiempo de pared de la ejecución.
- **Pruebas con checkpoints.** Las pruebas del pool usan `testing/synctest` para bloquear tareas y contar cuántas arrancaron antes de liberarlas. El límite se comprueba con ese conteo; `synctest.Wait()` por sí solo no demuestra el tope.
- **Interfaz después de la corrección.** La TUI y el proxy quedan fuera hasta que el núcleo sea correcto y testeable.

## Resultados y estado

**Disponible hoy:** CLI con `-url`, `-requests` y `-workers`, ejecución concurrente con un pool de workers acotado, cliente HTTP acotado y resumen clasificado.

**Conceptual:** cancelación con contexto, percentiles, proxy de inyección de fallos y TUI. La terminal de esta página es una ilustración de salida, no una medición real.

La hoja de ruta sigue separada de lo que la CLI ya hace. La visibilidad pública del repositorio todavía no está confirmada, así que no la enlazo aquí.
