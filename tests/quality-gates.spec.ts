import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/es",
  "/en",
  "/es/sillines",
  "/en/saddles",
  "/es/sillines/alien",
  "/en/saddles/delta",
  "/es/personalizacion",
  "/en/custom-studio",
  "/es/garantia",
  "/en/warranty",
  "/es/guia-compatibilidad",
  "/en/compatibility-guide",
  "/es/carrito",
  "/en/cart",
  "/aviso-legal",
  "/politica-de-privacidad",
  "/politica-de-cookies",
];

const VIEWPORTS = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

test.describe("Quality Gates: Consola, Red, Accesibilidad, Responsive y Legal", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`Salud técnica, A11y WCAG 2.1 AA, Responsive y Gate Legal en ${route}`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const badResponses: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") {
          consoleErrors.push(msg.text());
        }
      });

      page.on("response", (response) => {
        if (response.status() >= 400) {
          badResponses.push(`${response.status()} ${response.url()}`);
        }
      });

      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      expect(consoleErrors).toEqual([]);
      expect(badResponses).toEqual([]);

      // Gate Legal primera visita: 0 cookies sin consentimiento
      const cookies = await page.evaluate(() => document.cookie);
      expect(cookies).toBe("");

      // Accesibilidad WCAG 2.1 AA con Axe
      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(accessibilityScanResults.violations).toEqual([]);

      // Responsive sin desbordamiento en los 3 viewports
      for (const vp of VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        const dimensions = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(
          dimensions.scrollWidth,
          `Overflow horizontal en ${route} (${vp.name} ${vp.width}px)`,
        ).toBeLessThanOrEqual(dimensions.innerWidth);
      }
    });
  }

  test("SEO Técnico, AEO (JSON-LD) y GEO (/robots.txt y /llms.txt) en /", async ({
    page,
    request,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const seoData = await page.evaluate(() => {
      const headings = [
        ...document.querySelectorAll("h1, h2, h3, h4, h5, h6"),
      ].map((h) => Number(h.tagName.slice(1)));
      const h1Count = headings.filter((n) => n === 1).length;
      let headingJump = false;
      for (let i = 1; i < headings.length; i++) {
        if (headings[i] - headings[i - 1] > 1) {
          headingJump = true;
        }
      }

      const jsonLdScripts = [
        ...document.querySelectorAll('script[type="application/ld+json"]'),
      ];
      const jsonLdValid =
        jsonLdScripts.length > 0 &&
        jsonLdScripts.every((s) => {
          try {
            JSON.parse(s.textContent || "");
            return true;
          } catch {
            return false;
          }
        });

      return {
        title: document.title.trim(),
        description:
          document
            .querySelector('meta[name="description"]')
            ?.getAttribute("content")
            ?.trim() ?? "",
        canonical:
          document
            .querySelector('link[rel="canonical"]')
            ?.getAttribute("href")
            ?.trim() ?? "",
        h1Count,
        headingJump,
        jsonLdCount: jsonLdScripts.length,
        jsonLdValid,
      };
    });

    expect(seoData.h1Count).toBe(1);
    expect(seoData.headingJump).toBe(false);
    expect(seoData.title.length).toBeGreaterThan(0);
    expect(seoData.description.length).toBeGreaterThan(0);
    expect(seoData.canonical).toMatch(/^https?:\/\//);
    expect(seoData.jsonLdCount).toBeGreaterThan(0);
    expect(seoData.jsonLdValid).toBe(true);

    const robotsMeta = await page
      .locator('meta[name="robots"]')
      .getAttribute("content");
    expect(robotsMeta).toContain("noindex");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("User-agent:");

    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    expect(await llmsRes.text()).toContain("# ");
  });
});
