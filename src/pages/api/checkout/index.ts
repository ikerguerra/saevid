// @spec docs/06-requisitos-funcionales/checkout/RF-CHK-001.md
// @spec docs/06-requisitos-funcionales/checkout/RF-CHK-002.md
// @spec docs/07-requisitos-no-funcionales/SEG/RNF-SEG-005.md
import type { APIRoute } from "astro";
import { z } from "zod";
import {
  applyCouponDiscountCents,
  calculateCatalogSubtotalCents,
  detectShippingZone,
  SHIPPING_RATES_CENTS,
} from "../../../lib/server/pricing";
import {
  confirmOrderPaymentIdempotent,
  createOrder,
  findCouponByCode,
} from "../../../lib/server/repo";
import {
  cartLineSchema,
  isSameHostOrigin,
} from "../../../lib/server/validation";

export const prerender = false;

const bodySchema = z.object({
  idempotencyKey: z.string().min(8).max(80),
  items: z.array(cartLineSchema).min(1).max(30),
  couponCode: z.string().max(40).nullable().optional(),
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.email(),
  address: z.string().trim().min(4).max(200),
  city: z.string().trim().min(2).max(100),
  postalCode: z.string().trim().min(3).max(12),
  country: z.string().trim().length(2),
  paymentMethod: z.enum(["card", "wallet", "bizum", "paypal"]),
  simulateFailure: z.boolean().optional(),
});

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export const POST: APIRoute = async ({ request }) => {
  if (!isSameHostOrigin(request)) {
    return json({ ok: false, error: "forbidden" }, 403);
  }
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }
  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        error: "validation",
        fields: parsed.error.issues.map((i) => i.path.join(".")),
      },
      400,
    );
  }
  const d = parsed.data;
  const { subtotalCents, resolvedLines } = calculateCatalogSubtotalCents(
    d.items,
  );
  let discountCents = 0;
  let couponCode: string | null = null;
  if (d.couponCode) {
    const coupon = await findCouponByCode(d.couponCode);
    if (coupon) {
      const r = applyCouponDiscountCents(subtotalCents, coupon);
      if (r.valid) {
        discountCents = r.discountCents;
        couponCode = coupon.code;
      }
    }
  }
  const country = d.country.toUpperCase();
  const zone = detectShippingZone(country, d.postalCode);
  const shippingCents = SHIPPING_RATES_CENTS[zone].cents;
  const totalCents = subtotalCents - discountCents + shippingCents;

  const order = await createOrder({
    idempotencyKey: d.idempotencyKey,
    lines: resolvedLines.map((l) => ({
      slug: l.slug,
      name: l.name,
      finish: l.finish,
      quantity: l.quantity,
      unitPriceCents: l.unitPriceCents,
    })),
    subtotalCents,
    discountCents,
    shippingCents,
    totalCents,
    couponCode,
    shippingZone: zone,
    customerName: d.customerName,
    customerEmail: d.customerEmail,
    address: d.address,
    city: d.city,
    postalCode: d.postalCode,
    country,
    paymentMethod: d.paymentMethod,
  });

  if (d.simulateFailure) {
    return json(
      {
        ok: false,
        error: "payment_declined",
        orderId: order.id,
        retryable: true,
      },
      402,
    );
  }
  const { order: paid } = await confirmOrderPaymentIdempotent(order.id);
  return json({
    ok: true,
    orderId: order.id,
    reference: order.reference,
    status: paid?.status ?? order.status,
    totalCents: order.totalCents,
    shippingCents,
    shippingZone: zone,
  });
};
