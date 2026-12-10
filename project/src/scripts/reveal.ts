export function installReveal() {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!targets.length || !("IntersectionObserver" in window)) return;

  let observer: IntersectionObserver | undefined;
  const animations = new Set<Animation>();

  function cleanup() {
    observer?.disconnect();
    animations.forEach((animation) => animation.cancel());
    animations.clear();
  }

  function observe() {
    cleanup();
    if (motion.matches || document.hidden) return;
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting || !(target instanceof HTMLElement)) return;
          observer?.unobserve(target);
          target.removeAttribute("data-reveal");
          if (target.getBoundingClientRect().top < innerHeight * 0.35) return;
          const style = getComputedStyle(target);
          const duration = Number.parseFloat(
            style.getPropertyValue("--motion-slow"),
          );
          const offset = style
            .getPropertyValue("--motion-reveal-translate")
            .trim();
          const animation = target.animate(
            [
              { opacity: 0.8, transform: "translateY(" + offset + ")" },
              { opacity: 1, transform: "none" },
            ],
            {
              duration,
              easing: style.getPropertyValue("--motion-easing").trim(),
            },
          );
          animations.add(animation);
          const forget = () => animations.delete(animation);
          animation.finished.then(forget, forget);
        });
      },
      { threshold: 0.1 },
    );
    targets.forEach((target) => {
      if (target.hasAttribute("data-reveal")) observer?.observe(target);
    });
  }

  observe();
  motion.addEventListener("change", observe);
  document.addEventListener("visibilitychange", observe);
  window.addEventListener("pagehide", cleanup);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) observe();
  });
}
