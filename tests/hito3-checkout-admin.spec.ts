import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ITEM = { slug: "alien", finish: "matte", quantity: 1 };
const customer = {
  customerName: "Test Usuario",
  customerEmail: "test@example.com",
  address: "Calle Falsa 123",
  city: "GijÃ³n",
  postalCode: "33201",
  country: "ES",
  paymentMethod: "card",
};

test("API checkout: pago correcto e idempotente", async ({ request }) => {
  const key = `test-key-${Date.now()}`;
  const body = { ...customer, idempotencyKey: key, items: [ITEM] };
  const r1 = await request.post("/api/checkout", { data: body });
  expect(r1.status()).toBe(200);
  const d1 = await r1.json();
  expect(d1.status).toBe("pagado");
  const r2 = await request.post("/api/checkout", { data: body });
  const d2 = await r2.json();
  expect(d2.orderId).toBe(d1.orderId);
});

test("API checkout: pago rechazado devuelve 402 reintentable", async ({
  request,
}) => {
  const r = await request.post("/api/checkout", {
    data: {
      ...customer,
      idempotencyKey: `fail-key-${Date.now()}`,
      items: [ITEM],
      simulateFailure: true,
    },
  });
  expect(r.status()).toBe(402);
  expect((await r.json()).retryable).toBe(true);
});

test("API checkout: valida datos invÃ¡lidos", async ({ request }) => {
  const r = await request.post("/api/checkout", {
    data: {
      ...customer,
      customerEmail: "x",
      idempotencyKey: "12345678",
      items: [ITEM],
    },
  });
  expect(r.status()).toBe(400);
});

test("envÃ­o: zona internacional cobra mÃ¡s que penÃ­nsula", async ({
  request,
}) => {
  const es = await (
    await request.post("/api/checkout/envio", {
      data: { items: [ITEM], country: "ES", postalCode: "33201" },
    })
  ).json();
  const us = await (
    await request.post("/api/checkout/envio", {
      data: { items: [ITEM], country: "US", postalCode: "10001" },
    })
  ).json();
  expect(us.shippingCents).toBeGreaterThan(es.shippingCents);
});

test("admin: sin sesiÃ³n redirige al login", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("admin: login correcto muestra pedidos", async ({ page }) => {
  await page.goto("/admin/login");
  await page.fill("#password", "saevid-demo-admin");
  await page.click("button[type=submit]");
  await expect(page).toHaveURL(/\/admin(\?|$)/);
  await expect(page.getByRole("heading", { name: "Pedidos" })).toBeVisible();
});

test("admin: contraseÃ±a incorrecta", async ({ page }) => {
  await page.goto("/admin/login");
  await page.fill("#password", "mal");
  await page.click("button[type=submit]");
  await expect(page.getByRole("alert")).toBeVisible();
});

test("checkout UI: carrito vacÃ­o muestra aviso", async ({ page }) => {
  await page.goto("/es/checkout");
  await expect(page.locator("#chk-empty p")).toBeVisible();
});

for (const route of [
  "/es/checkout",
  "/en/checkout",
  "/es/fabricacion-asturias",
  "/en/handcrafted-spain",
  "/admin/login",
]) {
  test(`axe sin violaciones: ${route}`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test("checkout UI: flujo completo con carrito real", async ({ page }) => {
  await page.goto("/es/sillines/alien");
  await page.evaluate(() =>
    localStorage.setItem(
      "saevid_cart_v1",
      JSON.stringify([{ slug: "alien", finish: "matte", quantity: 1 }]),
    ),
  );
  await page.goto("/es/checkout");
  await expect(page.locator("#chk-form")).toBeVisible();
  await page.fill("#c-name", "Test Usuario");
  await page.fill("#c-email", "t@example.com");
  await page.fill("#c-address", "Calle Falsa 123");
  await page.fill("#c-city", "Gijón");
  await page.fill("#c-cp", "33201");
  await page.check("#c-fail");
  await page.click("#chk-submit");
  await expect(page.locator("#chk-error")).toBeVisible();
  await page.uncheck("#c-fail");
  await page.click("#chk-submit");
  await expect(page.locator("#chk-done")).toBeVisible();
  await expect(page.locator("#chk-ref")).toContainText("SV-");
});
