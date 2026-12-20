import type { NextApiRequest, NextApiResponse } from "next";

const STRAPI_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

/** Only public, read-only content types are reachable through this proxy. */
const ALLOWED_RESOURCES = new Set([
  "categories",
  "store-products",
  "portfolios",
  "articles",
  "blog-categories",
  "banners",
]);

const UPSTREAM_TIMEOUT_MS = 10_000;

/**
 * Catch-all proxy route: /api/strapi/[...path]  ->  Strapi /api/[...path]
 *
 * Successful GET responses are cached by the CDN for 10 minutes. Errors are
 * explicitly marked no-store so a transient upstream failure is never cached
 * (and never replayed to clients that retry).
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  res.setHeader("Cache-Control", "no-store");

  if (!STRAPI_BASE) {
    console.error("[strapi-proxy] NEXT_PUBLIC_API_URL is not set");
    return res.status(500).json({ error: "Backend is not configured" });
  }

  const { path, ...query } = req.query;
  const segments = Array.isArray(path) ? path : path ? [path] : [];

  if (segments.length === 0 || !ALLOWED_RESOURCES.has(segments[0])) {
    return res.status(404).json({ error: "Not found" });
  }

  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) {
      value.forEach((v) => searchParams.append(key, v));
    } else if (value !== undefined) {
      searchParams.set(key, value);
    }
  }

  const qs = searchParams.toString();
  const strapiUrl = `${STRAPI_BASE}/api/${segments
    .map(encodeURIComponent)
    .join("/")}${qs ? `?${qs}` : ""}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstream = await fetch(strapiUrl, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    if (!upstream.ok) {
      return res
        .status(upstream.status)
        .json({ error: `Upstream error: ${upstream.statusText}` });
    }

    const data = await upstream.json();

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=600, stale-while-revalidate=60",
    );
    return res.status(200).json(data);
  } catch (err) {
    console.error("[strapi-proxy] fetch error:", err);
    return res.status(502).json({ error: "Failed to reach Strapi backend" });
  } finally {
    clearTimeout(timeout);
  }
}
