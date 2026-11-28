// @spec docs/12-decisiones/ADR-002.md
// @spec docs/09-modelo-de-datos/entidades/Cupon.md
// @spec docs/09-modelo-de-datos/entidades/SolicitudCustom.md
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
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

interface StoreState {
  coupons: CouponRecord[];
  customRequests: CustomRequestRecord[];
  emailOutbox: EmailOutboxRecord[];
}

const DATA_DIR = path.resolve(process.cwd(), ".data");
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
};

async function readStore(): Promise<StoreState> {
  try {
    const raw = await readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<StoreState>;
    return {
      coupons: parsed.coupons ?? INITIAL_STORE.coupons,
      customRequests: parsed.customRequests ?? [],
      emailOutbox: parsed.emailOutbox ?? [],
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

export async function createCustomRequest(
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
