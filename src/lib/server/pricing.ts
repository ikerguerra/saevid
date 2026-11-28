// @spec docs/07-requisitos-no-funcionales/SEG/RNF-SEG-005.md
// @spec docs/06-requisitos-funcionales/carrito/RF-CAR-002.md
// @spec docs/06-requisitos-funcionales/checkout/RF-CHK-001.md
import { type FinishOption, getSaddleBySlug } from "../../data/catalog";

export interface CartLineInput {
  slug: string;
  finish: FinishOption | "color";
  quantity: number;
}

export interface CouponRecord {
  code: string;
  discountType: "percent" | "fixed_cents";
  value: number;
  minOrderCents: number;
  active: boolean;
  expiresAt: string | null;
}

export type ShippingZone =
  | "espana_peninsula"
  | "espana_islas"
  | "union_europea"
  | "internacional";

export const SHIPPING_RATES_CENTS: Record<
  ShippingZone,
  { labelEs: string; labelEn: string; cents: number }
> = {
  // Hipótesis PA-006 parametrizable
  espana_peninsula: {
    labelEs: "España Peninsular",
    labelEn: "Mainland Spain",
    cents: 0,
  },
  espana_islas: {
    labelEs: "Baleares, Canarias, Ceuta y Melilla",
    labelEn: "Balearic & Canary Islands",
    cents: 1200,
  },
  union_europea: {
    labelEs: "Unión Europea",
    labelEn: "European Union",
    cents: 1500,
  },
  internacional: {
    labelEs: "Internacional",
    labelEn: "Worldwide",
    cents: 2900,
  },
};

const EU_COUNTRY_CODES = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "SE",
]);

export function detectShippingZone(
  countryCode: string,
  postalCode: string,
): ShippingZone {
  const country = countryCode.trim().toUpperCase();
  const cp = postalCode.trim();

  if (country === "ES" || country === "ESP" || country === "ESPAÑA") {
    const prefix2 = cp.slice(0, 2);
    if (["07", "35", "38", "51", "52"].includes(prefix2)) {
      return "espana_islas";
    }
    return "espana_peninsula";
  }

  if (EU_COUNTRY_CODES.has(country)) {
    return "union_europea";
  }

  return "internacional";
}

export function calculateCatalogSubtotalCents(lines: CartLineInput[]): {
  subtotalCents: number;
  resolvedLines: Array<{
    slug: string;
    name: string;
    finish: CartLineInput["finish"];
    quantity: number;
    unitPriceCents: number;
    lineTotalCents: number;
  }>;
} {
  let subtotalCents = 0;
  const resolvedLines: Array<{
    slug: string;
    name: string;
    finish: CartLineInput["finish"];
    quantity: number;
    unitPriceCents: number;
    lineTotalCents: number;
  }> = [];

  for (const line of lines) {
    const saddle = getSaddleBySlug(line.slug);
    if (!saddle || line.quantity < 1 || line.quantity > 20) {
      throw new Error(`Producto o cantidad inválida: ${line.slug}`);
    }
    const unitPriceCents = saddle.priceCents;
    const lineTotalCents = unitPriceCents * line.quantity;
    subtotalCents += lineTotalCents;
    resolvedLines.push({
      slug: saddle.slug,
      name: saddle.name,
      finish: line.finish,
      quantity: line.quantity,
      unitPriceCents,
      lineTotalCents,
    });
  }

  return { subtotalCents, resolvedLines };
}

export function applyCouponDiscountCents(
  subtotalCents: number,
  coupon: CouponRecord,
):
  | { valid: true; discountCents: number; netSubtotalCents: number }
  | { valid: false; reasonEs: string; reasonEn: string } {
  if (!coupon.active) {
    return {
      valid: false,
      reasonEs: "Este código promocional no está activo.",
      reasonEn: "This promo code is not active.",
    };
  }

  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
    return {
      valid: false,
      reasonEs: "Este código promocional ha caducado.",
      reasonEn: "This promo code has expired.",
    };
  }

  if (subtotalCents < coupon.minOrderCents) {
    const minEur = (coupon.minOrderCents / 100).toFixed(2).replace(".", ",");
    return {
      valid: false,
      reasonEs: `Pedido mínimo de ${minEur} € requerido para este cupón.`,
      reasonEn: `Minimum order of €${(coupon.minOrderCents / 100).toFixed(2)} required for this code.`,
    };
  }

  const rawDiscount =
    coupon.discountType === "percent"
      ? Math.round((subtotalCents * coupon.value) / 100)
      : coupon.value;

  const discountCents = Math.min(subtotalCents, Math.max(0, rawDiscount));
  return {
    valid: true,
    discountCents,
    netSubtotalCents: Math.max(0, subtotalCents - discountCents),
  };
}
