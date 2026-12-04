---
project: chaoslab
locale: en
title: ChaosLab
summary: A Go CLI for exploring local HTTP load, concurrency and execution limits.
hook: Worker pool and Go testing
role: Personal project
period: '2026 — Present'
status: Working
order: 4
featured: false
stack:
  - Go
  - HTTP
  - Concurrency
  - Testing
highlights:
  - A bounded worker pool, configurable with `-workers` and capped at the request count.
  - HTTP client with a timeout and redirects disabled; a 1 MB read limit when the body is measured.
  - A deliberate restriction to `127.0.0.1` and at most 20 requests.
  - The sequential route kept as a reference for comparison.
---

## Context

ChaosLab is a personal lab for learning Go concurrency by building an HTTP load tool. The goal is not to compete with a commercial load tester, but to understand the full request lifecycle, resource limits and cancellation decisions that are often hidden behind an interface.

The project grows in levels: a measurable sequential baseline first, then bounded concurrency, cancellation and metrics. The CLI now runs the load with a worker pool; context cancellation, percentiles, a local fault-injection proxy and a TUI are later extensions.

## Problem

Load tools often show a result without explaining what is being measured. To learn, I needed a small CLI where every limit was explicit: how many requests are accepted, how large a response can grow, what happens on a timeout, and how a transport error differs from an unsuccessful HTTP response.

I also needed a clear safety boundary. Generating traffic against third-party services without authorization is not acceptable, so the tool rejects destinations that are not local.

## Approach

The CLI runs concurrent requests with a bounded worker pool. `-workers` sets the pool size (3 by default), and the generator caps it at the request count, so it never creates more goroutines than needed. The sequential route remains in the load layer as a reference, but the CLI uses the concurrent path.

Safety and measurement were designed before speed: the generator validates the destination, while the HTTP client owns the timeout, redirects and optional body reads. Result classification belongs to the load domain.

## Architecture

The implementation uses the Go standard library. `cmd/main.go` parses `-url`, `-requests` and `-workers`, builds the client and generator, runs `GenerateLoadConcurrent` and prints a summary. `internal/httpclient` encapsulates the transport; `internal/load` contains execution, classification and the sequential reference route; `internal/workerpool` implements the bounded pool with `sync.WaitGroup`.

The client sets a two-second timeout, disables redirects and can read the body with a 1 MB limit. The current CLI runs the concurrent path without measuring the body, so that read limit is not exercised in this run; the incomplete-response category can only count responses when the body is measured. The generator validates the `http` scheme, a `127.0.0.1` host, a request count between 1 and 20, and caps the pool at the request count.

## Decisions

- **Measure before optimizing.** The sequential route remains available as the baseline. Without it, comparing concurrency would be only an impression.
- **Visible limits.** The request maximum and destination validation are part of the contract. The 1 MB read limit applies only when the run measures the body.
- **Fail explicitly.** An invalid URL, a disallowed scheme or an external host is rejected before any traffic is sent.
- **Useful classification.** The summary separates successful responses, unsuccessful HTTP responses and request failures. The incomplete-response category can only be non-zero when the run reads the body.
- **Bounded concurrency.** A fixed pool avoids spawning one uncontrolled goroutine per request; its size is set with `-workers` and never exceeds the request count.
- **Aggregate time, not wall time.** `Total Elapsed Time` sums individual durations. With concurrent requests, that sum can exceed the wall-clock duration of the run.
- **Tests with checkpoints.** The pool tests use `testing/synctest` to block tasks and count how many started before releasing them. The bound is checked with that count; `synctest.Wait()` alone does not prove the limit.
- **Interface after correctness.** The TUI and proxy wait until the core is correct and testable.

## Outcomes and status

**Available today:** a CLI with `-url`, `-requests` and `-workers`, concurrent execution with a bounded worker pool, a bounded HTTP client and a classified summary.

**Conceptual:** context cancellation, percentiles, a fault-injection proxy and a TUI. The terminal on this page is an output illustration, not a real measurement.

The roadmap stays separate from what the CLI already does. The repository's public visibility is not confirmed yet, so I do not link it here.
