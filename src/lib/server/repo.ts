// @spec docs/12-decisiones/ADR-002.md
// @spec docs/09-modelo-de-datos/entidades/Cupon.md
// @spec docs/09-modelo-de-datos/entidades/SolicitudCustom.md
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { CouponRecord } from "./pricing";

export interface CustomRequestRecord {
  id: string;
  trackingCode: string;
  modelSlug: string;
  finish: "matte" | "gloss";
  level: "color_serie" | "grafica_medida" | "replica_cuadro";
  description: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  attachmentName: string | null;
  attachmentStoredPath: string | null;
  status:
    | "pendiente"
    | "en_revision"
    | "presupuestada"
    | "aceptada"
    | "descartada";
  createdAt: string;
}

export interface EmailOutboxRecord {
  id: string;
  to: string;
  subject: string;
  bodyText: string;
  createdAt: string;
}

export type OrderStatus =
  | "pendiente_pago"
  | "pagado"
  | "preparando"
  | "enviado"
  | "entregado"
  | "cancelado";

export interface OrderRecord {
  id: string;
  reference: string;
  idempotencyKey: string;
  status: OrderStatus;
  lines: {
    slug: string;
    name: string;
    finish: string;
    quantity: number;
    unitPriceCents: number;
  }[];
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
  couponCode: string | null;
  shippingZone: string;
  customerName: string;
  customerEmail: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: string;
  createdAt: string;
  paidAt: string | null;
}

interface StoreState {
  coupons: CouponRecord[];
  customRequests: CustomRequestRecord[];
  emailOutbox: EmailOutboxRecord[];
  orders: OrderRecord[];
}

const DATA_DIR = process.env.SAEVID_DATA_DIR
  ? path.resolve(process.env.SAEVID_DATA_DIR)
  : process.env.VERCEL
    ? path.join(os.tmpdir(), "saevid-data")
    : path.resolve(process.cwd(), ".data");
const STORE_PATH = path.join(DATA_DIR, "saevid-store.json");
const UPLOADS_DIR = path.join(DATA_DIR, "custom-uploads");

const INITIAL_STORE: StoreState = {
  coupons: [
    {
      code: "SAEVID10",
      discountType: "percent",
      value: 10,
      minOrderCents: 0,
      active: true,
      expiresAt: null,
    },
    {
      code: "GIJON20",
      discountType: "fixed_cents",
      value: 2000,
      minOrderCents: 15000,
      active: true,
      expiresAt: null,
    },
    {
      code: "CADUCADO",
      discountType: "percent",
      value: 15,
      minOrderCents: 0,
      active: true,
      expiresAt: "2024-01-01T00:00:00.000Z",
    },
  ],
  customRequests: [],
  emailOutbox: [],
  orders: [],
};

async function readStore(): Promise<StoreState> {
  try {
    const raw = await readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<StoreState>;
    return {
      coupons: parsed.coupons ?? INITIAL_STORE.coupons,
      customRequests: parsed.customRequests ?? [],
      emailOutbox: parsed.emailOutbox ?? [],
      orders: parsed.orders ?? [],
    };
  } catch {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(
      STORE_PATH,
      JSON.stringify(INITIAL_STORE, null, 2),
      "utf-8",
    );
    return structuredClone(INITIAL_STORE);
  }
}

async function writeStore(state: StoreState): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(STORE_PATH, JSON.stringify(state, null, 2), "utf-8");
}

export async function findCouponByCode(
  rawCode: string,
): Promise<CouponRecord | null> {
  const normalized = rawCode.trim().toUpperCase();
  const state = await readStore();
  return state.coupons.find((c) => c.code.toUpperCase() === normalized) ?? null;
}

export async function saveCustomAttachment(
  file: File,
): Promise<{ name: string; storedPath: string }> {
  await mkdir(UPLOADS_DIR, { recursive: true });
  const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
  const safeName = `${randomUUID()}.${ext}`;
  const fullPath = path.join(UPLOADS_DIR, safeName);
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(fullPath, buffer);
  return { name: file.name.slice(0, 120), storedPath: safeName };
}

async function unlocked_createCustomRequest(
  input: Omit<
    CustomRequestRecord,
    "id" | "trackingCode" | "status" | "createdAt"
  >,
): Promise<CustomRequestRecord> {
  const state = await readStore();
  const seq = String(state.customRequests.length + 1).padStart(4, "0");
  const record: CustomRequestRecord = {
    ...input,
    id: randomUUID(),
    trackingCode: `CUST-${new Date().getFullYear()}-${seq}`,
    status: "pendiente",
    createdAt: new Date().toISOString(),
  };
  state.customRequests.unshift(record);
  state.emailOutbox.unshift({
    id: randomUUID(),
    to: record.customerEmail,
    subject: `Saevid Custom Studio — Solicitud recibida (${record.trackingCode})`,
    bodyText: `Hemos recibido tu solicitud para ${record.modelSlug} (${record.finish}). Referencia: ${record.trackingCode}.`,
    createdAt: record.createdAt,
  });
  await writeStore(state);
  return record;
}

// ---------- Hito 3: pedidos, backoffice ----------

async function unlocked_createOrder(
  input: Omit<
    OrderRecord,
    "id" | "reference" | "status" | "createdAt" | "paidAt"
  >,
): Promise<OrderRecord> {
  const state = await readStore();
  const existing = state.orders.find(
    (o) => o.idempotencyKey === input.idempotencyKey,
  );
  if (existing) return existing;
  const seq = String(state.orders.length + 1).padStart(4, "0");
  const order: OrderRecord = {
    ...input,
    id: randomUUID(),
    reference: `SV-${new Date().getFullYear()}-${seq}`,
    status: "pendiente_pago",
    createdAt: new Date().toISOString(),
    paidAt: null,
  };
  state.orders.unshift(order);
  await writeStore(state);
  return order;
}

async function unlocked_confirmOrderPaymentIdempotent(
  orderId: string,
): Promise<{ order: OrderRecord | null; alreadyPaid: boolean }> {
  const state = await readStore();
  const order = state.orders.find((o) => o.id === orderId) ?? null;
  if (!order) return { order: null, alreadyPaid: false };
  if (order.status !== "pendiente_pago") return { order, alreadyPaid: true };
  order.status = "pagado";
  order.paidAt = new Date().toISOString();
  state.emailOutbox.unshift({
    id: randomUUID(),
    to: order.customerEmail,
    subject: `Saevid — Pedido confirmado (${order.reference})`,
    bodyText: `Gracias ${order.customerName}. Hemos recibido el pago de tu pedido ${order.reference} por ${(order.totalCents / 100).toFixed(2)} EUR.`,
    createdAt: order.paidAt,
  });
  await writeStore(state);
  return { order, alreadyPaid: false };
}

export async function getOrder(orderId: string): Promise<OrderRecord | null> {
  const state = await readStore();
  return state.orders.find((o) => o.id === orderId) ?? null;
}

export async function listOrders(): Promise<OrderRecord[]> {
  return (await readStore()).orders;
}

async function unlocked_updateOrderStatus(
  orderId: string,
  status: OrderStatus,
): Promise<boolean> {
  const state = await readStore();
  const order = state.orders.find((o) => o.id === orderId);
  if (!order) return false;
  order.status = status;
  await writeStore(state);
  return true;
}

export async function listCustomRequests(): Promise<CustomRequestRecord[]> {
  return (await readStore()).customRequests;
}

async function unlocked_updateCustomRequestStatus(
  id: string,
  status: CustomRequestRecord["status"],
): Promise<boolean> {
  const state = await readStore();
  const req = state.customRequests.find((r) => r.id === id);
  if (!req) return false;
  req.status = status;
  await writeStore(state);
  return true;
}

export async function listCoupons(): Promise<CouponRecord[]> {
  return (await readStore()).coupons;
}

async function unlocked_toggleCoupon(code: string): Promise<boolean> {
  const state = await readStore();
  const coupon = state.coupons.find((c) => c.code === code);
  if (!coupon) return false;
  coupon.active = !coupon.active;
  await writeStore(state);
  return true;
}

export async function listEmailOutbox(): Promise<EmailOutboxRecord[]> {
  return (await readStore()).emailOutbox;
}

// Serializa lecturas-modificaciones-escrituras del almacén JSON (evita pérdida de actualizaciones concurrentes).
let lockChain: Promise<unknown> = Promise.resolve();
function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = lockChain.then(fn, fn);
  lockChain = run.catch(() => undefined);
  return run;
}

export const createCustomRequest = (
  ...args: Parameters<typeof unlocked_createCustomRequest>
) => locked(() => unlocked_createCustomRequest(...args));

export const createOrder = (...args: Parameters<typeof unlocked_createOrder>) =>
  locked(() => unlocked_createOrder(...args));

export const confirmOrderPaymentIdempotent = (
  ...args: Parameters<typeof unlocked_confirmOrderPaymentIdempotent>
) => locked(() => unlocked_confirmOrderPaymentIdempotent(...args));

export const updateOrderStatus = (
  ...args: Parameters<typeof unlocked_updateOrderStatus>
) => locked(() => unlocked_updateOrderStatus(...args));

export const updateCustomRequestStatus = (
  ...args: Parameters<typeof unlocked_updateCustomRequestStatus>
) => locked(() => unlocked_updateCustomRequestStatus(...args));

export const toggleCoupon = (
  ...args: Parameters<typeof unlocked_toggleCoupon>
) => locked(() => unlocked_toggleCoupon(...args));
