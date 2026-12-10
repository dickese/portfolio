# Performance report

Final production build measured on Windows 11, Intel Core i5-12500H and Chrome 151.0.7922.140. Byte units in this report are decimal.

## Lighthouse mobile lab

Lighthouse CI 0.15.1 and Lighthouse 12.6.1 collected three clean-cache mobile runs per route. The preset used a 412 × 823 viewport, DPR 1.75 and simulated throttling. All four configured budget assertions passed.

| Route | Performance runs and median | Median LCP | Median CLS | Median Total Blocking Time | Median transferred |
| --- | --- | ---: | ---: | ---: | ---: |
| Home | 100 / 100 / 100 → **100** | 1.365 s | 0 | 0 ms | 54.850 KB |
| EngoLearn | 100 / 100 / 100 → **100** | 1.361 s | 0 | 0 ms | 54.925 KB |
| VitaLoom | 100 / 100 / 100 → **100** | 1.362 s | 0 | 0 ms | 52.900 KB |

The largest median LCP was 1.365 seconds against a 2.5-second target. All nine Lighthouse accessibility scores were 100. The first EngoLearn run series reported 0.088 CLS. The final build preloads the Latin Geist face and reserves the project image geometry, and the shift was absent in the final three runs. The Windows Chrome launcher had a debugging-port/preview connection failure during setup. The implemented test command starts Chrome through Playwright on a local port and passes that port to LHCI.

## Compressed bundles and artwork

| Route | JS gzip | CSS gzip |
| --- | ---: | ---: |
| Home | 3.605 KB | 6.907 KB |
| EngoLearn | 2.016 KB | 6.338 KB |
| VitaLoom | 2.016 KB | 6.338 KB |

The bundle script counts each unique initial external asset and inline script or style per route. The largest emitted hero variant was 45.108 KB against a 250 KB limit. EngoLearn and VitaLoom variants topped out at 30.268 KB and 24.296 KB against the 200 KB per-image limit.

## Chrome network waterfall

Separate production preview observations used a 375 × 812 touch viewport, DPR 2, fourfold CPU throttling, 150 ms added network latency, 1.6 Mbps down and 750 Kbps up. Transfer is the sum of Navigation and Resource Timing transfer sizes before scrolling or hovering a prefetch link.

| Route | Cold transfer | Warm transfer | Cold LCP | Warm LCP | Selected AVIF transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| Home | 54.506 KB | 2.100 KB | 1.164 s | 0.596 s | 8.898 KB |
| EngoLearn | 54.594 KB | 2.100 KB | 1.340 s | 0.636 s | 12.080 KB |
| VitaLoom | 52.578 KB | 2.100 KB | 1.352 s | 0.468 s | 10.146 KB |

Font, stylesheet, script and artwork requests started in the first 270 ms of each cold load. Homepage project images stayed deferred before scroll. The probe observed no failed HTTP requests, layout shifts or WebGL context calls in these loads. Prefetch transfer after hover or tap was outside this cold-load window.

## Interaction sample and field limits

In an unthrottled desktop Chrome sample, the hero followed pointer movement and reset on exit. The short sample included pointer movement, accordion clicks and rapid scroll. It recorded 412 frame intervals with a 6.9 ms median, a 7.1 ms p95, three above 22 ms and a 34.8 ms maximum. Event Timing reported a maximum sampled event duration of 48 ms. There were zero observed long tasks over 50 ms in this interaction sample.

The headless frame probe does not establish 60 fps on the reference physical device. Field p75 LCP, CLS and INP require production traffic. The sampled event durations and Lighthouse Total Blocking Time are lab observations.
