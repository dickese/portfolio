# Agent handoff — enrich existing portfolio, do not redesign

## Scope
Use this content folder and ASSET_MANIFEST.md as the source of truth for new profile and project copy. Preserve the existing Dark Ocean design, Astro static-first architecture and existing routes, responsive layout, motion and performance gates. The content phase is not a request to rebuild the app. No new runtime services or heavy dependencies.

## Implementation mapping
| Existing file / component | Required content change |
| --- | --- |
| project/src/data/profile.ts | Name, role, career direction, summary, public email, GitHub/LinkedIn, availability, education, journey; extend typed model with optional fields |
| Hero.astro, Contact.astro, Footer.astro, BaseLayout.astro | Use verified identity/links, internship availability, metadata; no CV link until file exists |
| project/src/pages/index.astro | Replace hardcoded About copy, incorporate compact engineering philosophy, enable Journey and concise experience |
| EngineeringFocus.astro | Link expertise to actual contributions, distinguish evidence and interests |
| project/src/data/toolkit.ts | Prioritize Spring Boot, React, Docker; group supporting team project technology; update icons safely |
| project/src/content.config.ts | Extend content schema for dates, team size, role, ownership, stack, sources, gallery, challenges/learnings where supported |
| project/src/content/projects/engolearn.md | Rich flagship case study with user-confirmed role and technical evidence |
| project/src/content/projects/vitaloom.md | Concise case study, independent feature ownership |
| ProjectLayout.astro, ProjectVisual.astro, FeaturedProject.astro, ArchitectureDiagram.astro | Render optional metadata, verified screenshots and speaking flow, gracefully handle absent assets; maintain current visual hierarchy |

## Visual assets
Originals belong under artifacts/content/assets/engolearn/ and artifacts/content/diagrams/ (see manifest). Copy only available approved assets to project/src/assets/projects/engolearn/ during implementation; build independent of artifacts. Use optimized responsive variants and lazy loading for gallery, explicit dimensions, alt text and readable captions. Prefer landing image as cover, speaking workspace as feature image, assessment and topic screenshots in context. Preserve product's actual light/teal UI within dark frames; no recoloring or invented product UI. For speaking architecture use original diagram or accessible SVG faithfully derived from it; clarify interaction score ambiguity. VitaLoom four UI illustrations and product demo have been supplied; manual import pending. Follow VITALOOM_MEDIA_SPEC.md for the paired homepage visual, responsive case-study gallery, and user-initiated demo player. Keep illustration captions explicit and actual demo distinct. Do not request the video before play activation; do not auto-deploy the original large video. Do not display broken image links; use existing labeled fallback until assets arrive.

## Validation
Use actual data, no placeholder contact/CV or invented results. Keep keyboard/touch access, native links, reduced motion and existing performance budgets. Test build/check/lint, relevant Playwright interactions, screenshots at desktop/mobile and both case studies, asset transfer budgets and Lighthouse. Record actual results; update validation/MISSING_ASSETS.md after real integration. Do not mark pending assets complete. Do not deploy to production or edit unrelated files without authorization.

## Open items
Manual import of EngoLearn images/diagram and VitaLoom illustrations/demo; final video hosting and privacy review; résumé PDF, optional portrait, exact internship dates, actual demo availability, any measured results. These do not block integration of confirmed text. This commit is documentation only.
