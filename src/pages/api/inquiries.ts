import type { NextApiRequest, NextApiResponse } from "next";

const STRAPI_BASE = (process.env.NEXT_PUBLIC_BASE_URL ?? "").replace(/\/+$/, "");
const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET_KEY;
const UPSTREAM_TIMEOUT_MS = 10_000;

function clientIp(req: NextApiRequest): string | undefined {
  const forwarded = req.headers["x-forwarded-for"];
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)
    ?.split(",")[0]
    ?.trim();
  return first || req.socket.remoteAddress || undefined;
}

async function passesRecaptcha(token: unknown): Promise<boolean> {
  // Not configured (e.g. local development): rely on the backend's honeypot
  // and rate limiting only.
  if (!RECAPTCHA_SECRET) return true;
  if (typeof token !== "string" || !token) return false;

  const verify = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret: RECAPTCHA_SECRET, response: token }),
  });
  const result = await verify.json();
  return Boolean(result.success) && (result.score ?? 1) >= 0.5;
}

/**
 * POST /api/inquiries  { data: {...}, token }
 *   -> Strapi POST /api/inquiries { data: {...} }
 *
 * Strapi rate-limits per client IP, so the visitor's IP is forwarded; without
 * it every visitor would share the server's IP and its limit.
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!STRAPI_BASE) {
    console.error("[inquiries] NEXT_PUBLIC_BASE_URL is not set");
    return res.status(500).json({ error: "Backend is not configured" });
  }

  const body = req.body as { data?: unknown; token?: unknown } | undefined;
  if (!body || typeof body.data !== "object" || body.data === null) {
    return res.status(400).json({ error: 'Missing "data" payload' });
  }

  try {
    if (!(await passesRecaptcha(body.token))) {
      return res.status(400).json({ error: "reCAPTCHA verification failed" });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

    try {
      const ip = clientIp(req);
      const upstream = await fetch(`${STRAPI_BASE}/api/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(ip ? { "X-Forwarded-For": ip } : {}),
        },
        body: JSON.stringify({ data: body.data }),
        signal: controller.signal,
      });

      const result = await upstream.json().catch(() => ({}));

      if (!upstream.ok) {
        const message =
          upstream.status === 429
            ? "Too many submissions. Please try again later."
            : (result?.error?.message as string | undefined) ??
              "We couldn't send your request. Please try again.";
        return res.status(upstream.status).json({ error: message });
      }

      return res.status(201).json({ message: "Inquiry received" });
    } finally {
      clearTimeout(timeout);
    }
  } catch (error) {
    console.error("[inquiries] error:", error);
    return res.status(502).json({ error: "Failed to reach the backend" });
  }
}
