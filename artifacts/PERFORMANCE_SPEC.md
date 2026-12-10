# Performance requirements — Dark Ocean
Status: targets, not achieved metrics. No promise of zero dropped frames across all hardware. Prioritize immediate feedback, readable content and navigation over decoration.

## Acceptance budgets
| Metric | Target | Method |
| --- | --- | --- |
| Initial JS | <=30 KB gzip | Sum unique initial scripts/chunks per route including third-party and prefetch runtime |
| Initial CSS | <=30 KB gzip | Sum initial stylesheets plus inline styles (avoid double count) |
| Hero artwork | <=250 KB transferred | Selected responsive variant |
| Project thumbnail | <=200 KB transferred each | Selected responsive variant |
| Initial page transfer | <=500 KB | Cold-cache initial navigation before scrolling or intentional prefetch; include HTML, CSS, JS, fonts, critical images |
| WebGL contexts | 0 | No live 3D in MVP |
| Fonts | <=2 families | Self-host subset WOFF2; preload only necessary face |
| LCP | <=2.5s | Field p75 by device class; lab proxy during development |
| INP | <=200ms | Field p75; scripted interactions/traces before sufficient field data |
| CLS | <=0.1 | Field p75; lab proxy |
| Lighthouse mobile performance | >=95 | Median of 3 runs per route on pinned config, clean cache |
| Animation | target 60fps on reference 60Hz device | DevTools trace and manual tests; record device and dropped frames |

Use decimal KB (1000 bytes); gzip budget independent of actual CDN Brotli transfer. Report deferred/prefetched bytes separately, not as a loophole. Core Web Vitals field data requires traffic; lack of data is not proof of passing. At 60Hz frame interval ~16.7ms, at 120Hz ~8.3ms, shared with browser work. Prefer no avoidable long tasks (>50ms) during interactions.

## Engineering constraints
- CSS transforms and opacity first; no animated width/top/left, large blur, animated shadow or layout thrashing. A single bounded accordion layout transition may be allowed if measured; default native details with instant content and animated chevron.
- Never re-render page or framework state on pointer/scroll. Pointer handler records latest coordinates, schedules at most one rAF; batch reads before writes, cache bounds and invalidate on resize/scroll as required.
- IntersectionObserver for active sections and one-shot reveal. Avoid high-frequency scroll listeners; passive for observational touch/wheel listeners. No scroll hijacking.
- Pause/cancel animation frames when offscreen, tab hidden, reduced motion enabled or page lifecycle ends. Abort/remove listeners and disconnect observers; reset transform on leave. No permanent rAF loop, no blanket will-change.
- Hover effects only on fine pointer devices where appropriate; focus states equally visible. Reduced motion disables parallax, float, reveal motion and smooth scroll. Continuous float >5s needs a pause mechanism; default static or brief finite motion.
- Avoid animating LCP hero text from invisible; initial content visible without JS. No animation gates clicks, navigation or keyboard access. Localized glow with static gradients; small navbar blur only if profiling permits, solid fallback.
- Responsive picture/image with width/height or aspect ratio. Eager high priority for actual LCP asset; lazy load below fold. Do not preload every asset; avoid competing prefetch requests during initial load. Optimize screenshots, avoid video/GIF and oversized canvas.
- Measure navigation and interaction costs in production builds, including after repeated page transitions, not dev mode.

## Test matrix and gates
Desktop Chrome and Firefox, Safari/WebKit, Android Chrome (real mid-range device), iOS Safari if available. Viewports 320/375/768/1024/1440, keyboard, touch, reduced-motion, JS disabled. Test rapid scrolling, nav active state, back/forward/hash, menu and accordion rapid toggles, project navigation, copy feedback and hero pointer movement while scrolling; test repeated navigation for listener/observer duplication. Compare cold vs warm route loads on mobile throttling. Record browser versions, device, network/CPU and build commit in test report.

CI: production build, compressed asset budget script, Lighthouse CI median, Playwright assertions and accessibility checks. Fail on budget or functional regression; explicitly document any approved exception. Use Chrome DevTools Performance trace to diagnose main-thread, layout/paint, long tasks and frame drops. After deployment optionally enable Speed Insights and compare p75 per device; avoid overinterpreting small samples.

References: https://web.dev/articles/vitals ; https://web.dev/articles/top-cwv ; https://web.dev/articles/animations-guide
