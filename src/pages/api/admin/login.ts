// @spec docs/06-requisitos-funcionales/admin/RF-ADM-001.md
import type { APIRoute } from "astro";
import {
  ADMIN_COOKIE,
  ADMIN_COOKIE_MAX_AGE,
  checkAdminPassword,
  createSessionToken,
} from "../../../lib/server/auth";
import { isSameHostOrigin } from "../../../lib/server/validation";

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isSameHostOrigin(request))
    return new Response("forbidden", { status: 403 });
  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  if (!checkAdminPassword(password)) {
    return new Response(null, {
      status: 303,
      headers: { Location: "/admin/login?error=1" },
    });
  }
  cookies.set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: new URL(request.url).protocol === "https:",
    path: "/",
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });
  return new Response(null, { status: 303, headers: { Location: "/admin" } });
};
