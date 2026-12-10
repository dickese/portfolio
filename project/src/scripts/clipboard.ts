export function installClipboard() {
  const root = document.querySelector<HTMLElement>("[data-clipboard]");
  const button = root?.querySelector<HTMLButtonElement>("button");
  const status = root?.querySelector<HTMLElement>('[role="status"]');
  const email = root?.dataset.clipboard;
  if (
    !button ||
    !status ||
    !email ||
    !navigator.clipboard ||
    !window.isSecureContext
  )
    return;

  button.hidden = false;
  let reset: ReturnType<typeof setTimeout> | undefined;
  let request = 0;
  button.addEventListener("click", async () => {
    const current = ++request;
    clearTimeout(reset);
    status.textContent = "";
    let message: string;
    try {
      await navigator.clipboard.writeText(email);
      message = "Email copied.";
    } catch {
      message = "Copy failed. Select the email address to copy it.";
    }
    if (request !== current) return;
    status.textContent = message;
    reset = setTimeout(() => {
      status.textContent = "";
    }, 2000);
  });
  window.addEventListener("pagehide", () => {
    request++;
    clearTimeout(reset);
    status.textContent = "";
  });
}
