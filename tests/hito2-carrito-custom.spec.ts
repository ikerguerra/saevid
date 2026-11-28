// @spec docs/10-criterios-de-aceptacion/carrito/CA-CAR-001.md
// @spec docs/10-criterios-de-aceptacion/personalizacion/CA-PER-001.md
import { expect, test } from "@playwright/test";

test.describe("Hito 2: Carrito Drawer, Cupones en Servidor y Saevid Custom Studio", () => {
  test("Compra rápida desde portada abre Drawer, permite cambiar a Brillo y persiste tras recarga", async ({
    page,
  }) => {
    await page.goto("/es");

    // Botón de compra rápida en Saevid Alien
    await page.locator('button[data-quick-add="alien"]').click();

    const drawer = page.locator("#cart-drawer");
    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText("Saevid Alien");
    await expect(drawer).toContainText("189,00 €");

    // Cambiar acabado a Brillo dentro del Drawer
    await drawer.locator('button[data-action="to-gloss"]').click();
    await expect(drawer).toContainText("Brillo");

    // Cerrar y recargar -> el contador del header persiste en 1 y 189,00 €
    await page.click("#cart-drawer-close");
    await page.reload();
    await expect(page.locator("#header-cart-count")).toHaveText("1");
    await expect(page.locator("#header-cart-total")).toHaveText("189,00 €");
  });

  test("Validación en servidor de cupón válido (SAEVID10) y rechazo de cupón caducado (422)", async ({
    page,
  }) => {
    await page.goto("/es/sillines/alien");
    await page.click("#pdp-add-btn");
    await expect(page.locator("#cart-drawer")).toBeVisible();

    await page.goto("/es/carrito");
    await expect(page.locator("#summary-subtotal")).toHaveText("189,00 €");

    // Cupón válido SAEVID10 (10 % = 18,90 €)
    await page.fill("#coupon-code-input", "SAEVID10");
    await page.click("#coupon-apply-btn");
    await expect(page.locator("#summary-discount-val")).toHaveText("-18,90 €");
    await expect(page.locator("#summary-total")).toHaveText("170,10 €");

    // Cupón caducado -> rechazo 422 y subtotal intacto
    await page.fill("#coupon-code-input", "CADUCADO");
    await page.click("#coupon-apply-btn");
    await expect(page.locator("#coupon-feedback")).toContainText("caducado");
    await expect(page.locator("#summary-total")).toHaveText("189,00 €");
  });

  test("Preselección contextual en Saevid Custom Studio, validación de archivo y envío exitoso", async ({
    page,
  }) => {
    await page.goto("/es/personalizacion?modelo=alien&acabado=gloss");
    await expect(page.locator("#cs-model")).toHaveValue("alien");
    await expect(page.locator("#cs-finish")).toHaveValue("gloss");

    // Rechazo de archivo inválido (.exe)
    await page.fill(
      "#cs-description",
      "Franja bronce anodizado sobre carbono visto",
    );
    await page.fill("#cs-name", "Carlos Martínez");
    await page.fill("#cs-email", "carlos@ejemplo.es");
    await page.setInputFiles("#cs-attachment", {
      name: "virus.exe",
      mimeType: "application/x-msdownload",
      buffer: Buffer.from("bad-file"),
    });
    await page.click("#cs-submit");
    await expect(page.locator("#cs-error")).toBeVisible();
    await expect(page.locator("#cs-error")).toContainText(
      "Formato de archivo no permitido",
    );

    // Envío válido con imagen PNG pequeña
    await page.setInputFiles("#cs-attachment", {
      name: "bici.png",
      mimeType: "image/png",
      buffer: Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    });
    await page.click("#cs-submit");
    await expect(page.locator("#cs-success")).toBeVisible();
    await expect(page.locator("#cs-success-msg")).toContainText("CUST-");
  });
});
