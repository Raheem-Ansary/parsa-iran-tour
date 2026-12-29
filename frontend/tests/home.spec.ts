import { expect, test } from "@playwright/test";
import { locales, direction } from "../lib/locales";
for (const locale of locales) {
  test(locale + " homepage", async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/" + locale + "/");
    const root = page.locator("html");
    await expect(root).toHaveAttribute("dir", direction(locale));
    await expect(root).toHaveAttribute("lang", locale);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("header,main > section,footer")).toHaveCount(9);
    await expect(page.locator("link[hreflang]")).toHaveCount(4);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(page.locator(".channels button:disabled")).toHaveCount(3);
    for (const width of [375, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: width === 375 ? 812 : 960 });
      // Start with a stable srcset selection before decoding each responsive image.
      if (width !== 375) await page.reload();
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = "eager";
            return img.decode().catch(() => {
              throw new Error("Failed to decode " + img.currentSrc);
            });
          }),
        );
      });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      expect(
        await page
          .locator(".masthead__content")
          .evaluate((node) => getComputedStyle(node).direction),
      ).toBe(direction(locale));
      await page.evaluate(() => {
        if (document.activeElement instanceof HTMLElement)
          document.activeElement.blur();
      });
      const geometry = await page.locator(".masthead").evaluate((element) => {
        function rect(selector: string) {
          return element.querySelector(selector)!.getBoundingClientRect();
        }
        const copy = rect(".masthead__content"),
          photo = rect(".photo-frame"),
          preview = rect(".preview-photo"),
          bar = rect(".inquiryBar");
        return {
          photoBeforeCopy: photo.bottom <= copy.top,
          sideBySide: copy.right <= photo.left || copy.left >= photo.right,
          raisedPanel:
            photo.left < bar.right &&
            photo.right > bar.left &&
            photo.bottom > bar.top &&
            photo.top < bar.bottom,
          visiblePhoto: (bar.top - photo.top) / photo.height,
          mainWider: photo.width > preview.width && preview.width > 0,
          clipped:
            element.querySelector(".button-grid")!.scrollWidth > bar.width,
        };
      });
      expect(geometry.visiblePhoto).toBeGreaterThan(0.72);
      expect(geometry.mainWider).toBe(true);
      expect(geometry.clipped).toBe(false);
      expect(geometry.photoBeforeCopy).toBe(width < 768);
      expect(geometry.sideBySide).toBe(width >= 768);
      expect(geometry.raisedPanel).toBe(width >= 768);
      await page.screenshot({
        path: testInfo.outputPath(locale + "-" + width + ".png"),
        fullPage: true,
      });
      if (width === 375 || width === 1440) {
        if (width === 375) await page.locator("#menu-toggle").click();
        await page.locator("#tours-toggle").press("Enter");
        await expect(page.locator("#subnav")).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(page.locator("#subnav")).toBeHidden();
        if (width === 375) await page.keyboard.press("Escape");
        const title = await page.locator("h1").boundingBox();
        await page.locator(".slide-controls button").last().click();
        await expect(page.locator(".masthead img.current")).toHaveAttribute(
          "src",
          /tiles/,
        );
        expect(await page.locator("h1").boundingBox()).toEqual(title);
        await page.keyboard.press(
          direction(locale) === "rtl" ? "ArrowRight" : "ArrowLeft",
        );
        await expect(page.locator(".masthead img.current")).toHaveAttribute(
          "src",
          /shrine/,
        );
        await page.locator(".preview-photo").click();
        await expect(page.locator(".masthead img.current")).toHaveAttribute(
          "src",
          /tiles/,
        );
      }
    }
    await page.locator("#visa button").first().click();
    await expect(page.locator("#visa dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#visa dialog")).toBeHidden();
    const preferences = page.locator(".inquiryBar select");
    const selections = ["private", "rail", "tus"];
    for (const [i, value] of selections.entries())
      await preferences.nth(i).selectOption(value);
    await page.locator(".masthead .button").click();
    for (const select of await preferences.all()) {
      await expect(page.locator("#contact .selection")).toContainText(
        await select.locator("option:checked").innerText(),
      );
    }
    await expect(page.locator("#contact")).toBeInViewport();
    await page.locator("#lang-toggle").click();
    const to = locale === "fa" ? "en" : "fa";
    await page.locator('#langs [lang="' + to + '"]').click();
    await expect(page).toHaveURL(new RegExp("/" + to + "/#contact$"));
    await page.locator("#road a").click();
    await expect(page).toHaveURL(/mashhad-tours\/#road$/);
    await expect(page.locator("#road")).toBeInViewport();
    await page.locator("#lang-toggle").click();
    await page.locator('#langs [lang="' + locale + '"]').click();
    await expect(page).toHaveURL(
      new RegExp("/" + locale + "/mashhad-tours/#road$"),
    );
    expect(errors).toEqual([]);
  });
}

test("unknown languages and unpublished metadata", async ({ request }) => {
  const home = await request.get("/", { maxRedirects: 0 });
  expect(home.headers().location).toBe("/en/");
  expect((await request.get("/zz/")).status()).toBe(404);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
    "<loc>",
  );
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /",
  );
});
