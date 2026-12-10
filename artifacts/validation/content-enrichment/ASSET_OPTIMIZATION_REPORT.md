# Asset optimization

Astro Picture emits sized AVIF and WebP through Sharp. Product covers use separate styles for desktop screenshots, portrait UI concepts, and legacy concept artwork. Only concept artwork uses the original blend and mask. The product captures preserve their supplied colors and intrinsic aspect ratios. Detailed EngoLearn figures link to a larger optimized WebP for intentional viewing.

All figures reserve their geometry. The hero and one case-study cover receive eager priority. The gallery and demo poster are lazy. VitaLoom’s cover and feature gallery reuse the same portrait variants when viewport sizing selects the same file. The preview screenshots and generated HTML use the optimized URLs.

| Asset | Source bytes | Largest delivered variant | Limit |
| --- | ---: | ---: | ---: |
| Graphite | 69,868 | 45,108 B | 250,000 B |
| EngoLearn landing | 682,437 | 66,192 B | 200,000 B |
| Speaking workspace | 108,456 | 50,604 B | 200,000 B |
| Speaking assessment | 112,985 | 57,419 B | 200,000 B |
| Topic discovery | 879,969 | 89,816 B | 200,000 B |
| Sleep tracking | 1,579,657 | 56,608 B | 200,000 B |
| Sleep journal | 1,579,015 | 55,838 B | 200,000 B |
| Water tracking | 1,687,272 | 57,636 B | 200,000 B |
| Water progress | 1,437,390 | 45,540 B | 200,000 B |
| Walkthrough poster | 22,254 | 25,402 B | 100,000 B |

The historical EngoLearn and VitaLoom concept artwork maxima were 30,268 B and 24,296 B. The new imagery adds product detail within the existing budgets. The graphite maximum matches the historical build. The budget script also checks the two concept fallbacks when emitted. Astro retains source copies of imported images in build output. The page markup and the user-initiated larger screenshot links select only optimized derivatives.

The walkthrough is a 38,204,927-byte original MP4. Chrome reported 1920 × 1080 and 200.167 seconds. The poster comes from a decoded 0.2-second frame, resized to 960 × 540. The checkout preserves the original video and includes no second MP4 in Git. The local build output holds one copy. Public hosting and media review are tracked in [Missing assets and launch items](../MISSING_ASSETS.md).
