import type { NextApiRequest, NextApiResponse } from "next";

const STRAPI_BASE = process.env.NEXT_PUBLIC_BASE_URL!;

/**
 * Catch-all proxy route: /api/strapi/[...path]
 *
 * Forwards the request to Strapi and adds Cache-Control headers so
 * Vercel Edge / CDN can serve cached responses to all clients, drastically
 * reducing the number of requests that reach the origin Strapi server.
 *
 * Cache policy:
 *   s-maxage=600          – CDN caches for 10 minutes
 *   stale-while-revalidate=60 – CDN serves stale while refreshing in background
 *   public                – allow caching by all layers
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { path, ...query } = req.query;

  if (!path) {
    return res.status(400).json({ error: "Missing path" });
  }

  // Reconstruct the Strapi path from the catch-all segments
  const strapiPath = Array.isArray(path) ? path.join("/") : path;

  // Rebuild query string (excluding the `path` param consumed by Next.js)
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) {
      value.forEach((v) => searchParams.append(key, v));
    } else if (value) {
      searchParams.set(key, value);
    }
  }

  const qs = searchParams.toString();
  const strapiUrl = `${STRAPI_BASE}/api/${strapiPath}${qs ? `?${qs}` : ""}`;

  try {
    const upstream = await fetch(strapiUrl, {
      method: req.method,
      ...(req.method === "POST"
        ? {
            headers: {
              "Content-Type": req.headers["content-type"] ?? "application/json",
            },
            body: JSON.stringify(req.body),
          }
        : {
            // Node.js 18+ extended fetch: revalidate every 10 minutes server-side
            next: { revalidate: 600 },
          }),
    } as RequestInit);

    if (!upstream.ok) {
      return res
        .status(upstream.status)
        .json({ error: `Upstream error: ${upstream.statusText}` });
    }

    const data = await upstream.json();

    if (req.method === "GET") {
      // Tell CDN/browsers: cache for 10 min, serve stale for 1 extra min while
      // the CDN background-revalidates to eliminate cold-start latency.
      res.setHeader(
        "Cache-Control",
        "public, s-maxage=600, stale-while-revalidate=60",
      );
    }

    return res.status(200).json(data);
  } catch (err) {
    console.error("[strapi-proxy] fetch error:", err);
    return res.status(502).json({ error: "Failed to reach Strapi backend" });
  }
}
