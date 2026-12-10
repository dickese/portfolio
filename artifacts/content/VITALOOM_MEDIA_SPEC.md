# VitaLoom — media and showcase storyboard

Status: content enrichment handoff; four user-supplied UI illustrations and one product introduction/demo video have been reviewed. Binary files will be copied manually by the owner after pulling this commit. Do not assume the files exist yet. Preserve the current Dark Ocean portfolio design and keep VitaLoom shorter than the flagship EngoLearn case study.

## Source classification and naming

These four portrait images are illustrative UI concepts supplied by the owner, not verified runtime screenshots. Do not label them as actual production screens. The video is a user-supplied product introduction/demo featuring the application in a presentation layout. Visual review sampled frames throughout the video; narration/audio has not been transcribed. Example health values in all media are illustrative/demo data, not clinical recommendations or project outcome metrics.

| Source filename | Destination relative to artifacts/content | Purpose |
| --- | --- | --- |
| image(2).webp | assets/vitaloom/water-tracking.webp | Water tracking overview, quick add and daily history |
| image(3).webp | assets/vitaloom/sleep-tracking.webp | Latest sleep, sleep goal and featured insight |
| image(4).webp | assets/vitaloom/sleep-journal.webp | Chronological sleep journal illustration |
| image(5).webp | assets/vitaloom/water-progress.webp | Weekly hydration progress, daily summary and logs |
| VitaLoom_Demo_With_Assistant.mp4 | assets/vitaloom/vitaloom-demo.mp4 | Full product walkthrough |

The Sleep Journal illustration contains Nap records; current backend documentation describes Main Sleep writes and legacy Nap records as read-only. Do not infer supported new Nap writes from the concept image. Keep captions neutral. Water values, dates and sleep improvements are examples, not measured results.

## Homepage — Selected Work

Keep the current VitaLoom project layout. Replace generic visual with a responsive paired portrait composition: Sleep Tracking and Water Tracking, contained within existing dark frames. Use one image on narrow screens if two would become illegible. Keep original colors; no forced dark-mode recoloring, no clipping meaningful content. Add small, readable "UI concept illustrations" caption near the composition.

Suggested copy:
- Title: VitaLoom — Personalized Health & Wellness Tracking Application
- Summary: Health tracking and privacy-aware AI assistance, with a focus on efficient sleep and hydration data workflows.
- Meta: Sep – Nov 2026 · Team of 2
- Feature tags: Sleep & Water Tracking · RAG · Tool Calling
- CTA: View case study (native link to /projects/vitaloom).

Do not load video or video player runtime on the homepage. Do not add an autoplay background, new carousel library, or separate media-heavy homepage section.

## Case-study sequence

1. Overview: project context, duration/team, individual end-to-end ownership of assigned features. Pair Sleep Tracking and Water Tracking visuals. Keep metadata and existing project navigation.
2. Sleep & Water Tracking: concise technical paragraph on retrieval, time-aware processing and aggregation. Two feature groups: Sleep (sleep-tracking.webp + sleep-journal.webp), Water (water-tracking.webp + water-progress.webp). Use a compact responsive gallery; 2 columns where legible, single column on mobile. Reuse assets without duplicate network fetches where practical. Provide descriptive alt text and captions, preserve intrinsic aspect ratios with object-fit: contain. No mock phone frame around images that already contain one.
3. AI Assistant: short paragraph on RAG-based FAQ assistance, native tool calling and authorized personalization; consent and backend domain checks are the key privacy boundary. Use the existing simplified conceptual diagram if available, no fabricated assistant screenshot. Link to the video chapter at ~02:45.
4. Product demo: a single 16:9 poster with clear play control below feature narrative; display "Product walkthrough · 3 min 20 sec". Include accessible chapter links/buttons and a plain-text summary. Do not attribute onboarding, Steps or Heart Rate to the owner; they are team product context shown in the video.
5. Engineering perspective and next project: concise, no invented metrics. Preserve existing footer/contact and navigation.

Suggested English captions:
- "Water tracking concept — daily intake, quick logging, and history."
- "Sleep tracking concept — latest sleep, goal progress, and insights."
- "Sleep journal concept — records grouped by date."
- "Hydration progress concept — weekly trends and daily intake history."
- "Product demo — wellness tracking and AI-assisted interactions."

## Video walkthrough and approximate chapter markers

Original metadata: MP4/H.264 video + AAC audio, 1920 × 1080, 30 fps, duration 200.17 seconds, 38,204,927 bytes (~38.2 MB). Approximate chapter anchors are based on sampled frames, not exact transitions or audio transcript. Recheck before publishing.

| Approximate seek | Chapter | Context |
| --- | --- | --- |
| 00:00 | Getting started | Onboarding |
| 00:15 | Account creation | Registration |
| 00:30 | Personalized profile | Health profile setup |
| 00:45 | Steps tracking | Team product context |
| 01:15 | Heart rate tracking | Team product context |
| 01:30 | Sleep tracking | Primary contribution area |
| 02:30 | Water tracking | Primary contribution area |
| 02:45 | AI-powered health chat | Primary contribution area |
| 03:15 | AI that takes action | Assistant demonstration |

Highlight Sleep, Water and AI chapters in the case study; optionally provide a full chapter list. Use real video frames for any poster or assistant illustration only after reviewing the selected frame for identifiers; do not fabricate runtime screenshots. Chapter buttons should load the player on user activation and seek when metadata is ready, or use a native media fragment link as a fallback. Provide keyboard controls, native playback controls, accessible button names, no autoplay and a transcript/captions if narration is present (owner or agent must verify and supply; do not invent a transcript).

## Media implementation and performance

- Originals: artifacts/content/assets/vitaloom/. Copy approved image assets into project/src/assets/projects/vitaloom/ (or existing project asset convention after inspecting it). Use Astro Image/Picture with responsive widths, explicit dimensions, WebP/AVIF where helpful. Lazy-load below fold, eager only actual LCP asset. Keep existing initial transfer and JS/CSS budgets.
- Video is 38.2 MB, not an initial page asset. Prefer a verified external video URL or suitable static/media hosting with byte-range support for deployment, after owner approval. For local preview, place the file at project/public/media/vitaloom/vitaloom-demo.mp4 (or matching existing public media convention). Do not import it into JS or embed base64. Do not assume a particular hosting plan supports this file without checking actual deployment limits.
- Use a small optimized WebP poster (target <=100 KB, derive from actual video; choose clean frame), with no video src/source attached until explicit user play activation. Then use native HTML video controls, playsinline and preload="none" as a secondary guard. No heavy player dependency. Reserve aspect ratio 16:9 to avoid CLS. On unsupported playback, offer a normal user-initiated demo link if available.
- Consider a compressed web delivery derivative (720p H.264/AAC, fast-start, quality checked); retain original separately. Do not automatically transcode or duplicate large binaries in Git or build output. The owner decides final hosting; local demo works once resource is copied. Do not publish a broken link when file missing.
- Privacy: review all frames, account/profile data, chat text, audio, credentials, tokens, and health values before publishing in the public repository or website. Replace or redact real personal data; do not claim clinical efficacy or verified production processing.

## Acceptance
- Four illustration files and video can be resolved after manual import; missing media gracefully falls back to existing labeled visuals and omits the unavailable demo CTA.
- Case study remains concise, highlights only assigned features as personal contribution, preserves responsive Dark Ocean layout.
- No video requests during initial navigation, prefetch or scroll before explicit activation; verify Network panel/E2E and initial transfer budget. Player opens and chapters seek as expected; no layout shift or inaccessible controls.
- Check mobile/desktop, keyboard, reduced motion, screenshots, build/check/lint and relevant performance gates. Report actual test results. This artifact commit does not modify or test the application.
