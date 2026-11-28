// @spec docs/06-requisitos-funcionales/admin/RF-ADM-001.md
import type { APIRoute } from "astro";
import { ADMIN_COOKIE, isValidSessionToken } from "../../../lib/server/auth";
import {
  type CustomRequestRecord,
  type OrderStatus,
  toggleCoupon,
  updateCustomRequestStatus,
  updateOrderStatus,
} from "../../../lib/server/repo";
import { isSameHostOrigin } from "../../../lib/server/validation";

export const prerender = false;

const ORDER_STATUSES: OrderStatus[] = [
  "pendiente_pago",
  "pagado",
  "preparando",
  "enviado",
  "entregado",
  "cancelado",
];
const CUSTOM_STATUSES: CustomRequestRecord["status"][] = [
  "pendiente",
  "en_revision",
  "presupuestada",
  "aceptada",
  "descartada",
];

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isSameHostOrigin(request))
    return new Response("forbidden", { status: 403 });
  if (!isValidSessionToken(cookies.get(ADMIN_COOKIE)?.value)) {
    return new Response("unauthorized", { status: 401 });
  }
  const form = await request.formData();
  const action = String(form.get("action") ?? "");
  const id = String(form.get("id") ?? "");
  const value = String(form.get("value") ?? "");
  let ok = false;
  if (
    action === "order_status" &&
    ORDER_STATUSES.includes(value as OrderStatus)
  ) {
    ok = await updateOrderStatus(id, value as OrderStatus);
  } else if (
    action === "custom_status" &&
    CUSTOM_STATUSES.includes(value as CustomRequestRecord["status"])
  ) {
    ok = await updateCustomRequestStatus(
      id,
      value as CustomRequestRecord["status"],
    );
  } else if (action === "toggle_coupon") {
    ok = await toggleCoupon(id);
  }
  return new Response(null, {
    status: 303,
    headers: { Location: ok ? "/admin?ok=1" : "/admin?error=1" },
  });
};
