# Dark Ocean — Visual design specification

## Approved direction
Dark-first Minimalist Soft UI with modern SaaS presentation. Ocean blue is an accent, not a dominant background. Use spacious horizontal sections, selective banners and a project grid, rather than a page of uniform cards. Avoid neon, cyberpunk, heavy glass, purple gradients and excessive motion.

## Visual rules
- Canvas #0B0D10; alternating section #12151A; elevated surface #1A1E25. Text #F1F3F5, secondary #929BA8, borders #282D36, accent #7DAAFF. Blue tint #142139 only for localized surfaces/glow. Target roughly 80% dark, 15% neutral, 5% blue; not a literal pixel quota.
- Geist sans for headings/body, Geist Mono for technical labels (proposed; Manrope is an alternative). Headings medium/semibold, tight tracking; body comfortable line-height 1.6–1.7. Do not use tiny low-contrast labels for important content.
- Main content max-width 1200px; full-width section backgrounds independent of content container. Desktop horizontal padding 64px, tablet 32px, mobile 20px. Section padding 112/80/64px respectively. 24px desktop project gap, 16px mobile.
- Desktop hero split 55:45, min-height about 75vh (not fixed), headline 64px; mobile stack text then visual, headline 40px. Section headings 40/32px, body 16–18px. Use fluid clamp values. Header remains legible at 320px viewport.
- Floating pill navigation, subtle translucent dark surface, up to 16px backdrop blur on a small region only if profiling permits, with opaque fallback. Primary CTA off-white, secondary outlined, blue text links. Radii: buttons 10px, cards 16px, banner 24px, nav full.
- Abstract hero: dark matte metallic interlocking shape with restrained blue rim light, subtle ambient radial glow. Use optimized pre-rendered 3D asset + CSS transform and optional pointer parallax for MVP; no live WebGL. No stock image presented as a project screenshot.
- Featured project banner spans container; second project can use reverse split with two feature tiles. Additional projects use two-column grid, single column on mobile. Case studies use readable text and diagrams, not identical cards everywhere.
- Contact uses a wide dark CTA with localized blue glow, no busy background. Footer plain.
- Icons consistent thin-stroke Lucide style; pair icons with accessible labels. Keyboard focus visibly blue. Maintain WCAG AA contrast (4.5:1 for normal text, 3:1 for large text and meaningful UI boundaries); verify actual rendered combinations.
- No required light mode for MVP. Respect reduced-motion preferences. Never make interaction necessary to discover essential content.

## Breakpoints
Mobile < 640px; tablet 640–1023px; desktop >= 1024px. At tablet, split only when content has enough room; otherwise stack. Avoid horizontal overflow at 320px, 375px, 768px, 1024px, 1440px.

## Assets
Need licensed or self-authored hero visual, real project screenshots, optional portrait, actual résumé and social/contact URLs. Placeholder art must be explicitly labeled and removed or replaced before public launch.

## Performance-first implementation
The visual direction remains unchanged. Astro static output, CSS-first micro-interactions and optimized artwork are the approved delivery strategy. Follow PERFORMANCE_SPEC.md; reduce decorative motion or blur before sacrificing responsive navigation, readability or frame pacing. See TECH_STACK.md.
