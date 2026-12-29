import { expect, test } from "@playwright/test";
import { direction, locales, url } from "../lib/locales";

const canonicalOrigin = "https://parsairantours.ir";

for (const locale of locales) {
  test(
    locale + " preview links, assets and headers",
    async ({ page, baseURL }) => {
      const pages = [url(locale), url(locale, "tours")];
      const anchors = new Map<string, string[]>();
      const links = new Set<string>();
      const errors: string[] = [];
      page.on("response", (response) => {
        if (response.status() >= 400) errors.push(response.url());
      });
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.route("**/*", (route) => {
        const target = new URL(route.request().url());
        if (target.origin !== new URL(baseURL!).origin) {
          errors.push(target.origin);
          return route.abort();
        }
        return route.continue();
      });
      for (const path of pages) {
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        const headers = response!.headers();
        expect(headers["x-powered-by"]).toBeUndefined();
        expect(headers["x-robots-tag"]).toContain("noindex");
        expect(headers["x-content-type-options"]).toBe("nosniff");
        expect(headers["content-security-policy"]).toContain(
          "frame-ancestors 'none'",
        );
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("html")).toHaveAttribute(
          "dir",
          direction(locale),
        );
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
          "href",
          canonicalOrigin + path,
        );
        for (const language of locales) {
          await expect(
            page.locator('link[hreflang="' + language + '"]'),
          ).toHaveAttribute(
            "href",
            canonicalOrigin +
              path.replace("/" + locale + "/", "/" + language + "/"),
          );
        }
        const ids = await page
          .locator("[id]")
          .evaluateAll((nodes) => nodes.map((n) => n.id));
        expect(new Set(ids).size).toBe(ids.length);
        anchors.set(path, ids);
        const destinations = await page
          .locator("a[href]")
          .evaluateAll((nodes) =>
            nodes.map((n) => (n as HTMLAnchorElement).href),
          );
        for (const destination of destinations) links.add(destination);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            Array.from(document.images, (image) => {
              image.loading = "eager";
              return image.decode();
            }),
          );
        });
      }
      for (const destination of links) {
        const { origin, pathname, hash } = new URL(destination);
        if (origin !== new URL(page.url()).origin) continue;
        expect(
          locales.flatMap((lang) => [url(lang), url(lang, "tours")]),
        ).toContain(pathname);
        if (hash)
          expect(anchors.get(pathname), destination).toContain(hash.slice(1));
      }
      expect(errors).toEqual([]);
    },
  );
}
