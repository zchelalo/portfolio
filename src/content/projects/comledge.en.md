---
project: comledge
locale: en
title: Comledge
summary: A knowledge base with versioned articles, search and article-level access control.
hook: ACL-aware search and versioning
role: Backend and product
period: '2026 — Present'
status: Internal tool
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
  - Access control by type, level and individual article.
  - Search that applies access rules before returning results.
  - An article lifecycle with versions, publishing and archiving.
  - Editing and publishing are separate, with a version history.
links:
  - label: Source code
    href: https://github.com/zchelalo/comledge
    kind: source
---

## Context

Comledge is a private platform for organizing knowledge inside an organization. It brings articles, classifications, versions, publishing, attachments, collections and user administration under one permission system.

I built Comledge as an Nx monorepo: a Go API, a React SPA and an end-to-end Playwright suite. The product has no public deployment URL; the repository is public, and this case is based on the actual work and a local environment with example data.

## Problem

When organizational knowledge lives in loose documents, three problems appear at once: nobody knows which version is current, there is no consistent way to find it, and not everyone should see the same thing. Publishing a document is easy; governing who reads it, who edits it and which version is active is the real problem.

## Approach

I modeled an article as a piece of knowledge with identity, versions and a publication state. Classification by type and level defines a first access boundary; an article can add its own rules.

Search and listings do not fetch everything for the client to filter afterwards. The SQL query applies type and level rules, orders and paginates by cursor; the server resolves article-level rules and discards what the user cannot read. If visible candidates do not fill the page, the use case keeps scanning within a bounded budget.

The work covered authentication, users, roles and permissions, the article lifecycle, Markdown import and export, private attachments, external links, authored collections and auditing of administrative actions.

## Architecture

The API is a modular Go monolith with `article`, `audit`, `auth` and `user` modules. The separation is internal: one deployment, clear domain boundaries and encapsulated data access. The web app uses React, Vite and TanStack Router; PostgreSQL holds the relational model and MinIO provides file storage in development.

Pagination uses a cursor. When ordering by update time, the key combines `updated_at` and `id`; the second field breaks ties between articles with the same timestamp and lets a request resume from a stable position. Other listings use the `id` for the cursor. Attachments are stored as private objects, with metadata and access rules in the database. Exports provide Markdown from the interface and text or PDF over HTTP.

## Decisions

- **A modular monolith for the scope.** I chose a modular monolith because this is an internal tool with a single deployment. The domain boundaries allow extracting a part later, but I do not present that as automatic separation.
- **Permissions before returning the page.** The query filters by type and level rules before pagination; the article-level check runs on the server before responding. The client never receives results it cannot read, and the filter is not applied to a page that was already trimmed.
- **Two access axes.** Type and level rules reduce repeated configuration; article rules allow specific exceptions.
- **Roles and direct permissions.** Roles group capabilities, but a user can also receive specific global permissions. Password rotation invalidates previously issued tokens through a credential version.
- **Version and publication are separate.** Editing is not publishing. The lifecycle keeps history and allows archiving without deleting content.
- **Cursor pagination.** Cursor pagination resumes from a stable ordering key and avoids some problems of offset pagination. Its behavior under changes depends on the ordering and on which fields can change: ordering by `updated_at` and `id` breaks ties, but editing an article can move it between pages.
- **Private attachments.** Files are stored as private objects, and their permissions follow the same rules as the article.
- **Audited actions.** Administrative operations leave a record so it is possible to reconstruct who changed what.

## Outcomes and status

Comledge covers authentication, users and permissions, articles and versions, publishing, Markdown import, attachments, external links, ACL-aware search and auditing. Collection administration and permission definitions do not yet have a complete experience, and I prefer to show that instead of presenting them as finished.

For the screenshots I prepared an example article, “Team onboarding guide,” with sections, a table and a linked resource. The environment is local and the data is fictional; no organization names, document content, internal endpoints or deployment addresses are published.
