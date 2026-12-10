# Technical architecture — Astro static portfolio

## Rendering and data
Build-time: typed profile/toolkit + Markdown project collections -> schema validation -> getStaticPaths for case studies -> .astro layouts/components -> HTML/CSS/small JS + optimized assets -> dist/. Vercel serves these files; no request-time application code or API. Routes /, /projects/engolearn, /projects/vitaloom, 404. Core content and links render without JS. No UI framework hydration by default; interactive Astro scripts are small modules, not React islands. Future islands require separate measured justification.

## Components and data boundaries
BaseLayout owns metadata, fonts, tokens, skip link, header/footer; ProjectLayout owns case-study structure. Section and Container separate full-width background from content width. Props typed in Astro frontmatter; build-time content validated in src/content.config.ts. Local content includes only approved facts, optional fields omitted. No credentials or private user data.

## Navigation lifecycle
Same-page anchor links with scroll-padding-top / scroll-margin-top and CSS smooth scrolling (auto for reduced motion). Use IntersectionObserver for active section; stable tie-breaking for overlapping sections and near page bottom, aria-current and real href links. Handle initial hash and back/forward. Mobile menu closes on selection and Escape; manage focus and keep normal links accessible without JS. Cross-page: selectively enable Astro prefetch (intent/hover/tap, not prefetch all); prefer native CSS cross-document View Transition opt-in on both pages, short 150–250ms transition, reduced-motion fallback and normal navigation in unsupported browsers. Do not require ClientRouter; adopt only after testing demonstrates benefit, then reinitialize on astro:page-load and clean up before swap. Keep focus, scroll restoration, metadata and history correct. Never delay actual link activation for animation.

## Interaction ownership
navigation.ts: menu, active section, observers. parallax.ts: fine pointer + rAF, cached geometry, reset and visibility gating; no framework state. reveal.ts: one-shot observer for noncritical content; default visible, progressive enhancement. clipboard.ts: Clipboard API on user action, aria-live success/failure, selectable email fallback. Native details/summary for expertise, optional single-open grouping with graceful fallback; animate chevron rather than repeated layout. CSS handles hover/focus/press, project image scale and localized glow.
Each script initializes only if its root exists, avoids duplicate init, owns AbortController/disposables, clears timers and cancels rAF. Account for pagehide/pageshow including bfcache; if using ClientRouter, handle Astro lifecycle as above. Disable motion effects when document hidden or prefers-reduced-motion changes.

## Asset pipeline
Imported assets in src/assets/hero and projects; Astro Image/Picture generates responsive variants at build time. WebP/AVIF, explicit dimensions, appropriate sizes/srcset, eager actual LCP and lazy noncritical. Static fonts/resume in public/ with license/approval. SVG icons/diagrams inline or optimized, textual equivalents for diagrams. Hero uses pre-rendered matte graphite abstract artwork (no WebGL), responsive sizes and subtle CSS transform. No generated product mockups represented as real screenshots.

## Directory contract
```text
portfolio/
  artifacts/
  project/
    public/fonts/  public/resume/
    src/
      assets/hero/  assets/projects/
      components/layout/  sections/  project/  ui/  effects/
      layouts/BaseLayout.astro  ProjectLayout.astro
      content/projects/engolearn.md  vitaloom.md
      data/profile.ts  toolkit.ts
      pages/index.astro  404.astro  projects/[slug].astro
      scripts/navigation.ts  parallax.ts  reveal.ts  clipboard.ts
      styles/global.css  tokens.css  motion.css
      content.config.ts
    tests/
    astro.config.mjs
    tsconfig.json
    package.json  package-lock.json
```
All application code under project/. Design tokens source remains artifacts/DESIGN_TOKENS.json; generate or sync local tokens.css with a documented drift check. Build must work with Vercel root project even if parent artifacts are not available; do not import outside project at runtime/build unless deliberately configured. See PERFORMANCE_SPEC.md for gates and DEPLOYMENT_SPEC.md for delivery.
