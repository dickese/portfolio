# Motion and micro-interactions

Goal: quiet design, expressive interactions. Motion communicates hierarchy, feedback or state; it never blocks reading. Use DESIGN_TOKENS.json as baseline.

| Element | Trigger | Behavior | Timing |
| --- | --- | --- | --- |
| Navbar link | hover/focus | color brightens, underline grows, active marker stays visible | 150–250ms |
| Navbar | scroll | optional slight compacting, no layout shift | 250ms |
| Primary CTA | hover | translateY(-2px), very soft blue glow, arrow shift 3px | 250ms |
| Button | press | scale(.98), immediate feedback | 150ms |
| Secondary CTA | hover/focus | border becomes accent, text remains readable | 150–250ms |
| Hero text | initial load | critical headline visible immediately; optional noncritical text translate/opacity with 70ms stagger, no LCP delay | 500ms |
| Abstract hero | pointer movement | tilt max 8deg, translate max 8px; reset on leave | 250ms |
| Abstract hero | idle | static default or finite gentle float; continuous >5s only with pause control; stop offscreen/hidden | 7000ms |
| Section | first viewport entry | opacity + translateY(12px); once only | 500ms |
| Accordion | toggle | native details toggle immediately; animate chevron, bounded height animation only if profiled | 250ms |
| Project banner/card | hover/focus | border accent, image scale 1.03 within clipped wrapper, arrow shift | 250–400ms |
| Tech item | hover/focus | tooltip with verified context; no critical info hidden | 150–250ms |
| Copy email | activation | success or error text + icon, polite aria-live, reset after 2s | 150ms |
| Anchor navigation | click | smooth scroll, header offset; no custom scroll hijacking | native |

Default easing: cubic-bezier(0.22, 1, 0.36, 1). Prefer transform/opacity; avoid frequent layout reads, heavy blur animation and continuous repaint. Use CSS transitions for simple states; WAAPI if needed; motion/mini optional after profiling, dynamically imported. Use IntersectionObserver for viewport behavior. Pointer-dependent effects only on fine-pointer devices. Do not make all cards tilt.

## Accessibility and performance
- Respect prefers-reduced-motion: remove float, parallax, stagger and slide; use instant state changes/optional minimal fade; disable smooth scroll.
- Persistent motion lasting more than five seconds should be avoidable: use a static hero by default or expose a pause control if continuous float is enabled.
- Keyboard focus equivalent to hover, never suppress visible focus. Touch users can access all actions without hover.
- No flashing, autoplay video or cursor replacement. Avoid re-running entrance animation on every scroll.
- Check low-end mobile, touch, keyboard, reduced-motion and JavaScript-disabled states; essentials must remain readable and navigable.

## Implementation constraints
See PERFORMANCE_SPEC.md for frame and byte budgets. Pointer events capture latest coordinates, schedule at most one requestAnimationFrame, invalidate cached bounds when needed, and cancel on leave/offscreen/hidden. No permanent render loop or framework state changes on scroll. Use native anchor navigation, selective prefetch and optional native cross-document view transitions (150–250ms); never gate clicks on animations. Handle pagehide/pageshow and clean up observers, timers and listeners; if ClientRouter is introduced, bind to its lifecycle. Profile on real mobile and respect reduced motion changes at runtime.
