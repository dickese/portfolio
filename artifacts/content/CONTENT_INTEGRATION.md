# Dark Ocean content integration

The Astro portfolio uses this directory for verified profile copy, contribution scope, team technology evidence, and media provenance. The build resolves resources from `project/src/assets/`. The static application builds from `project/` with its existing Node and npm pins.

| Area | Implementation |
| --- | --- |
| Profile and homepage | `profile.ts` owns public identity, contact destinations, education, career direction, and Journey. Hero, About, Contact, and the footer share those values. Engineering Focus presents the human-led AI philosophy and links technical interests to project and internship work. |
| Toolkit | `toolkit.ts` prioritizes Spring Boot, React, and Docker. Supporting groups describe team project technologies. |
| Case studies | `content.config.ts` validates the Markdown project records. `ProjectLayout.astro` renders metadata, sections, gallery entries, architecture, sources, and next-project navigation. |
| Visual evidence | `project-images.ts` resolves optional image metadata at build time. Astro Picture generates responsive AVIF and WebP. EngoLearn uses product screenshots. VitaLoom uses explicitly labeled UI concept illustrations and a separate walkthrough. |
| Video | `ProjectDemo.astro` assigns the native player's source after Play or chapter activation. JavaScript-free navigation exposes a direct video link when a source is configured. |

## Local media and deployment

A normal local Astro build copies the existing MP4 once to `dist/media/vitaloom-demo.mp4`. Use `npm run preview` from `project/` to verify it. Dev uses the existing file through Vite. `PORTFOLIO_DISABLE_LOCAL_DEMO=1` disables the local source.

On Vercel, the build leaves local MP4 delivery disabled and displays the walkthrough only when the owner has configured `PORTFOLIO_DEMO_URL` with an approved HTTPS media URL. Review the media and audio first, then verify `Content-Type: video/mp4`, byte ranges and seeking on the preview origin. The browser tests and Lighthouse evidence use a local build.

See [validation](../validation/content-enrichment/IMPLEMENTATION_REPORT.md) and [launch items](../validation/MISSING_ASSETS.md) for current evidence and pending decisions.
