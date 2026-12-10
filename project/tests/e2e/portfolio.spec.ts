import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", file: "homepage-desktop", heading: /Building systems/ },
  {
    path: "/projects/engolearn",
    file: "engolearn-desktop",
    heading: "EngoLearn",
  },
  { path: "/projects/vitaloom", file: "vitaloom-desktop", heading: "VitaLoom" },
];

for (const route of routes) {
  test(`static content, accessibility and responsive layout for ${route.path}`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(route.path);
    await expect(
      page.getByRole("heading", { level: 1, name: route.heading }),
    ).toBeVisible();

    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        `overflow at ${width}px`,
      ).toBeLessThanOrEqual(width);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      axe.violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map((node) => node.target),
      })),
    ).toEqual([]);
    expect(errors).toEqual([]);

    const folder = process.env.VALIDATION_SCREENSHOTS;
    if (folder) {
      await mkdir(folder, { recursive: true });
      await page.locator("img").evaluateAll((images) =>
        images.forEach((image) => {
          (image as HTMLImageElement).loading = "eager";
        }),
      );
      await page
        .locator("img")
        .evaluateAll((images) =>
          Promise.all(
            images.map((image) => (image as HTMLImageElement).decode()),
          ),
        );
      await page.screenshot({
        path: resolve(folder, route.file + ".png"),
        fullPage: true,
        animations: "disabled",
      });
      {
        await page.setViewportSize({ width: 375, height: 812 });
        await page.screenshot({
          path: resolve(
            folder,
            route.file.replace("-desktop", "-mobile") + ".png",
          ),
          fullPage: true,
          animations: "disabled",
        });
      }
    }
  });
}

test("rapid menu and accordion interactions, navigation and history", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const menu = page.getByLabel("Menu", { exact: true });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Work" })
    .click();
  await expect(page).toHaveURL(/#work$/);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("link", { name: "View EngoLearn case study" }).click();
  await expect(page).toHaveURL(/projects\/engolearn\/?$/);
  await page.goBack();
  await expect(page).toHaveURL(/#work$/);
  await page.goForward();
  await expect(page).toHaveURL(/projects\/engolearn\/?$/);
  await page.goto("/#expertise");
  const summary = page.locator("#expertise summary").nth(1);
  for (let i = 0; i < 3; i++) await summary.click();
  await expect(page.locator("#expertise details").nth(1)).toHaveAttribute(
    "open",
    "",
  );
});

test("skip link, active navigation and reduced-motion artwork", async ({
  page,
  browserName,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  // WebKit may omit links from sequential focus under its default platform settings.
  if (browserName === "webkit") await skipLink.focus();
  else await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const primary = page.getByRole("navigation", { name: "Primary" });
  await primary.getByRole("link", { name: "Work" }).click();
  await expect(primary.getByRole("link", { name: "Work" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  const art = page.locator("[data-parallax]");
  await art.hover();
  await expect(page.locator("[data-parallax-art]")).not.toHaveAttribute(
    "style",
    /transform/,
  );
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});

test("keyboard and document navigation work without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 720 },
  });
  const page = await context.newPage();
  await page.goto("/");
  await page.getByLabel("Menu", { exact: true }).click();
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Work" })
    .click();
  await page.getByRole("link", { name: "View VitaLoom case study" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "VitaLoom" }),
  ).toBeVisible();
  await context.close();
});

test("unknown routes return an accessible 404", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toEqual(404);
  await expect(
    page.getByRole("heading", { name: "Page not found." }),
  ).toBeVisible();
});
