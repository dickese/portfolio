# Deployment and CI/CD — Vercel

## Vercel project settings
| Setting | Value |
| --- | --- |
| Git repository | dickese/portfolio |
| Root Directory | project |
| Framework Preset | Astro |
| Install Command | npm ci |
| Build Command | npm run build |
| Output Directory | dist |
| Production Branch | main |
| Rendering | Static output |
| Node | supported LTS aligned with package.json engines and CI; choose at scaffold |

Static Astro build does not need a Vercel server adapter, SSR, functions, database or env secrets. Use Astro default static output (explicit if helpful). No SPA catch-all rewrite: direct case-study paths and 404 must work. Set site URL after domain chosen, validate canonical/OG URLs and sitemap if included. Preview deployments from PRs/branches via Git integration; production on main. Keep design docs outside app root. Configure root in Vercel UI, do not assume root-level settings apply to nested project.

## CI plan (not implemented yet)
After project scaffold, add .github/workflows/ci.yml at repo root (GitHub Actions requires this path); use working-directory project for app steps. Trigger PR and main pushes affecting app/CI; docs-only changes need not run builds unless design token drift check is configured. Use pinned Node and npm, npm ci, npm run check (astro check), lint, unit tests, build, bundle-budget script, Playwright against production preview, axe and Lighthouse CI. Store test traces and Lighthouse reports as CI artifacts. Use branch protection/required checks if owner configures it; preview deploy may run concurrently, do not claim Vercel production is gated unless settings enforce it. Prefer validated PR merge to main; rollback by promoting previous known-good deployment or reverting commit. Document versions and exact scripts in project/README.md when created.

## Release checks
Verify / and both case-study URLs on preview, direct URL refresh, unknown route 404, hash links, back/forward, mobile menu, reduced motion, no overflow, image loading, actual content and link accuracy. Check cache/headers for fingerprinted assets; do not cache mutable HTML indefinitely. Check browser console/network and performance targets. Never publish unapproved screenshot data, credentials or personal details. Use HTTPS and review security headers; avoid a CSP that breaks required Astro scripts without testing.

## Monitoring
Enable Vercel Speed Insights after establishing baseline and verifying current Astro integration, plan availability and privacy implications. Include script overhead in budget. Analytics optional. Inspect real user p75 LCP/INP/CLS by device once enough traffic; use lab regression checks before then. Monitor deploy failures and preview/production differences. No paid feature or custom domain assumed.

## References
- https://vercel.com/docs/frameworks/frontend/astro
- https://vercel.com/docs/builds/configure-a-build
- https://vercel.com/docs/speed-insights
- https://vercel.com/docs/production-checklist
