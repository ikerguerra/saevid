// @spec docs/06-requisitos-funcionales/personalizacion/RF-PER-001.md
// @spec docs/07-requisitos-no-funcionales/SEG/RNF-SEG-003.md
import type { APIRoute } from "astro";
import {
  createCustomRequest,
  saveCustomAttachment,
} from "../../lib/server/repo";
import {
  customStudioSchema,
  isSameHostOrigin,
  validateAttachmentFile,
} from "../../lib/server/validation";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!isSameHostOrigin(request)) {
    return new Response(
      JSON.stringify({ ok: false, error: "Origen de petición no autorizado." }),
      { status: 403, headers: { "Content-Type": "application/json" } },
    );
  }
  try {
    const formData = await request.formData();
    const locale = formData.get("locale") === "en" ? "en" : "es";
    const isEs = locale === "es";

    const rawInput = {
      modelSlug: String(formData.get("modelSlug") ?? ""),
      finish: String(formData.get("finish") ?? "matte"),
      level: String(formData.get("level") ?? "grafica_medida"),
      description: String(formData.get("description") ?? ""),
      customerName: String(formData.get("customerName") ?? ""),
      customerEmail: String(formData.get("customerEmail") ?? ""),
      customerPhone: String(formData.get("customerPhone") ?? ""),
      locale,
    };

    const parsed = customStudioSchema.safeParse(rawInput);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return new Response(
        JSON.stringify({
          ok: false,
          field: firstIssue?.path[0] ? String(firstIssue.path[0]) : undefined,
          error:
            firstIssue?.message ||
            (isEs
              ? "Revisa los campos obligatorios."
              : "Please check required fields."),
        }),
        { status: 422, headers: { "Content-Type": "application/json" } },
      );
    }

    const rawFile = formData.get("attachment");
    const attachment = rawFile instanceof File ? rawFile : null;
    const fileValidation = validateAttachmentFile(attachment);

    if (!fileValidation.ok) {
      return new Response(
        JSON.stringify({
          ok: false,
          field: "attachment",
          error: isEs ? fileValidation.errorEs : fileValidation.errorEn,
        }),
        { status: 422, headers: { "Content-Type": "application/json" } },
      );
    }

    let attachmentName: string | null = null;
    let attachmentStoredPath: string | null = null;
    if (attachment && attachment.size > 0) {
      const saved = await saveCustomAttachment(attachment);
      attachmentName = saved.name;
      attachmentStoredPath = saved.storedPath;
    }

    const created = await createCustomRequest({
      modelSlug: parsed.data.modelSlug,
      finish: parsed.data.finish,
      level: parsed.data.level,
      description: parsed.data.description,
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail,
      customerPhone: parsed.data.customerPhone,
      attachmentName,
      attachmentStoredPath,
    });

    return new Response(
      JSON.stringify({
        ok: true,
        trackingCode: created.trackingCode,
        modelSlug: created.modelSlug,
        finish: created.finish,
      }),
      { status: 201, headers: { "Content-Type": "application/json" } },
    );
  } catch {
    return new Response(
      JSON.stringify({
        ok: false,
        error: "No se pudo procesar la solicitud en este momento.",
      }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }
};
