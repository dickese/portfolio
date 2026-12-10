export function installParallax() {
  const root = document.querySelector<HTMLElement>("[data-parallax]");
  const art = root?.querySelector<HTMLElement>("[data-parallax-art]");
  if (!root || !art || !("IntersectionObserver" in window)) return;

  const preference = matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  function activate() {
    const controller = new AbortController();
    const { signal } = controller;
    let frame = 0;
    let visible = false;
    let bounds: DOMRect | undefined;
    let pointerX = 0;
    let pointerY = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      art?.style.removeProperty("transform");
      bounds = undefined;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (!visible) reset();
    });
    if (!root || !art) return;
    observer.observe(root);

    root.addEventListener(
      "pointerenter",
      () => {
        bounds = undefined;
      },
      { signal },
    );
    root.addEventListener(
      "pointermove",
      (event) => {
        if (
          !preference.matches ||
          !visible ||
          document.hidden ||
          event.pointerType === "touch"
        )
          return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          bounds ??= root.getBoundingClientRect();
          const x = Math.max(
            -0.5,
            Math.min(0.5, (pointerX - bounds.left) / bounds.width - 0.5),
          );
          const y = Math.max(
            -0.5,
            Math.min(0.5, (pointerY - bounds.top) / bounds.height - 0.5),
          );
          art.style.transform = `perspective(800px) translate3d(${x * 16}px, ${y * 16}px, 0) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
        });
      },
      { signal, passive: true },
    );
    root.addEventListener("pointerleave", reset, { signal });
    window.addEventListener(
      "scroll",
      () => {
        bounds = undefined;
      },
      { signal, passive: true },
    );
    window.addEventListener("resize", reset, { signal, passive: true });
    document.addEventListener("visibilitychange", reset, { signal });
    preference.addEventListener("change", reset, { signal });
    window.addEventListener(
      "pagehide",
      () => {
        reset();
        observer.disconnect();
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
