import { afterEach, describe, expect, it, vi } from "vitest";
import { installClipboard } from "../../src/scripts/clipboard";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("email copy feedback", () => {
  it.each([
    { fails: false, message: "Email copied." },
    {
      fails: true,
      message: "Copy failed. Select the email address to copy it.",
    },
  ])(
    "announces and resets feedback when clipboard fails = $fails",
    async ({ fails, message }) => {
      vi.useFakeTimers();
      const button = Object.assign(new EventTarget(), { hidden: true });
      const status = { textContent: "" };
      const email = "portfolio@example.invalid";
      const writeText = vi.fn(async () => {
        if (fails) throw new Error("Permission denied");
      });
      const root = {
        dataset: { clipboard: email },
        querySelector: (selector: string) =>
          selector === "button" ? button : status,
      };
      vi.stubGlobal("document", { querySelector: () => root });
      vi.stubGlobal("navigator", { clipboard: { writeText } });
      vi.stubGlobal(
        "window",
        Object.assign(new EventTarget(), { isSecureContext: true }),
      );

      installClipboard();
      expect(button.hidden).toBe(false);
      button.dispatchEvent(new Event("click"));
      await Promise.resolve();
      expect(writeText).toHaveBeenCalledWith(email);
      expect(status.textContent).toBe(message);

      await vi.advanceTimersByTimeAsync(2000);
      expect(status.textContent).toBe("");
    },
  );
});
