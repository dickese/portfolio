# Technology decision — Dark Ocean
Status: accepted direction, 2026-12-10. Supersedes the previous Next.js proposal. Exact compatible package versions and Node LTS are selected and locked during scaffolding.

## Decision
Static by default; interactive where necessary; animate only what matters. Astro static output is the application framework. Use TypeScript strict mode, Astro components, Vite (built into Astro), Tailwind CSS 4 via @tailwindcss/vite and custom CSS variables mapped from DESIGN_TOKENS.json. Use Geist self-hosted WOFF2 and inline Lucide SVGs (e.g. @lucide/astro, verify package compatibility). Content Collections with schema validation for Markdown project case studies; typed local data for profile/toolkit. No runtime CMS, database, API, auth or serverless functions for MVP.

| Layer | Choice | Rationale |
| --- | --- | --- |
| Rendering | Astro SSG | Pre-render all three routes, no framework hydration required |
| UI | .astro + native semantic HTML | Small client footprint, accessible defaults |
| Styling | Tailwind 4 + CSS | Responsive design tokens and native interactions |
| Motion | CSS transitions/keyframes, WAAPI, IntersectionObserver, Pointer Events, requestAnimationFrame | Use compositor-friendly effects and bounded event work |
| Optional motion | motion/mini, dynamically imported only if measured need | No React dependency; account for bundle cost |
| Routing | Native anchors, Astro prefetch, native cross-document View Transitions | Works without JS; enhancement rather than SPA runtime |
| Hero | Pre-rendered AVIF/WebP artwork + CSS parallax | No live 3D rendering loop |
| Tests | Astro check, ESLint (Astro/TS), Vitest, Playwright, axe-core, Lighthouse CI | Correctness, accessibility, motion and performance gates |
| Deploy | Vercel static hosting + CDN | Preview and production deployments |
| Observability | Vercel Speed Insights after baseline; Analytics optional | Real-user metrics, consent/privacy review, count script bytes |

## Alternatives
Next.js static rendering and Server Components can be efficient, but this project does not need their full application runtime. React/Vite SPA requires extra prerendering/SEO effort. Astro avoids hydrating ordinary static components. No React, global state library, GSAP, Three.js, Spline, Lenis or UI kit in MVP; introduce dependencies only with a documented reason and passing performance budget. Motion is optional, not an initial dependency. Native CSS view transitions may not work in all browsers; normal links remain usable.

## Version policy
Use a supported Astro stable release and compatible Node LTS supported on Vercel, Tailwind 4 and compatible test tooling. Pin runtime/package manager, commit npm lockfile, use npm ci in CI, no floating CDN scripts. Record actual versions and commands in project/README.md. No performance guarantee until measured.

## References
- https://docs.astro.build/en/guides/styling/
- https://docs.astro.build/en/guides/prefetch/
- https://docs.astro.build/en/guides/view-transitions/
- https://docs.astro.build/en/guides/content-collections/
- https://vercel.com/docs/frameworks/frontend/astro
