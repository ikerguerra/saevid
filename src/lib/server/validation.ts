// @spec docs/07-requisitos-no-funcionales/SEG/RNF-SEG-003.md
// @spec docs/06-requisitos-funcionales/personalizacion/RF-PER-001.md
// @spec docs/06-requisitos-funcionales/carrito/RF-CAR-002.md
import { z } from "zod";
import { SADDLE_CATALOG } from "../../data/catalog";

const VALID_SLUGS = new Set(SADDLE_CATALOG.map((s) => s.slug));

export const cartLineSchema = z.object({
  slug: z.string().refine((val) => VALID_SLUGS.has(val), {
    message: "Modelo de sillín no reconocido.",
  }),
  finish: z.enum(["matte", "gloss", "color"]).default("matte"),
  quantity: z.number().int().min(1).max(20),
});

export const validateCouponBodySchema = z.object({
  code: z.string().trim().min(2).max(32),
  items: z.array(cartLineSchema).min(1),
  locale: z.enum(["es", "en"]).default("es"),
});

export const customStudioSchema = z.object({
  modelSlug: z.string().refine((val) => VALID_SLUGS.has(val), {
    message: "Selecciona un modelo de sillín válido.",
  }),
  finish: z.enum(["matte", "gloss"]),
  level: z.enum(["color_serie", "grafica_medida", "replica_cuadro"]),
  description: z
    .string()
    .trim()
    .min(
      10,
      "Describe brevemente los colores o el diseño que deseas (mínimo 10 caracteres).",
    )
    .max(1500),
  customerName: z.string().trim().min(2, "Introduce tu nombre.").max(120),
  customerEmail: z
    .email("Introduce un correo electrónico válido.")
    .trim()
    .max(180),
  customerPhone: z.string().trim().max(40).optional().default(""),
  locale: z.enum(["es", "en"]).default("es"),
});

export const ALLOWED_ATTACHMENT_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/pdf",
]);

export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB

export function isSameHostOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host");
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function validateAttachmentFile(
  file: File | null,
): { ok: true } | { ok: false; errorEs: string; errorEn: string } {
  if (!file || file.size === 0) return { ok: true };

  if (file.size > MAX_ATTACHMENT_BYTES) {
    return {
      ok: false,
      errorEs: "El archivo adjunto supera el tamaño máximo permitido de 5 MB.",
      errorEn: "Attachment exceeds the 5 MB maximum file size.",
    };
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const allowedExts = new Set(["png", "jpg", "jpeg", "webp", "pdf"]);
  if (!ALLOWED_ATTACHMENT_MIME.has(file.type) || !allowedExts.has(ext)) {
    return {
      ok: false,
      errorEs:
        "Formato de archivo no permitido. Usa únicamente PNG, JPG, WebP o PDF.",
      errorEn:
        "Unsupported file format. Please upload PNG, JPG, WebP or PDF only.",
    };
  }

  return { ok: true };
}
