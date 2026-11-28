// @spec docs/07-requisitos-no-funcionales/SEG/RNF-SEG-005.md
// @spec docs/06-requisitos-funcionales/admin/RF-ADM-001.md
import { defineMiddleware } from "astro:middleware";

const WINDOW_MS = 60_000;
const LIMITS: { prefix: string; max: number }[] = [
  { prefix: "/api/admin/login", max: 10 },
  { prefix: "/api/checkout", max: 40 },
  { prefix: "/api/cupones", max: 60 },
  { prefix: "/api/custom-studio", max: 15 },
];
const hits = new Map<string, number[]>();

function limited(key: string, max: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return recent.length > max;
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  if (context.request.method === "POST") {
    const rule = LIMITS.find((l) => pathname.startsWith(l.prefix));
    if (rule) {
      const ip =
        context.request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
        context.clientAddress ??
        "unknown";
      if (limited(`${rule.prefix}:${ip}`, rule.max)) {
        return new Response(
          JSON.stringify({ ok: false, error: "rate_limited" }),
          {
            status: 429,
            headers: {
              "Content-Type": "application/json",
              "Retry-After": "60",
            },
          },
        );
      }
    }
  }
  const response = await next();
  const h = response.headers;
  h.set("X-Content-Type-Options", "nosniff");
  h.set("X-Frame-Options", "DENY");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  );
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/")) {
    h.set("Cache-Control", "no-store");
  }
  return response;
});
