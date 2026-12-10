# Test results

Tested the production build on Windows with Node 24.19.0 and npm 11.17.0. The dependency lockfile and browser test configuration stayed pinned.

| Check | Result |
| --- | --- |
| `npm ci` | 823 packages installed in a clean workspace with the same manifest and lockfile. The first install in the existing checkout hit a Windows lock on native modules. The clean install supplied the dependencies for subsequent checks. |
| `npm run tokens:check` | Passed. |
| `npm run check` | Passed with zero errors, warnings, or hints. |
| `npm run lint` and `npm run format:check` | Passed. |
| `npm run test` | 7 of 7 Vitest tests passed. |
| `npm run build` | 4 static pages built. |
| `npm run budget` | All JS, CSS, image, and poster limits passed. |
| Chromium (Chrome 151.0.7922.140) | 16 Playwright tests passed. |
| Firefox 159.0 | 15 passed, 1 skipped. |
| WebKit 27.2 | 15 passed, 1 skipped. |
| axe-core | No WCAG 2.0 or 2.1 A/AA violations on the three content routes in the three tested engines in their initial states. |
| Missing-asset build | A copy of the app built with `VERCEL=1`, no hosted video configured, and no EngoLearn landing image. The EngoLearn case study and concept fallback rendered. The Vercel-context output omitted the local MP4 and walkthrough controls. |

Chromium exercises real Clipboard API permissions and verifies the copied address. The other engines skip that permission-specific check. The tests cover confirmed contact destinations and project facts, keyboard-operated menu and playback, Journey active state and anchor offset, viewport overflow, image loading and gallery reflow, reduced motion, browser history, and core content with JavaScript disabled.

In local preview the video player starts with no media source and stays dormant after scrolling. Explicit activation plays the video and seeks to each of the four verified chapter positions. The preview returned HTTP 206, `Content-Type: video/mp4`, and `Content-Range: bytes 0-31/38204927` for a 32-byte range. An unavailable source exercises the visible error and fallback link. Chromium network events and Lighthouse recorded zero initial MP4 requests. Firefox and WebKit also verified the dormant source state and actual decoding and seeking.

The managed Windows sandbox blocked Firefox startup at a registry call. The same pinned browser passed when run outside that sandbox through the approved test command. The test uses a viewport pointer click to reopen the sticky mobile menu after anchor navigation, avoiding an extra scroll from Playwright’s locator auto-scroll. The error fixture supplies an unavailable URL in the document so the native WebKit media loader also starts a real failing request.

Physical-device and manual screen-reader testing remain open. The browser accessibility scan covers the initial pages. It does not certify caption or audio-description coverage for the walkthrough.
