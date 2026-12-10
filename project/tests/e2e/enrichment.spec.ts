import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";

test("confirmed identity, contact links and Journey are present", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByText("Nguyễn Văn Anh Đức", { exact: false }).first(),
  ).toBeVisible();
  const contact = page.locator("#contact");
  await expect(
    contact.getByRole("link", { name: "Say hello" }),
  ).toHaveAttribute("href", "mailto:nguyenvananhduc2005@gmail.com");
  await expect(contact.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/dickese",
  );
  await expect(contact.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/duc-nguyen-b042032b7/",
  );
  const internship = page.locator("#about").getByRole("article");
  await expect(internship).toContainText("Long Van System Solution");
  await expect(internship).toContainText("2 months");
  const journey = page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Journey" });
  await journey.click();
  await expect(page).toHaveURL(/#journey$/);
  await expect(journey).toHaveAttribute("aria-current", "location");
  await expect(page.locator("#journey")).not.toContainText(
    "Long Van System Solution",
  );
});

test("the mobile Journey link closes the menu and scrolls below the header", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  await expect(page.locator("#about").getByRole("article")).toBeVisible();
  const menu = page.getByLabel("Menu", { exact: true });
  await menu.click();
  const primary = page.getByRole("navigation", { name: "Primary" });
  await primary.getByRole("link", { name: "Journey" }).click();
  await expect(page).toHaveURL(/#journey$/);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  // Use viewport coordinates so Playwright does not scroll the sticky header into view.
  const bounds = await menu.boundingBox();
  expect(bounds).not.toBeNull();
  await page.mouse.click(
    bounds!.x + bounds!.width / 2,
    bounds!.y + bounds!.height / 2,
  );
  await expect(primary.getByRole("link", { name: "Journey" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  await page.keyboard.press("Escape");
  const heading = page.locator("#journey").getByRole("heading", { level: 2 });
  expect((await heading.boundingBox())!.y).toBeGreaterThan(
    (await menu.boundingBox())!.y + (await menu.boundingBox())!.height,
  );
});

for (const project of [
  {
    slug: "engolearn",
    duration: "September – December 2026",
    size: "Team of 5",
    role: "Software Developer & Technical Coordinator",
  },
  {
    slug: "vitaloom",
    duration: "September – November 2026",
    size: "Team of 2",
    role: "Software Developer",
  },
]) {
  test(`${project.slug} presents the project facts and a responsive cover`, async ({
    page,
  }) => {
    await page.goto(`/projects/${project.slug}`);
    const article = page.getByRole("article");
    for (const detail of [project.duration, project.size, project.role]) {
      await expect(article.getByText(detail, { exact: true })).toBeVisible();
    }
    if (project.slug === "vitaloom") {
      await expect(
        article.getByRole("button", { name: "Play demo", exact: true }),
      ).toBeVisible();
      return;
    }
    const cover = article.getByRole("img").first();
    await expect(cover).toBeVisible();
    await expect
      .poll(() =>
        cover.evaluate((image: HTMLImageElement) => image.naturalWidth),
      )
      .toBeGreaterThan(0);
  });
}

test("VitaLoom hero plays only on request and keeps the walkthrough separate", async ({
  page,
}) => {
  await page.goto("/projects/vitaloom");
  const hero = page.locator(".case-hero");
  const video = hero.locator("video");
  const walkthrough = page.locator("#walkthrough");
  await expect(hero.locator("figure")).toHaveCount(0);
  await expect(
    hero.getByRole("list", { name: "Walkthrough chapters" }),
  ).toHaveCount(0);
  await expect(video).not.toHaveAttribute("src");
  await expect(walkthrough.locator("video")).not.toHaveAttribute("src");
  await hero.getByRole("button", { name: "Play demo", exact: true }).click();
  await expect
    .poll(() => video.evaluate((media: HTMLVideoElement) => media.currentTime))
    .toBeGreaterThan(0);
  await expect(walkthrough.locator("video")).not.toHaveAttribute("src");
});

test("walkthrough remains dormant through scrolling and supports chapter playback", async ({
  browserName,
  page,
  request,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (/\.mp4(?:[?#]|$)/.test(request.url())) requests.push(request.url());
  });
  await page.goto("/");
  await page.goto("/projects/vitaloom");
  const player = page.locator("#walkthrough project-demo");
  const video = player.locator("video");
  await player.scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("button", { name: "Play walkthrough" }),
  ).toBeVisible();
  await expect(video).not.toHaveAttribute("src");
  await expect(video.locator("source")).toHaveCount(0);
  expect(requests).toEqual([]);

  const folder = process.env.VALIDATION_SCREENSHOTS;
  if (folder) {
    await mkdir(folder, { recursive: true });
    await player
      .locator(".cover img")
      .evaluate((image: HTMLImageElement) => image.decode());
    await player.screenshot({
      path: resolve(folder, "vitaloom-player-before.png"),
      animations: "disabled",
    });
  }

  const chapter = page.getByRole("button", { name: /Sleep tracking/i });
  await chapter.focus();
  await page.keyboard.press("Enter");
  await expect
    .poll(() =>
      video.evaluate((media) => (media as HTMLVideoElement).currentTime),
    )
    .toBeGreaterThan(85);
  await expect
    .poll(() => video.evaluate((media) => (media as HTMLVideoElement).paused))
    .toBe(false);
  await expect
    .poll(() => video.evaluate((media: HTMLVideoElement) => media.readyState))
    .toBeGreaterThanOrEqual(2);
  // WebKit's native media requests can bypass Playwright network events.
  if (browserName === "chromium") expect(requests.length).toBeGreaterThan(0);
  if (folder) {
    await video.evaluate((media: HTMLVideoElement) => media.pause());
    await player.screenshot({
      path: resolve(folder, "vitaloom-player-after.png"),
      animations: "disabled",
    });
  }
  for (const [name, seconds] of [
    ["Water Tracking", 147],
    ["AI-powered Health Chat", 165],
    ["AI That Takes Action", 195],
  ] as const) {
    await page.getByRole("button", { name: new RegExp(name, "i") }).click();
    await expect
      .poll(() =>
        video.evaluate((media) => (media as HTMLVideoElement).currentTime),
      )
      .toBeGreaterThanOrEqual(seconds);
    expect(
      await video.evaluate((media: HTMLVideoElement) => media.currentTime),
    ).toBeLessThan(seconds + 3);
  }
  const range = await request.get("/media/vitaloom-demo.mp4", {
    headers: { Range: "bytes=0-31" },
  });
  expect(range.status()).toBe(206);
  expect(range.headers()["content-type"]).toMatch(/^video\/mp4/);
  expect(range.headers()["content-range"]).toBe("bytes 0-31/38204927");
  expect(await range.body()).toHaveLength(32);
});

test("email can be copied using its keyboard action", async ({
  browserName,
  context,
  page,
}) => {
  test.skip(
    browserName !== "chromium",
    "Clipboard permission control is Chromium-specific.",
  );
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#contact").getByRole("status")).toHaveText(
    /copied/i,
  );
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "nguyenvananhduc2005@gmail.com",
  );
});

test("VitaLoom concept illustrations reflow and remain readable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/projects/vitaloom");
  const gallery = page.locator("#sleep-tracking");
  const items = gallery.locator("figure");
  await expect(items).toHaveCount(2);
  await items.last().scrollIntoViewIfNeeded();
  for (const illustration of await items.all()) {
    await expect(illustration).toContainText("UI concept illustration");
    await expect
      .poll(() =>
        illustration
          .locator("img")
          .evaluate((image: HTMLImageElement) => image.naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  const [first, second] = await Promise.all([
    items.first().boundingBox(),
    items.last().boundingBox(),
  ]);
  expect(second!.y).toBeGreaterThanOrEqual(first!.y + first!.height);

  await page.setViewportSize({ width: 1440, height: 900 });
  const [left, right] = await Promise.all([
    items.first().boundingBox(),
    items.last().boundingBox(),
  ]);
  expect(left!.y).toBe(right!.y);
  expect(right!.x).toBeGreaterThan(left!.x);
});

test("failed playback announces the problem and preserves the direct link", async ({
  page,
}) => {
  await page.route(/\/projects\/vitaloom\/?$/, async (route) => {
    const response = await route.fetch();
    const html = await response.text();
    await route.fulfill({
      response,
      body: html.replaceAll(
        'data-source="/media/vitaloom-demo.mp4"',
        'data-source="/unavailable-demo.mp4"',
      ),
    });
  });
  await page.goto("/projects/vitaloom");
  const walkthrough = page.locator("#walkthrough");
  const play = walkthrough.getByRole("button", { name: "Play walkthrough" });
  await play.click();
  await expect(
    walkthrough
      .getByRole("status")
      .filter({ hasText: "The video could not load" }),
  ).toBeVisible();
  await expect(play).toBeVisible();
  await expect(
    walkthrough.getByRole("link", { name: "Open the video directly" }),
  ).toHaveAttribute("href", /vitaloom-demo\.mp4$/);
});

test("case study and video link remain available without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    await page.goto("/projects/vitaloom");
    const walkthrough = page.locator("#walkthrough");
    await expect(
      page.getByRole("heading", { name: "Product walkthrough" }),
    ).toBeVisible();
    await expect(
      walkthrough.getByRole("link", { name: "Open the video directly" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Play walkthrough" }),
    ).toBeHidden();
    await expect(page.locator("video[src]")).toHaveCount(0);
  } finally {
    await context.close();
  }
});
