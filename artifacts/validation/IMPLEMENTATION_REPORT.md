# Dark Ocean implementation report

## Application

The static Astro app generates the homepage, /projects/engolearn, /projects/vitaloom and a 404. Native Astro components share a token-driven layout and UI system. Astro Content Collections validate both case studies at build time. Native links, hash navigation and disclosures keep content available without JavaScript. Small TypeScript modules enhance active navigation, menu focus, the hero visual, scroll reveals and optional copy feedback. A reduced-motion preference disables decorative motion.

The design follows the written specification for typography, full-width charcoal sections, gutters, spacing, accent restraint and the off-white primary CTA. Desktop and mobile reference composition guided section layouts. Opt-in native cross-document transitions preserve normal document routes and history. There is no WebGL or client framework hydration.

## Repository structure

```text
portfolio/
  .github/workflows/ci.yml
  artifacts/
    image/
    validation/
      screenshots/
  project/
    public/
    scripts/
    src/
      assets/
      components/
      content/
      data/
      layouts/
      pages/
      scripts/
      styles/
    tests/
    astro.config.mjs
    package.json
    package-lock.json
    README.md
```

## Implementation checklist

- [x] Phase 1. Static Astro scaffold, strict TypeScript, compatible dependency lock, development and production scripts, validated content, project layouts and CI configuration.
- [x] Phase 2. Local token sync and drift check, reusable native components, responsive foundations, Geist WOFF2, Lucide icons and optimized artwork.
- [x] Phase 3. Homepage and case-study routes, progressive navigation, focus and mobile interactions, concept diagrams and conditional personal destinations.
- [x] Phase 4. Production builds and automated tests, two visual review passes, bundle budgets and browser measurements. See the accompanying reports for individual results and open measurement items.

## Versions

| Tool | Version |
| --- | --- |
| Node and npm | 24.19.0 and 11.17.0 |
| Astro and Vite | 6.4.8 and 7.3.8 |
| TypeScript | 5.9.3 |
| Tailwind CSS and Vite plugin | 4.3.5 |
| Geist Fontsource and Lucide Astro | 5.3.1 and 1.89.0 |
| Vitest and Playwright | 4.1.12 and 1.65.2 |
| axe Playwright integration | 4.14.1 |
| Lighthouse CI and Lighthouse | 0.15.1 and 12.6.1 |

Vite 7.3.8 is pinned directly so Astro 6 and the Tailwind plugin share the same supported Vite version. Astro 6 uses Vite 7. Allowing the Tailwind peer dependency to resolve Vite 8 alongside it caused a resolver failure on build. [Astro issue](https://github.com/withastro/astro/issues/16542)

## Work assignment

A context reader examined the repository and all design documents. The case-study worker implemented both Markdown records, the generated route, layout and diagrams. An initial Antigravity QA delegation required interactive sign-in, so the orchestrator implemented the Playwright, axe, Lighthouse CI and GitHub Actions configuration directly. A reviewer examined navigation and motion. The orchestrator integrated and refined the pages and ran final checks.

## Launch

Vercel should use the Astro preset, root directory `project`, `npm ci`, `npm run build`, output `dist`, Node 24.x and production branch `main`. The production build does not depend on credentials or the artifacts directory. Verify preview routing, caching and HTTPS after importing the repository. Production hosting and the repository remote were outside the authorized work.

Before publishing, review [missing assets and factual content](MISSING_ASSETS.md). View the [test results](TEST_REPORT.md), [performance results](PERFORMANCE_REPORT.md) and [visual comparisons](VISUAL_VALIDATION.md).
