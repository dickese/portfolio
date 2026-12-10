# Performance results

Lighthouse CI 0.15.1 and Lighthouse 12.6.1 collected three clean-cache mobile runs per content route in Chrome 151.0.7922.140. The final series ran after the browser suite finished. The 412 × 823 mobile preset uses a DPR of 1.75 and simulated throttling. Before values come from the [historical implementation report](../PERFORMANCE_REPORT.md). KB uses decimal units.

| Route | Mobile performance before → after | LCP before → after | Initial transfer before → after | CLS after | TBT after |
| --- | ---: | ---: | ---: | ---: | ---: |
| Home | 100 → 100 | 1.365 → 1.524 s | 54.850 → 82.612 KB | 0 | 0 ms |
| EngoLearn | 100 → 100 | 1.361 → 1.367 s | 54.925 → 77.051 KB | 0 | 0 ms |
| VitaLoom | 100 → 100 | 1.362 → 1.370 s | 52.900 → 81.999 KB | 0 | 21 ms |

All nine final performance and accessibility scores were 100. The four Lighthouse gates passed across all three route medians. The home LCP median increased by 159 ms, and initial transfer increased on all three routes with the richer pages. The largest transfer stayed under 83 KB against the 500 KB gate.

| Route | JS gzip before → after | CSS gzip before → after |
| --- | ---: | ---: |
| Home | 3.605 → 3.605 KB | 6.907 → 7.383 KB |
| EngoLearn | 2.016 → 2.016 KB | 6.338 → 7.144 KB |
| VitaLoom | 2.016 → 2.678 KB | 6.338 → 7.144 KB |

The VitaLoom page adds 0.662 KB gzip for the player. The final Lighthouse waterfalls recorded zero MP4 requests. The Chromium browser test additionally observed no media request after scrolling before activation. A separate Chromium viewport probe recorded zero WebGL context calls on the three routes. The [asset report](ASSET_OPTIMIZATION_REPORT.md) records the emitted image maxima.

An earlier run overlapped browser validation and reported median scores of 100, 98, and 100. The final series above measured the same build after that load finished. Lighthouse TBT is a lab proxy. Field p75 INP and reference-hardware frame pacing remain unmeasured.
