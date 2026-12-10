# Portfolio asset manifest

Paths are relative to `project/src/assets/`. Dimensions and original byte counts were read from the resources in the checkout. The delivered variant sizes are recorded in the [enrichment optimization report](../validation/content-enrichment/ASSET_OPTIMIZATION_REPORT.md).

| Path | Dimensions | Bytes | Use |
| --- | --- | ---: | --- |
| `hero/graphite.webp` | 1280 × 853 | 69,868 | Approved homepage hero artwork |
| `projects/engolearn.webp` | 760 × 770 | 30,268 | EngoLearn concept artwork fallback |
| `projects/vitaloom.webp` | 760 × 770 | 24,296 | VitaLoom concept artwork fallback |
| `engolearn/landing.webp` | 1842 × 912 | 682,437 | Home banner and EngoLearn case-study cover |
| `engolearn/speaking-workspace.webp` | 1440 × 1000 | 108,456 | Café role-play, AI suggestions and sentence correction |
| `engolearn/speaking-assessment.webp` | 1440 × 1000 | 112,985 | Example assessment scores, feedback and dialogue |
| `engolearn/topic-discovery.webp` | 1917 × 907 | 879,969 | Real-world topics and CEFR filtering |
| `vitaloom/sleep-tracking.webp` | 941 × 1672 | 1,579,657 | Sleep overview UI concept |
| `vitaloom/sleep-journal.webp` | 853 × 1844 | 1,579,015 | Sleep journal UI concept |
| `vitaloom/water-tracking.webp` | 941 × 1672 | 1,687,272 | Daily hydration UI concept |
| `vitaloom/water-progress.webp` | 863 × 1822 | 1,437,390 | Weekly hydration UI concept |
| `vitaloom/vitaloom-demo.mp4` | 1920 × 1080, 200.167 s | 38,204,927 | Owner-supplied product walkthrough |
| `vitaloom/demo-poster.webp` | 960 × 540 | 22,254 | Derived from the walkthrough at 0.2 seconds |

EngoLearn images show the product interface. Example account labels and assessment values in the images require publication review. The four VitaLoom illustrations present UI concepts and example values. The walkthrough separately shows the team application.

The original Speaking AI architecture image is absent from the checkout. [SpeakingArchitecture.astro](../../project/src/components/project/SpeakingArchitecture.astro) supplies an accessible SVG based on the documented runtime flows. The media publication and delivery decisions are tracked in [Missing assets and launch items](../validation/MISSING_ASSETS.md).
