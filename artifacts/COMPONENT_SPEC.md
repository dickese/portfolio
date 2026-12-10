# Component specification

All components share DESIGN_TOKENS.json. Keep content data separate from presentation. Names are suggested native Astro components (.astro), not existing code. TypeScript props in frontmatter are build-time, not hydrated state. Use Astro scripts/native HTML only for interaction. See TECHNICAL_ARCHITECTURE.md and PERFORMANCE_SPEC.md.

| Component | Inputs / content | Layout and behavior |
| --- | --- | --- |
| Navbar | items, activeId, social/CTA | Floating pill; mobile menu; active link, keyboard and focus handling |
| Container / Section | id, children, tone, spacing | Full-width outer background and constrained inner content; semantic section heading |
| Hero | name, role, headline, summary, actions, visual | 55:45 split desktop; stacked mobile; reveal and optional pointer parallax |
| About | headline, paragraphs, verified facts, optional portrait | Editorial split; no wrapping card |
| EngineeringFocus | items[{id,title,description,tags,icon}] | Native details/summary, first open by default; optional single-open grouping; no JS needed for basic toggle |
| SelectedProjects | featured, secondary, others | Featured wide banner; reverse split; feature grid; no empty project card |
| FeaturedProject | project, image, tags, href | Whole title/link accessible, no nested interactive controls; image zoom on hover |
| ProjectCard | project, image, href | Optional future 2-column grid; one column mobile; focus matches hover |
| ProjectDetail | structured case study | Hero, contribution list, diagrams, trade-offs, results, next navigation |
| ArchitectureDiagram | diagram, textAlternative, caption | Responsive SVG or optimized image; legible labels and text equivalent |
| TechnicalStack | groups, verified items | Grouped horizontal rows; optional tooltip with keyboard support |
| Journey | dated entries | Vertical timeline; hide until factual content exists |
| Contact | email, socialLinks | Wide CTA; mailto, copy feedback with aria-live; hide unavailable links |
| Footer | name, year, links | Back to top, copyright, compact links |
| Button / IconButton | variant, href or onClick, label | Primary, outline, text, icon; use anchor for navigation and button for action |
| SectionHeading | eyebrow, title, description | Consistent hierarchy; one H1 per page |
| Tag / Tooltip / Accordion | data, accessible name | No decorative badges presented as statuses; tooltips not sole source of essential information |
| AmbientGlow / AbstractObject | intensity, asset | Pre-rendered decorative image, empty alt/aria-hidden as appropriate; pointer-events none on artwork; parallax listens on wrapper; static fallback, no WebGL |
| ScrollReveal / StaggerReveal / HoverTilt | children, motion options | CSS + small TS modules; progressive enhancement; content visible without JS; reduced motion bypass; no framework hydration |

## Interactive states
Default, hover, focus-visible, active and disabled (only when relevant). Buttons show pressed feedback. Focus ring 2px accent with 3px offset; ensure visible against surfaces. Disabled controls cannot be triggered; do not disable links merely to hide missing destinations. Target sizes >=44px where practical. Copy state success/failure is announced; reset after a short interval. Mobile menu and accordion work without hover; navigation remains available without JS (native disclosure or visible links). Use real anchors for routing and prefetch only selected case-study links.

## Data contract (suggested)
Project: slug, name, summary, repoUrl?, cover{src,alt,width,height}, featured, tags[], contributions[], caseStudy{context,problem,architecture[],challenges[],highlights[],results[],learnings[]}. Optional fields omitted if unverified. Profile: displayName, role, bio, links[], resumeUrl?, journey[], toolkitGroups[]. Do not publish placeholder personal facts.

## Astro implementation boundaries
Static layout and content components ship HTML/CSS only. Scripts/navigation.ts, parallax.ts, reveal.ts and clipboard.ts own interaction and cleanup. Use native cross-document view transitions where supported; normal link fallback. Motion/mini optional after profiling, not a required dependency. Use CSS transform/opacity; do not animate LCP content from hidden. Use Astro Image/Picture with responsive variants and dimensions for imported artwork. See TECH_STACK.md for approved dependencies and PERFORMANCE_SPEC.md for budget gates.
