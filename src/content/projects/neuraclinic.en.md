---
project: neuraclinic
locale: en
title: NeuraClinic
summary: A platform for independent psychologists, bringing scheduling, clinical records, notes and assessments together.
hook: gRPC services, outbox and files
role: Product engineering
period: '2026 — Present'
status: In production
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
  - A clear separation between administrative operations and the clinical workspace.
  - Services organized by capability, with gRPC contracts and dedicated databases.
  - Patient, note and assessment exports generated on the server.
  - File management with database metadata and pre-signed URLs.
links:
  - label: Public site
    href: https://neuraclinic.app
    kind: live
---

## Context

NeuraClinic is a SaaS product for independent psychologists. It brings scheduling, patients, clinical records, notes, assessments, files and reports into one workflow. It is in production and separates platform administration from clinical work.

## Problem

A small practice often spreads its operation across a calendar, documents, messaging and spreadsheets. Each tool keeps part of the context, but a session needs all of it. That fragmentation adds administrative work and breaks continuity between appointments.

The challenge was not just adding screens. The product needed a reliable model for patients, appointments, notes, assessments and files without losing traceability, plus a clear boundary between what an administrator can do and what belongs to a psychologist.

## Approach

I treated the patient record as the product's central unit. Scheduling prepares the session, notes document what happened, assessments add follow-up, and reports share information without rebuilding the case from scratch.

I designed and built the application and its landing. The work covered the clinical and administrative frontend, backend service integration, authentication and authorization, file management, exports and the public landing in Astro, with content in Spanish and English.

## Architecture

The frontend uses React, TypeScript, TanStack Router and TanStack Query. The API is organized around a Go gateway and services for authentication, billing, clinical records, files, notifications and location catalogs. The users service uses TypeScript and Drizzle on PostgreSQL.

I chose a microservices architecture to deepen my understanding of distributed systems and their operational challenges. A monolith would have been sufficient for the initial demand, but this decision gave me hands-on experience with inter-service communication, eventual consistency, and the possibility of deploying services independently. The trade-off was greater operational complexity. The architecture allows services to scale independently, although I have not yet validated its behavior under high load.

Services communicate through protobuf-defined gRPC contracts and keep independent databases. The contracts live in a separate repository and are checked with Buf: `buf lint` and `buf breaking` against the main branch before services are updated. That keeps the history ordered and catches incompatible changes; it does not prevent every integration failure. When a change needs to emit an event, I store the change and the event in the same local transaction using the outbox pattern. A relay publishes pending records to RabbitMQ; if publication fails, the record stays pending for the next attempt.

The attachment flow shows where the boundaries are. The file service reserves the upload and returns a pre-signed URL. On confirmation, it writes the file status and the event in the same transaction; the relay publishes them afterwards. If the records service fails after reserving the upload, it attempts to mark the attachment as abandoned. Deleting the object is an additional attempt, not a guarantee: there is no distributed transaction or cross-service rollback.

Files combine PostgreSQL metadata with S3-compatible storage and pre-signed upload and download URLs.

## Decisions

- **Capability-based boundaries.** I separated authentication, records, files and billing into services with gRPC contracts and their own databases. That offers the ability to deploy and scale each part separately, but adds operations, observability and intermediate states a monolith would not have.
- **Consistency without distributed transactions.** Each service keeps its own database. Events leave through the outbox, and cross-service flows are compensated when a step fails. There is no exactly-once delivery guarantee or global rollback; there are explicit states and retries.
- **Two layers of authorization.** The interface protects navigation, but access decisions are also enforced in the services. Administrative and clinical flows use distinct guards and permissions.
- **Files outside the database.** The database stores metadata and relationships; binary content lives in object storage and is served through temporary URLs.
- **Server-side reports.** I generate patient, note and assessment exports in the backend so the screen, PDF and XLSX share the same model.
- **A local location catalog.** Address suggestions use imported catalogs instead of depending on a geocoding service at runtime.
- **Tests across viewports.** I check the public frontend routes at 320, 768, 1024 and 1440 px to catch overflow and load errors.

## Outcomes and status

NeuraClinic is in production at `neuraclinic.app`. The application includes scheduling, patient management, records, notes, assessments and exports. The screenshots in this case come from a local environment that intercepts the API with fictional responses; no real clinical data or business metrics are published.

The next step is to keep working on observability and operational automation, but those capabilities are not part of what I present here as finished.
