---
name: api-error-handling
description: Stable API error-handling conventions for this public portfolio site. Use whenever calling the public API, reading BaseVo, or handling a failed profile, contact, or project fetch.
---

# API error handling

Stable API-handling rules for `web-profolio`. Do not put version-specific endpoint contracts into this skill. Paths, request bodies, and VO field shapes belong in `README.md`, and `README.md` should be updated when they change.

## Client

- Public data is loaded with the Axios instance in `src/services/api.ts`. `baseURL` is `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/public`. Service paths are relative to that base.
- The client sends no auth header. This site has no session, login route, or 401/403 redirect. Do not add one.
- On HTTP 2xx, the response interceptor returns `response.data`. Callers receive that body, typed as `BaseVo<T>`, not the Axios response.
- The error interceptor does not turn a non-2xx body into a resolved `BaseVo`. It logs HTTP 500, then rejects the Axios error for every failed response, including 4xx. Callers do not read `error.response.data` today.

## BaseVo

`BaseVo<T>` is declared in `src/types/api.d.ts` as `SuccessVo<T> | FailVo`.

- Success is `isSuccess: true`, `code: 'OK'`, a `message`, and `data` set to `T`.
- Failure is `isSuccess: false`, a `code`, a `message`, and `data: null`.
- Narrow with `isSuccess` before reading `data`. Treat `data` as null on every failure.

A resolved `BaseVo` can already be a failure when the HTTP status was 2xx. A non-2xx status never arrives as `BaseVo` unless the caller builds one.

## How this site handles failure

- Profile reads in `src/services/myInfo.service.ts` go through `safeGet` (about, experience, skills, education, contact, avatar). `safeGet` catches any rejection and returns a synthetic `FailVo`: `code: 'UPSTREAM_UNAVAILABLE'`, `data: null`, and a client-side `message`. It does not read the backend body.
- Those screens branch on `isSuccess`. Failure is a fixed unavailable line, or the block is omitted. Contact and the header fall back to a default name and the local avatar. They do not show the backend `message`.
- Project list and detail call `api.get` directly. `src/features/projects/content/projects.content.ts` catches rejections and treats `!isSuccess` as an empty list or a missing detail. The detail route then uses `notFound()`.
- A `responseType: 'blob'` call (the resume helpers in `src/services/resume.service.ts`) resolves to a `Blob`, not a `BaseVo`.

Match these degradation paths when changing the same calls. Do not copy admin behavior this client does not have: no resolved business-4xx `BaseVo`, no `/login` redirect, no cooldown field, and no rule that UI copy must come from `message`.

## What does not belong here

- Endpoint paths, query params, request bodies, and VO field shapes. Document those in `README.md`.
- One-off copy, layout, or task scope.
- Admin-only flows (login, forgot-password, reset, delete-account, account email, hero-image upload). This public site does not implement them.
