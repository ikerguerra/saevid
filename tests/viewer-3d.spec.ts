import { expect, test } from "@playwright/test";
import { isSaddle3DReady, SADDLE_CATALOG } from "../src/data/catalog";

const GALLERY_ONLY_SLUGS = new Set(["s1-2-ancho"]);

test.describe("Visor 3D de sillines — Política Cero Invención y Carga Diferida", () => {
  for (const saddle of SADDLE_CATALOG) {
    const routes = [
      { locale: "es", url: `/es/sillines/${saddle.slug}` },
      { locale: "en", url: `/en/saddles/${saddle.slug}` },
    ];

    for (const route of routes) {
      test(`${route.url} respeta estado 3D (${isSaddle3DReady(saddle) ? "activo" : "gallery-only / pendiente"}) y CWV sin precarga`, async ({
        page,
      }) => {
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];
        const eager3DRequests: string[] = [];

        page.on("console", (msg) => {
          if (msg.type() === "error") {
            consoleErrors.push(msg.text());
          }
        });
        page.on("pageerror", (err) => {
          pageErrors.push(err.message);
        });
        page.on("request", (req) => {
          const url = req.url();
          if (
            /model-viewer|saddle-viewer-3d|\/vendor\/(draco|meshopt)|\.glb(\?|$)/i.test(
              url,
            )
          ) {
            eager3DRequests.push(url);
          }
        });

        const res = await page.goto(route.url, { waitUntil: "networkidle" });
        expect(res?.status()).toBe(200);

        const mainImg = page.locator("#pdp-main-img");
        await expect(mainImg).toBeVisible();

        // Cero impacto inicial en Core Web Vitals: nunca se descarga model-viewer ni .glb al cargar la ficha
        expect(eager3DRequests).toEqual([]);
        await expect(page.locator("model-viewer")).toHaveCount(0);

        if (GALLERY_ONLY_SLUGS.has(saddle.slug) || !isSaddle3DReady(saddle)) {
          await expect(page.locator("#pdp-3d-open")).toHaveCount(0);
          await expect(page.locator("#pdp-3d-controls")).toHaveCount(0);
          await expect(page.locator("#pdp-3d-stage")).toHaveCount(0);
        } else {
          await expect(page.locator("#pdp-3d-open")).toBeVisible();
          await expect(page.locator("#pdp-3d-stage")).toBeHidden();
        }

        expect(consoleErrors).toEqual([]);
        expect(pageErrors).toEqual([]);
      });
    }
  }

  test("Galería estándar cambia #pdp-main-img al pulsar miniaturas sin errores", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/es/sillines/delta", { waitUntil: "networkidle" });
    const mainImg = page.locator("#pdp-main-img");
    const thumbs = page.locator(".pdp-thumb");
    const count = await thumbs.count();
    expect(count).toBeGreaterThan(1);

    const firstSrc = await mainImg.getAttribute("src");
    await thumbs.nth(1).click();
    const secondSrc = await mainImg.getAttribute("src");
    expect(secondSrc).toBeTruthy();
    expect(secondSrc).not.toBe(firstSrc);
    expect(consoleErrors).toEqual([]);
  });

  test("Al pulsar «Ver en 3D» en /es/sillines/delta carga el GLB bajo demanda con CLS = 0 y vuelve a fotos", async ({
    page,
  }) => {
    const delta = SADDLE_CATALOG.find((s) => s.slug === "delta");
    test.skip(!delta || !isSaddle3DReady(delta), "Delta 3D no activo");

    await page.emulateMedia({ reducedMotion: "reduce" });
    const requested3D: string[] = [];
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("request", (req) => {
      if (/\.glb(\?|$)|\/vendor\/meshopt/i.test(req.url())) {
        requested3D.push(req.url());
      }
    });

    await page.goto("/es/sillines/delta", { waitUntil: "networkidle" });
    expect(requested3D).toEqual([]);

    const openBtn = page.locator("#pdp-3d-open");
    await expect(openBtn).toBeVisible();
    const stageParent = page.locator("#pdp-3d-stage").locator("..");
    const beforeBox = await stageParent.boundingBox();

    await openBtn.click();
    const afterBox = await stageParent.boundingBox();
    expect(afterBox?.width).toBeCloseTo(beforeBox?.width ?? 0, 1);
    expect(afterBox?.height).toBeCloseTo(beforeBox?.height ?? 0, 1);

    const hasWebgl = await page.evaluate(() => {
      const c = document.createElement("canvas");
      return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    });

    if (hasWebgl) {
      await expect(page.locator("#pdp-3d-stage")).toBeVisible();
      await page.waitForFunction(
        () =>
          Boolean(
            (document.querySelector("model-viewer") as { loaded?: boolean })
              ?.loaded,
          ),
        null,
        { timeout: 25000 },
      );
      expect(
        requested3D.some((u) =>
          u.includes("/models/sillin-carbono-saevid-delta.glb"),
        ),
      ).toBe(true);
      const autoRotate = await page.evaluate(
        () =>
          (document.querySelector("model-viewer") as { autoRotate?: boolean })
            ?.autoRotate,
      );
      expect(autoRotate).toBe(false);

      await page.locator("#pdp-3d-close").click();
      await expect(page.locator("#pdp-3d-stage")).toBeHidden();
      await expect(openBtn).toBeVisible();
    } else {
      await expect(page.locator("#pdp-3d-status")).toContainText(/WebGL/i);
    }

    expect(consoleErrors).toEqual([]);
  });
});
