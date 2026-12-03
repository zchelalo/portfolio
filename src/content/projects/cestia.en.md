---
project: cestia
locale: en
title: Cestia
summary: An app for tracking personal and shared purchases, with lists, groups and activity history.
hook: Idempotency and version checks
role: Backend and product
period: '2026 — Present'
status: In production
order: 3
featured: false
stack:
  - Go
  - React
  - TypeScript
  - PostgreSQL
  - sqlc
  - Terraform
highlights:
  - Real purchases with purchaser, payer and item context.
  - Groups and invitations without debts, balances or settlements.
  - Idempotency and version checks for purchases, corrections and reversals.
  - An activity history that shows who did what.
links:
  - label: Application
    href: https://cestia.chelalo.me
    kind: live
  - label: Source code
    href: https://github.com/zchelalo/cestia
    kind: source
---

## Context

Cestia is an app for personal and shared purchases. It lets people create lists, organize them into groups, invite others, record the actual price of each item, note who bought and who paid, and review a history of contributions.

The product starts from a deliberate decision: **it does not calculate debts, balances, splits or settlements**. It records real expenses and their context; it does not turn a shared purchase into an amount owed.

## Problem

Purchases in a household or a group often end up in a message thread. It becomes unclear what is still missing, what it actually cost and who covered each payment. Shared-expense apps tend to assume that the goal is to split a debt, adding a calculation layer that not every group needs.

Cestia separates two questions: what was bought, and who contributed the money. The group keeps useful information without being forced into a settlement policy.

## Approach

The model revolves around lists and items. A personal list can belong to a group; members receive invitations and participate according to their access. Each item records a purchase with actual unit price, quantity, purchaser, payer and date.

Purchases can be corrected or reversed without erasing the trail. That decision forces every operation to be treated as an auditable event rather than a simple row update.

There are two different problems here. A retry is the same operation sent again, for example after losing the response; an idempotency key lets the API return the stored result without recording the purchase twice. A version conflict is a different operation based on stale data: if two people edit the same item, the second one sends the previous version and receives a conflict instead of overwriting. The examples are illustrative.

## Architecture

Cestia is an Nx monorepo with a Go API and a React and TypeScript SPA. PostgreSQL holds the model and sqlc generates the queries. Production runs on Lightsail with PostgreSQL on an attached disk, S3 backups, SES email and deployments through GitHub Actions with OIDC. The code is available on GitHub.

## Decisions

- **Explicit money domain.** I validate and normalize prices before storing them; arbitrary strings are never treated as money.
- **Idempotency.** Recording, correcting or reversing a purchase requires a key. The key is stored with the operation, the resource and a fingerprint of the payload inside the same transaction. An identical retry can return the stored response; a key reused with different data returns a conflict. The idempotency window is 30 days.
- **Version checks.** Recording a purchase checks the item's version; correcting or reversing checks the purchase's version. If it does not match, the operation returns a conflict instead of overwriting recent work.
- **History as part of the model.** Actions are recorded as activity with actor, context and payload. Traceability is not reconstructed later.
- **No balances.** There is no debt table or settlement calculation. History shows contributions, not obligations.
- **Desktop and mobile tests.** Playwright walks through sign-up, email verification, purchases and groups in both layouts.

## Outcomes and status

Cestia is deployed at `cestia.chelalo.me`. It includes verified accounts, personal lists, groups, invitations, purchase recording and correction, expenses and history. The screenshots in this case come from the application running in a local environment with fictional accounts and data; no real production data is published.

The product keeps growing. Purchases, permissions and history are already in production, and the next improvements build on that same model.
