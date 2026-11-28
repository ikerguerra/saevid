// @spec docs/10-criterios-de-aceptacion/catalogo/CA-CAT-001.md
// @spec docs/10-criterios-de-aceptacion/catalogo/CA-CAT-002.md
// @spec docs/10-criterios-de-aceptacion/catalogo/CA-CAT-003.md
import { expect, test } from "@playwright/test";

test.describe("Catálogo, Saddle Finder, Comparador de Siluetas y PDPs", () => {
  test("Conmutación ES <-> EN mantiene la ruta equivalente del producto", async ({
    page,
  }) => {
    await page.goto("/es/sillines/alien");
    await expect(page.locator("h1")).toContainText("Saevid Alien");

    await page.locator("header a", { hasText: "ES → EN" }).click();
    await expect(page).toHaveURL(/\/en\/saddles\/alien$/);
    await expect(page.locator("h1")).toContainText("Saevid Alien");
  });

  test("Filtros por disciplina/canal, estado vacío, Saddle Finder y comparador de siluetas", async ({
    page,
  }) => {
    await page.goto("/es/sillines");

    await page.selectOption("#filter-discipline", "mtb");
    await page.selectOption("#filter-cutout", "yes");
    await expect(page.locator("#catalog-count")).toContainText(
      "Mostrando 2 de 7 modelos",
    );

    // Combinación sin resultados (Triatlón + apertura + 127mm no existe) -> estado vacío guiado
    await page.selectOption("#filter-discipline", "triathlon");
    await page.selectOption("#filter-width", "127");
    await expect(page.locator("#catalog-empty")).toBeVisible();
    await page.click("#filter-reset-empty");
    await expect(page.locator("#catalog-count")).toContainText(
      "Mostrando 7 de 7 modelos",
    );

    // Saddle Finder 3 pasos -> Delta (Carretera/Triatlón + sin apertura + corto)
    await page.click('.finder-opt[data-step="1"][data-value="triathlon"]');
    await page.click('.finder-opt[data-step="2"][data-value="no"]');
    await page.click('.finder-opt[data-step="3"][data-value="short"]');
    await expect(page.locator("#finder-rec-name")).toContainText(
      "Saevid Delta",
    );
    await expect(page.locator("#finder-rec-link")).toHaveAttribute(
      "href",
      "/es/sillines/delta",
    );

    // Comparador de siluetas a escala (Alien vs SCR = +30 mm largo, +16 mm ancho)
    await expect(page.locator("#sil-delta")).toContainText("+30 mm");
    await expect(page.locator("#sil-delta")).toContainText("+16 mm");
  });

  test("Ficha PDP muestra Buy Box arriba, variantes y enlace preseleccionado a Custom Studio", async ({
    page,
  }) => {
    await page.goto("/es/sillines/s1-2");
    await expect(page.locator("h1")).toContainText("Saevid S1.2");

    // Enlace a variante hermana S1.2 Ancho
    await expect(
      page.locator('a[href="/es/sillines/s1-2-ancho"]').first(),
    ).toBeVisible();

    // Cambiar acabado a Brillo actualiza enlace a Custom Studio
    await page.click('.pdp-finish-btn[data-finish="gloss"]');
    await expect(page.locator("#pdp-custom-link")).toHaveAttribute(
      "href",
      "/es/personalizacion?modelo=s1-2&acabado=gloss",
    );
  });
});
