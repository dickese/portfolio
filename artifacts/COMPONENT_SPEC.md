# Component specification

All components share DESIGN_TOKENS.json. Keep content data separate from presentation. Names are suggested React components, not existing code.

| Component | Inputs / content | Layout and behavior |
| --- | --- | --- |
| Navbar | items, activeId, social/CTA | Floating pill; mobile menu; active link, keyboard and focus handling |
| Container / Section | id, children, tone, spacing | Full-width outer background and constrained inner content; semantic section heading |
| Hero | name, role, headline, summary, actions, visual | 55:45 split desktop; stacked mobile; reveal and optional pointer parallax |
| About | headline, paragraphs, verified facts, optional portrait | Editorial split; no wrapping card |
| EngineeringFocus | items[{id,title,description,tags,icon}] | Accordion; one open by default, native button aria-expanded and aria-controls |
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
| AmbientGlow / AbstractObject | intensity, asset | Decorative, aria-hidden; pointer-events none; static fallback |
| ScrollReveal / StaggerReveal / HoverTilt | children, motion options | Progressive enhancement; content visible without JS; reduced motion bypass |

## Interactive states
Default, hover, focus-visible, active and disabled (only when relevant). Buttons show pressed feedback. Focus ring 2px accent with 3px offset; ensure visible against surfaces. Disabled controls cannot be triggered; do not disable links merely to hide missing destinations. Target sizes >=44px where practical. Copy state success/failure is announced; reset after a short interval. Mobile menu and accordion work without hover.

## Data contract (suggested)
Project: slug, name, summary, repoUrl?, cover{src,alt,width,height}, featured, tags[], contributions[], caseStudy{context,problem,architecture[],challenges[],highlights[],results[],learnings[]}. Optional fields omitted if unverified. Profile: displayName, role, bio, links[], resumeUrl?, journey[], toolkitGroups[]. Do not publish placeholder personal facts.
