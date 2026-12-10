# Test report

Tested against the production build on Windows 11 with an Intel Core i5-12500H, Node 24.19.0 and npm 11.17.0.

| Check | Result |
| --- | --- |
| Clean dependency install | `npm ci` passed in a separate directory containing only the application files. |
| Astro development server | Reached ready state on the local development port. |
| Production build | Four static pages generated, including the 404. |
| Astro check | Zero errors, warnings or hints. |
| ESLint, Prettier and token drift | Passed. |
| Vitest | Four tests passed across two files, including mocked Clipboard API success, rejection and timed reset. |
| Playwright, Chrome 151.0.7922.140 | Seven tests passed. |
| Playwright, Firefox 159.0 | Seven tests passed. |
| Playwright, WebKit 27.2 | Seven tests passed. |
| axe-core | Zero WCAG 2.0 and 2.1 A or AA violations on each content route in the three tested engines. |
| GitHub organization links | Both supplied destinations returned HTTP 200. |

Playwright covers direct routes, the 404 response, viewport overflow at 320/375/768/1024/1440/1920px, mobile menu, Escape focus restoration, accordion, anchors, browser history, skip link, reduced motion, JavaScript-disabled navigation, and page errors. The skip-link test uses sequential Tab focus in Chrome and Firefox. In WebKit it focuses the link programmatically, then verifies that pressing Enter moves focus to the main landmark. Browser settings govern whether WebKit includes links in its sequential tab order.

Axe scanned the three content routes at 1440px. Manual screen-reader testing, physical Android Chrome and iOS Safari were unavailable. Copy controls are conditional on an approved email, so their feedback was verified with the isolated unit fixture. GitHub Actions is configured for post-push verification.
