# Felix Siu portfolio

Public Next.js site (`felix-siu-profolio`) for the homepage, project index, and project detail pages. Profile and project content comes from the public API. The current package version is `0.3.1`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set the API origin before expecting live content. Copy the same origin the site already uses in Vercel (scheme and host only, no `/api/v1/public` suffix):

```bash
API_BASE_URL=https://your-api-origin.example
```

`API_BASE_URL` is server-only. If it is unset, the fetch client falls back to `NEXT_PUBLIC_API_BASE_URL`, so an existing Vercel project keeps working until the server variable is added. After `API_BASE_URL` is set, remove `NEXT_PUBLIC_API_BASE_URL` so the origin is not shipped to the browser.

## Rendering

`next.config.ts` sets `cacheComponents: true`. On Next.js 16.2 that flag is Partial Prerendering: Next prerenders a static shell, and uncached work inside `<Suspense>` streams on each request. `partialPrefetching` is not enabled because it is not part of 16.2.

Public GETs go through `apiGet` in `src/services/api.ts`. That helper calls `connection()` before `fetch`, so the build does not call the API and a failed build-time response cannot be frozen into the HTML. The shell (layout, hero copy, section titles, Working Style, and the contact pitch) is prerendered with a light skeleton in each API hole. Do not wrap these reads in `use cache`.

`/projects/[slug]` does not export `generateStaticParams`. Under Cache Components that function must return at least one param, and filling it from the API would run during `next build`. Without it, params stay request-time data: the detail shell and skeleton are prerendered, and the article streams per visit. A missing project still uses `notFound()` inside that streamed boundary, which renders the not-found UI and adds `noindex`. The HTTP status stays 200 because the static shell is already sent.

## Fetch client and errors

- No auth header, session, or login redirect.
- HTTP 2xx resolves to the JSON body as `BaseVo<T>`.
- Any other status rejects with `PublicApiError`. HTTP 500 is logged. The response body is not read.
- The client retries twice after the first attempt when the failure is a network error, a timeout, HTTP 408, HTTP 429, or HTTP 5xx. The pause before those retries is 200ms, then 400ms. Other 4xx responses are not retried. Each attempt aborts after 10 seconds.
- Profile helpers (`about`, `workingExperiences`, `coreSkills`, `education`, `contact`, `avatar`) catch that rejection and return `FailVo` with `code: 'UPSTREAM_UNAVAILABLE'`. Screens branch on `isSuccess` and show a fixed unavailable line. They do not render the backend `message`.
- A failed contact read keeps the `#contact` card and replaces the link row with “Contact details are temporarily unavailable.” The header still falls back to the name `Siu Chi Fai` and `/images/avatar_felixsiu.jpeg`.
- A failed project list shows an unavailable line. A successful empty list stays an empty grid. Project detail uses `notFound()` for HTTP 404 and for a 2xx `isSuccess: false` body. Any other failure shows an unavailable state on the page.

There is no resume blob client. `src/services/resume.service.ts` was unused and has been removed.

## Public API

Base URL: `{API_BASE_URL}/api/v1/public`. The username segment is `felix`. Every response body uses `BaseVo<T>`:

| | |
| --- | --- |
| Success | `isSuccess: true`, `code: "OK"`, `message: string`, `data: T` |
| Failure | `isSuccess: false`, `code: string`, `message: string`, `data: null` |

| GET | `data` |
| --- | --- |
| `/felix/about` | `About[]` |
| `/felix/workingExperiences` | `WorkingExperience[]` |
| `/felix/coreSkills` | `CoreSkill[]` |
| `/felix/education` | `Education[]` (helper only; no screen reads it yet) |
| `/felix/contact` | `Contact` |
| `/felix/avatar` | `AvatarVo` |
| `/felix/projects?featured=true\|false` | `ProjectListResponse[]` |
| `/felix/projects/{slug}` | `ProjectDetailResponse` |

`About`: `id`, `paragraph`, `createTime`, `updateTIme`.

`CoreSkill`: `id`, `summary`, `details` (comma-separated labels), `createTime`, `updateTime`.

`WorkingExperience`: `id`, `startDate`, `endDate` (null means the current role), `jobTitle`, `company`, `location`, `createTime`, `updateTime`, `keyResponsibilities[]` of `{ id, workingId, title, responsibility }`. The homepage shows the first three roles and the first responsibility as the highlight.

`Education`: `id`, `startDate`, `endDate`, `institution`, `degree`, `major`, `location`.

`Contact`: `displayName`, `title`, `email`, `phone`, `address`, `socialLinks` (`github` and `linkedin`, or null). The header shows phone and email when the value is non-empty. The contact card shows email, LinkedIn, and GitHub when the value is non-empty. `title` and `address` are not rendered. There is no `publicMap` filter.

`AvatarVo`: `{ url }`.

`ProjectImageVo`: `{ url, caption }`. A missing or blank `heroImage.url` uses `/images/project-placeholder-image.jpg` with alt text `Just a Cat`. A non-empty caption is the image alt, and the detail page also prints it under the image.

`ProjectListResponse`: `slug`, `sortOrder`, `name`, `value`, `summary`, `stacks` (pre-sorted string list, mapped to `stack` in the UI), `featured`, optional `heroImage`, `createTime`, `updateTime`.

`ProjectDetailResponse` adds optional `role`, `duration`, `challenge`, `solution`, `impact`, `liveUrl`, and `repoUrl`. Empty challenge, solution, and impact fall back to the existing placeholder sentences. Empty role and duration fall back to `Frontend Engineer` and `TBD`.
