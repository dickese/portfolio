# Responsive wireframes — Dark Ocean

Low-fidelity layout reference, not a final pixel-perfect mockup. Blue accents are labels, links, focus and restrained rim light; most surfaces stay charcoal.

## Desktop homepage (>=1024px)
```text
                    [ duc.  Home About Work Journey  Contact ↗ ]
┌──────────────────────────────────────────────────────────────────────┐
│  ● HELLO, I'M DUC NGUYEN                                            │
│  Building systems.                  ╭────────────────────────────╮ │
│  Creating impact.                   │    Abstract graphite 3D    │ │
│  Backend engineering / applied AI   │    soft ocean rim light    │ │
│  [Explore my work ↗] [Résumé]       ╰────────────────────────────╯ │
│  GitHub · LinkedIn · Email                         Scroll down ↓   │
├──────────────────────────────────────────────────────────────────────┤
│  01 / ABOUT                                                         │
│  More than just writing code.       Personal narrative + facts      │
├──────────────────────────────────────────────────────────────────────┤
│  02 / ENGINEERING FOCUS                                             │
│  What I build.                                                      │
│  01 Backend Engineering                                   [−]       │
│     Description and technical tags                                 │
│  02 Applied AI                                            [+]       │
│  03 Software Architecture                                 [+]       │
│  04 Security & Data Privacy                               [+]       │
├──────────────────────────────────────────────────────────────────────┤
│  03 / SELECTED WORK                                                  │
│  Built with purpose.                                                 │
│  ╭───────────────────────────────────────────────────────────────╮  │
│  │ EngoLearn / contributions / case study ↗ │ Actual screenshot  │  │
│  │ STT → LLM → TTS · Azure Speech                                │  │
│  ╰───────────────────────────────────────────────────────────────╯  │
│  ╭───────────────────────────────────────────────────────────────╮  │
│  │ Actual VitaLoom screenshot │ VitaLoom / case study ↗           │  │
│  │ [Health tracking]             [AI assistant]                  │  │
│  ╰───────────────────────────────────────────────────────────────╯  │
│  Future projects: two-column grid when content exists               │
├──────────────────────────────────────────────────────────────────────┤
│  04 / TOOLKIT           Grouped technology rows                      │
├──────────────────────────────────────────────────────────────────────┤
│  05 / JOURNEY           Dated vertical timeline (when available)    │
├──────────────────────────────────────────────────────────────────────┤
│                      Let's build something meaningful.              │
│                         [Say hello] [Copy email]                    │
├──────────────────────────────────────────────────────────────────────┤
│  duc.                  Social links                  Back to top ↑  │
└──────────────────────────────────────────────────────────────────────┘
```

## Mobile homepage (320–639px)
```text
[ duc.                          Menu ]
● HELLO, I'M DUC NGUYEN
Building systems.
Creating impact.
Intro + CTAs (wrap)
Social links
[ Abstract visual ]
------------------------------------
ABOUT
Headline / narrative / facts
------------------------------------
ENGINEERING FOCUS
Accordion rows
------------------------------------
SELECTED WORK
[EngoLearn image]
Title / summary / case study
[VitaLoom image]
Title / summary / case study
[Health tracking]
[AI assistant]
------------------------------------
TOOLKIT (wrapping tags)
JOURNEY (if available)
CONTACT (stacked CTAs)
FOOTER
```

At tablet widths, stack any split where text becomes cramped. Navigation becomes compact menu before links collide. Preserve DOM reading order; on mobile place project title/summary and image in a meaningful order with the case-study link visible.

## Case-study page
```text
[Navigation]  ← All work
Project name / role / summary / repository link
[Wide actual product screenshot]
Context and problem
My contributions (specific responsibilities)
[Architecture diagram + text alternative]
Challenges → decisions → trade-offs
Implementation highlights (data flow, security, AI)
Verified outcomes / learnings
[Next project →]
[Contact / Footer]
```

Content max-width ~1200px; prose max-width ~72ch. Diagrams may span the container; ensure readable mobile labels or alternative description. Use consistent spacing, not uniform card wrappers.
