# Information architecture

MVP: one homepage and two project case studies. No blog, CMS, authentication or contact backend required.

| Route | Purpose |
| --- | --- |
| / | Introduction, expertise, work and contact |
| /projects/engolearn | EngoLearn engineering case study |
| /projects/vitaloom | VitaLoom engineering case study |

## Homepage order
1. Navbar (logo Home; About, Work, Journey, Contact anchor links).
2. Hero (#home): name, engineering positioning, headline, Explore my work → #work, résumé if available, social links.
3. About (#about): short personal narrative + factual metadata.
4. Engineering Focus (#expertise): four expandable technical domains.
5. Selected Projects (#work): EngoLearn featured banner, VitaLoom reverse split + feature grid, future projects grid only once real projects exist.
6. Technical Stack (#toolkit): verified tools grouped by domain.
7. Journey (#journey): dated experience, education, learning milestones only after confirmation. Hide section and nav item until content exists.
8. Contact (#contact): email, LinkedIn and GitHub once verified; optional copy email.
9. Footer: identity, year, social links, Back to top.

## Case studies
Project hero → context/problem → individual contributions → architecture/data flow → technical challenges/trade-offs → implementation highlights → verified results/learnings → next project. Include repo link where appropriate, and return to work link. Do not invent outcomes or attribute whole-team work to the individual.

## Navigation and behavior
Semantic landmarks (header/nav/main/footer), skip link, unique anchor IDs, sticky-header scroll margin, active section via IntersectionObserver without hijacking scrolling. Case-study header links return to home anchors. Mobile nav closes on selection/Escape, restores focus, and exposes aria-expanded. Browser back/forward and direct URLs must work. Each route has unique title, description and social metadata. Missing routes show accessible 404 with Home link.

## Static delivery and navigation enhancement
Astro SSG builds all routes using Content Collections and getStaticPaths for case studies. Native anchors remain functional without JavaScript. Enable selective intent prefetch for case study links, native cross-document transitions when supported, and normal document navigation fallback. Do not require SPA routing. See TECHNICAL_ARCHITECTURE.md for lifecycle and focus/scroll handling.
