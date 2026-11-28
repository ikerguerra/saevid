// @spec docs/06-requisitos-funcionales/checkout/RF-CHK-001.md
import type { APIRoute } from "astro";
import { z } from "zod";
import {
  applyCouponDiscountCents,
  calculateCatalogSubtotalCents,
  detectShippingZone,
  SHIPPING_RATES_CENTS,
} from "../../../lib/server/pricing";
import { findCouponByCode } from "../../../lib/server/repo";
import {
  cartLineSchema,
  isSameHostOrigin,
} from "../../../lib/server/validation";

export const prerender = false;

const schema = z.object({
  items: z.array(cartLineSchema).min(1).max(30),
  couponCode: z.string().max(40).nullable().optional(),
  country: z.string().length(2),
  postalCode: z.string().max(12),
});

const json = (d: unknown, status = 200) =>
  new Response(JSON.stringify(d), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export const POST: APIRoute = async ({ request }) => {
  if (!isSameHostOrigin(request)) return json({ ok: false }, 403);
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ ok: false }, 400);
  const { items, couponCode, country, postalCode } = parsed.data;
  const { subtotalCents } = calculateCatalogSubtotalCents(items);
  let discountCents = 0;
  if (couponCode) {
    const c = await findCouponByCode(couponCode);
    if (c) {
      const r = applyCouponDiscountCents(subtotalCents, c);
      if (r.valid) discountCents = r.discountCents;
    }
  }
  const zone = detectShippingZone(country.toUpperCase(), postalCode);
  const rate = SHIPPING_RATES_CENTS[zone];
  return json({
    ok: true,
    zone,
    zoneLabelEs: rate.labelEs,
    zoneLabelEn: rate.labelEn,
    subtotalCents,
    discountCents,
    shippingCents: rate.cents,
    totalCents: subtotalCents - discountCents + rate.cents,
  });
};
