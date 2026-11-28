// @spec docs/06-requisitos-funcionales/carrito/RF-CAR-002.md
// @spec docs/07-requisitos-no-funcionales/SEG/RNF-SEG-005.md
import type { APIRoute } from "astro";
import {
  applyCouponDiscountCents,
  calculateCatalogSubtotalCents,
} from "../../../lib/server/pricing";
import { findCouponByCode } from "../../../lib/server/repo";
import {
  isSameHostOrigin,
  validateCouponBodySchema,
} from "../../../lib/server/validation";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!isSameHostOrigin(request)) {
    return new Response(
      JSON.stringify({
        valid: false,
        error: "Origen de petición no autorizado.",
      }),
      { status: 403, headers: { "Content-Type": "application/json" } },
    );
  }
  try {
    const rawBody = await request.json();
    const parsed = validateCouponBodySchema.safeParse(rawBody);

    if (!parsed.success) {
      return new Response(
        JSON.stringify({
          valid: false,
          error:
            "Introduce un código promocional válido y al menos un artículo en el carrito.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const { code, items, locale } = parsed.data;
    const isEs = locale === "es";

    const { subtotalCents } = calculateCatalogSubtotalCents(items);
    const coupon = await findCouponByCode(code);

    if (!coupon) {
      return new Response(
        JSON.stringify({
          valid: false,
          error: isEs
            ? `El cupón "${code.toUpperCase()}" no existe o no es válido.`
            : `Promo code "${code.toUpperCase()}" does not exist or is invalid.`,
        }),
        { status: 422, headers: { "Content-Type": "application/json" } },
      );
    }

    const result = applyCouponDiscountCents(subtotalCents, coupon);
    if (!result.valid) {
      return new Response(
        JSON.stringify({
          valid: false,
          error: isEs ? result.reasonEs : result.reasonEn,
        }),
        { status: 422, headers: { "Content-Type": "application/json" } },
      );
    }

    return new Response(
      JSON.stringify({
        valid: true,
        code: coupon.code,
        subtotalCents,
        discountCents: result.discountCents,
        netSubtotalCents: result.netSubtotalCents,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch {
    return new Response(
      JSON.stringify({
        valid: false,
        error: "No se pudo validar el código promocional en este momento.",
      }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }
};
