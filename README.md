# ADAF Client - Frontend Application

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com/)

Application web frontend moderne et multilingue pour la **Fondation ADAF (Appropriate Development For Africa)**, présentant les initiatives de développement communautaire, les programmes de microfinance et l'autonomisation des communautés à travers l'Afrique.

> **Note importante**: Cette documentation est complète et autosuffisante. Pour le CMS, voir `../cms/README.md`. Pour Docker, voir `../docker/README.md`.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Internationalization](#internationalization)
- [Blog System](#blog-system)
- [Development](#development)
- [Deployment](#deployment)
- [Quality Assurance](#quality-assurance)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Vue d'ensemble

ADAF Client est une application web avec rendu côté serveur (SSR) et génération statique (SSG), construite avec Next.js 15 App Router. Elle offre une expérience rapide, optimisée pour le SEO et multilingue pour les visiteurs explorant la mission, les programmes et l'impact d'ADAF à travers l'Afrique.

### Fonctionnalités principales

✅ **Support multilingue** - Internationalisation complète (EN/FR) avec routage basé sur l'URL  
✅ **Système de blog** - Blog dynamique avec routage basé sur les slugs et ISR  
✅ **Génération statique** - Pages pré-rendues pour des performances optimales  
✅ **Régénération incrémentale** - ISR pour du contenu frais sans rebuild complet  
✅ **Design responsive** - Interface mobile-first avec Tailwind CSS  
✅ **Bibliothèque de composants** - UI personnalisée basée sur shadcn/ui et Radix UI  
✅ **Type Safety** - Couverture TypeScript complète avec mode strict  
✅ **Pre-commit Hooks** - Linting et vérification des types automatisés  
✅ **SEO optimisé** - Métadonnées, Open Graph et données structurées  

### Architecture technique

Le client utilise le **App Router** de Next.js 15 avec:
- **React Server Components** pour un rendu optimal côté serveur
- **Server Actions** pour les mutations de données
- **Parallel Routes** pour des layouts complexes
- **Intercepting Routes** pour les modals et overlays
- **Static Site Generation (SSG)** pour les pages de contenu
- **Incremental Static Regeneration (ISR)** pour les mises à jour automatiques  

---

## 🛠 Stack technique complet

| Catégorie | Technologies | Version | Description |
|-----------|--------------|---------|-------------|
| **Framework** | Next.js | 15.x | App Router avec RSC |
| **Runtime** | React | 19.x | Dernière version stable |
| **Language** | TypeScript | 5.x | Mode strict activé |
| **Node.js** | Node.js | 20+ LTS | Runtime serveur |
| **Styling** | Tailwind CSS | 4.x | Utility-first CSS |
| **PostCSS** | PostCSS | Latest | Traitement CSS |
| **UI Library** | shadcn/ui | Latest | Composants accessibles |
| **Primitives** | Radix UI | Latest | Headless UI components |
| **Animations** | Framer Motion | Latest | Animations fluides |
| **Icons** | Lucide React | Latest | Icônes optimisées |
| **Forms** | React Hook Form | Latest | Gestion de formulaires |
| **Validation** | Zod | Latest | Validation schéma |
| **Image Optimization** | Next/Image | Built-in | Optimisation automatique |
| **SEO** | next-seo | Latest | Métadonnées SEO |
| **Linting** | ESLint | 9.x | Analyse statique |
| **Formatting** | Prettier | Latest | Format code (optionnel) |
| **Git Hooks** | Husky | Latest | Pre-commit validation |
| **Staged Files** | lint-staged | Latest | Lint fichiers stagés |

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

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint on all files |
| `npm run lint:fix` | Run ESLint and auto-fix issues |
| `npm run type-check` | Run TypeScript type checking |
| `npm run dev:all` | Start both client and CMS (via mprocs) |
| `npm run cms` | Navigate to CMS and start it |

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

## ✅ Quality Assurance

### Pre-commit Hooks
Automated quality checks run before every commit:
- **ESLint** - Code linting and style enforcement
- **TypeScript** - Type checking (no-emit mode)
- **Prettier** - Code formatting (optional)

Configuration files:
- `.husky/pre-commit` - Git hook configuration
- `eslint.config.mjs` - ESLint rules
- `tsconfig.json` - TypeScript configuration

### Code Standards
- ✅ TypeScript strict mode enabled
- ✅ ESLint with Next.js recommended rules
- ✅ Consistent code formatting
- ✅ Type-safe API calls
- ✅ Component prop validation

### Testing Recommendations
```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build test
npm run build
```

## 🆘 Troubleshooting

### Common Issues

#### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

#### API Connection Issues
- **401/403 Errors**: Check `STRAPI_API_TOKEN` in `.env`
- **Network Errors**: Verify `NEXT_PUBLIC_STRAPI_API_URL` points to running CMS
- **CORS Issues**: Configure CORS in CMS `config/middlewares.ts`

#### Styling Issues
- **Missing Styles**: Restart dev server after changing Tailwind config
- **Hydration Errors**: Check for client/server rendering mismatches
- **CSS Not Loading**: Verify `globals.css` is imported in root layout

#### Blog 404 Errors
- **Slug Issues**: Ensure all blog posts have valid slugs (lowercase, hyphens only)
- **Locale Mismatch**: Verify blog posts exist for requested locale
- **Cache Issues**: Clear Next.js cache and rebuild

#### Type Errors
```bash
# Regenerate types
npm run type-check

# Update dependencies
npm update
```

### Debug Mode
```bash
# Run with debug logging
NODE_OPTIONS='--inspect' npm run dev

# Build with detailed output
npm run build -- --debug
```

### Getting Help
- Check [Next.js Documentation](https://nextjs.org/docs)
- Review CMS API responses in browser DevTools
- Check server logs for detailed error messages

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
