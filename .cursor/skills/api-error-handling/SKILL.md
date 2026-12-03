---
name: api-error-handling
description: Stable API error-handling conventions for this public portfolio site. Use whenever calling the public API, reading BaseVo, or handling a failed profile, contact, or project fetch.
---

# API error handling

Stable API-handling rules for `web-profolio`. Do not put version-specific endpoint contracts into this skill. Paths, request bodies, and VO field shapes belong in `README.md`, and `README.md` should be updated when they change.

## Client

- Public data is loaded with the server `fetch` helper `apiGet` in `src/services/api.ts`. The origin is `process.env.API_BASE_URL`, falling back to `process.env.NEXT_PUBLIC_API_BASE_URL` when the server variable is unset. The helper appends `/api/v1/public`. Service paths are relative to that base.
- Requests run on the server. `apiGet` calls `connection()` before any network I/O, so a prerender cannot perform the GET. Do not call this helper from a Client Component.
- The client sends no auth header. This site has no session, login route, or 401/403 redirect. Do not add one.
- Each GET tries the request, then retries twice on a network failure, timeout, HTTP 408, HTTP 429, or HTTP 5xx. The delay before those retries is 200ms, then 400ms. Other 4xx responses are not retried. Each attempt times out after 10 seconds.
- On HTTP 2xx, `apiGet` returns the JSON body, typed as `BaseVo<T>`. Callers do not receive a `Response`.
- A non-2xx response rejects with `PublicApiError`. The client logs HTTP 500, then rejects. It does not turn a non-2xx body into a resolved `BaseVo`, and callers do not read that body.
- `catch` blocks around `apiGet` must call `unstable_rethrow` before treating the error as an upstream failure. Swallowing a Next.js postpone, `notFound()`, or `redirect()` bakes the failure into the static shell.

## Rendering

- API-backed UI is an uncached Server Component inside `<Suspense>`. The fallback is part of the prerendered shell. The resolved section streams at request time. Do not wrap these reads in `use cache`, and do not set a route `revalidate` export to snapshot them at build.
- A failed read must render a visible unavailable state in that section. Do not `return null` for the whole section.

## BaseVo

`BaseVo<T>` is declared in `src/types/api.d.ts` as `SuccessVo<T> | FailVo`.

- Success is `isSuccess: true`, `code: 'OK'`, a `message`, and `data` set to `T`.
- Failure is `isSuccess: false`, a `code`, a `message`, and `data: null`.
- Narrow with `isSuccess` before reading `data`. Treat `data` as null on every failure.

A resolved `BaseVo` can already be a failure when the HTTP status was 2xx. A non-2xx status never arrives as `BaseVo` unless the caller builds one.

## How this site handles failure

- Profile reads in `src/services/myInfo.service.ts` go through `safeGet` (about, experience, skills, education, contact, avatar). `safeGet` catches any rejection and returns a synthetic `FailVo`: `code: 'UPSTREAM_UNAVAILABLE'`, `data: null`, and a client-side `message`. It does not read the backend body.
- Those screens branch on `isSuccess`. Failure is a fixed unavailable line. Contact keeps the static pitch and replaces the link row with that line. The header falls back to a default name and the local avatar. They do not show the backend `message`.
- Project list and detail call `apiGet` directly. `src/features/projects/content/projects.content.ts` catches rejections. A failed list or a `!isSuccess` list is `unavailable`, and the section shows the unavailable line. A successful empty list stays empty. Detail treats HTTP 404 and a `!isSuccess` body as missing, and the route uses `notFound()`. Any other rejection, after retries, is an unavailable state on the detail page.

Match these degradation paths when changing the same calls. Do not copy admin behavior this client does not have: no resolved business-4xx `BaseVo`, no `/login` redirect, no cooldown field, and no rule that UI copy must come from `message`.

## What does not belong here

- Endpoint paths, query params, request bodies, and VO field shapes. Document those in `README.md`.
- One-off copy, layout, or task scope.
- Admin-only flows (login, forgot-password, reset, delete-account, account email, hero-image upload). This public site does not implement them.
