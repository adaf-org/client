## Getting Started

# Client (Frontend)

A Next.js 15 + React 19 frontend for the ADAF (Appropriate Development For Africa Foundation). It provides ... and integrates with the `cms` API.

---

## Overview
- **Framework**: Next.js App Router (TypeScript)
- **UI**: Tailwind CSS + Radix U (ShadcnUI)

## Folder structure
```
client/
├── app/                 # App router pages, layouts, routes
├── components/          # UI components (global/, home/, blog/, about/)
├── actions/             # API client wrappers (REST fetchers)
├── hooks/               # Custom hooks
├── lib/                 # Utils, constants
├── providers/           # Context providers (Theme/Auth/Query)
├── public/              # Static assets
├── config/              # i18n and app configs
├── types/               # Shared TS types
└── middleware.ts        # Auth, i18n middleware
```

## Environment
Create and configure environment variables:

```bash
cp env.template .env
```

Key variables (see `.env`):
- `NEXT_PUBLIC_STRAPI_API_URL` → Base URL of `cms` API (e.g., http://localhost:1337)

## Run locally
Install deps and start dev server:

```bash
npm install
npm run dev
# or: yarn dev | pnpm dev | bun dev
```

Open http://localhost:3000

## Useful scripts
```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run start      # Start production server
npm run lint       # ESLint
```

## Docker
This service is included in the root `docker/docker-compose.yml`.
Standalone build/run:

```bash
docker build -t client .
docker run --env-file .env -p 3000:3000 client
```

## Integrations
- **Backend**: `cms` (Strapi) at `NEXT_PUBLIC_STRAPI_API_URL`

## ADAF Blog architecture (ISR)
- **Listing page**: `app/[locale]/blog/page.tsx`
  - Fetches data via `getBlogData()` from `client/actions/blog.ts`
  - Incremental Static Regeneration: `export const revalidate = 600` (10 min)
  - Uses locale param from the route (`[locale]`)

- **Detail page**: `app/[locale]/blog/[id]/page.tsx`
  - Pre-generates paths per locale with `generateStaticParams()` using `getAllBlogPostIds()`
  - Fetches a single post via `getBlogPost(id, locale)` and also loads listing context via `getBlogData()`
  - ISR: `export const revalidate = 1800` (30 min)

- **Data source**: both pages call the CMS endpoint defined by `ApiEndpoints.CLIENT_BLOG` with `?locale=...` through the shared axios client in `client/lib/axios`.

## Quality
- ESLint config at `eslint.config.mjs`
- TypeScript strict mode recommended

## Troubleshooting
- 401/403 → Check NextAuth config and tokens
- Network errors → Verify `NEXT_PUBLIC_STRAPI_API_URL` and CORS on `cms`
- Styles missing → Ensure Tailwind is compiled; restart dev server

## SSG pages (static generation)
- **Home**: `app/[locale]/page.tsx` uses `getHomePageData()` and `generateStaticParams()` for locales
- **About**: `app/[locale]/about/page.tsx` uses `getAboutPageData()` and `generateStaticParams()`
- **Partners**: `app/[locale]/partners/page.tsx` uses `getPartnersPageData()` and `generateStaticParams()`
- Each page fetches localized data with `?locale=` and renders statically by default

## Client architecture
- **Actions (API calls)**: `client/actions/api.ts`, `client/actions/blog.ts`
  - Centralized REST calls to CMS endpoints (e.g., `/api/client-*/clean?locale=...`)
- **Pages (SSG/ISR logic)**: files under `client/app/[locale]/**/page.tsx`
  - Handle `generateStaticParams()` (locales) and per-page revalidation when applicable
- **Components (UI logic)**: `client/components/**`
  - Pure presentation; receive data from pages

## Internationalization (i18n)
- **Routes** include `[locale]` segment for localized paths
- **Data fetching** passes `?locale=<en|fr>` to CMS
- **Locales list** available via `ApiEndpoints.LOCALES`

## Add a new locale
1) **CMS (Strapi)**
- Enable the locale in Strapi i18n and add translations for content used by:
  - `client-global`, `client-home`, `client-about`, `client-partner`, `client-blog`

2) **Client configuration**
- Update `client/config/languages.json` → add to `supportedLocales` and adjust `defaultLocale` if needed.
- Update `SupportedLocales` in `client/types/index.ts` to include the new code (e.g., `ES = "es"`).

3) **Static params for SSG routes**
- Update `generateStaticParams()` locale arrays in:
  - `client/app/[locale]/page.tsx` (Home)
  - `client/app/[locale]/about/page.tsx` (About)
  - `client/app/[locale]/partners/page.tsx` (Partners)
- Blog detail pages already derive locales from `SupportedLocales` (`client/app/[locale]/blog/[id]/page.tsx`).

4) **Verify**
- Start the app and visit `/<new-locale>/...` pages.
- Ensure the CMS returns localized data via `?locale=<code>`.

## Secure API calls
- Axios client: `client/lib/axios.ts`
  - Base URL: `NEXT_PUBLIC_STRAPI_API_URL`
  - Optional Bearer token header from `STRAPI_API_TOKEN` for protected CMS endpoints
- Env management: `client/lib/env.ts`

---
Maintainers: update this doc when adding routes, environment variables, or major features.
