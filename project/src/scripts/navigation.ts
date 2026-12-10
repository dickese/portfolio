export function installNavigation() {
  const navbar = document.querySelector<HTMLElement>("[data-navbar]");
  if (!navbar || navbar.dataset.initialized) return;
  navbar.dataset.initialized = "true";

  function activate() {
    const controller = new AbortController();
    const { signal } = controller;
    const menu =
      navbar?.querySelector<HTMLDetailsElement>("[data-mobile-menu]");
    const summary = menu?.querySelector("summary");
    const links = Array.from(
      navbar?.querySelectorAll<HTMLAnchorElement>("[data-section]") ?? [],
    );
    const ids = [...new Set(links.map((link) => link.dataset.section ?? ""))];
    const sections = ids.flatMap((id) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    const setCurrent = (id: string) => {
      for (const link of links) {
        if (link.dataset.section === id)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };

    if (menu && summary) {
      const updateExpanded = () =>
        summary.setAttribute("aria-expanded", String(menu.open));
      updateExpanded();
      menu.addEventListener("toggle", updateExpanded, { signal });
      menu.addEventListener(
        "keydown",
        (event) => {
          if (event.key !== "Escape" || !menu.open) return;
          menu.open = false;
          summary.focus();
        },
        { signal },
      );
      document.addEventListener(
        "click",
        (event) => {
          if (
            menu.open &&
            event.target instanceof Node &&
            !menu.contains(event.target)
          )
            menu.open = false;
        },
        { signal },
      );
    }

    const explicitHash = () => {
      const id = location.hash.slice(1);
      if (ids.includes(id)) setCurrent(id);
    };
    for (const link of links) {
      link.addEventListener(
        "click",
        (event) => {
          if (
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          )
            return;
          if (menu?.contains(link)) {
            menu.open = false;
            if (location.pathname === "/" && link.hash) {
              const target = document.getElementById(link.hash.slice(1));
              target?.setAttribute("tabindex", "-1");
              requestAnimationFrame(() =>
                target?.focus({ preventScroll: true }),
              );
            }
          }
          if (navbar?.dataset.home === "true")
            setCurrent(link.dataset.section ?? "");
        },
        { signal },
      );
    }

    let observer: IntersectionObserver | undefined;
    let footerObserver: IntersectionObserver | undefined;
    if (sections.length && navbar?.dataset.home === "true") {
      const currentSection = () => {
        const readingLine = innerHeight * 0.32;
        const reachedEnd =
          Math.ceil(scrollY + innerHeight) >=
          document.documentElement.scrollHeight - 2;
        const reached = sections.filter(
          (section) => section.getBoundingClientRect().top <= readingLine,
        );
        setCurrent(
          (reachedEnd ? sections.at(-1) : reached.at(-1))?.id ?? "home",
        );
      };
      const footer = document.querySelector("footer");
      if (footer) {
        footerObserver = new IntersectionObserver(currentSection, {
          threshold: [0, 0.75, 1],
        });
        footerObserver.observe(footer);
      }
      const observeSections = () => {
        observer?.disconnect();
        observer = new IntersectionObserver(currentSection, {
          rootMargin: "0px 0px -" + Math.round(innerHeight * 0.68) + "px 0px",
        });
        sections.forEach((section) => observer?.observe(section));
      };
      observeSections();
      window.addEventListener("resize", observeSections, {
        signal,
        passive: true,
      });
      window.addEventListener("hashchange", explicitHash, { signal });
      explicitHash();
    }

    window.addEventListener(
      "pagehide",
      () => {
        observer?.disconnect();
        footerObserver?.disconnect();
        controller.abort();
      },
      { signal, once: true },
    );
  }

  activate();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) activate();
  });
}
