import type { StrapiMedia } from "@/types/strapi";

/** Origin of the Strapi backend (no trailing slash). */
export const STRAPI_ORIGIN = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(
  /\/+$/,
  "",
);

/** Shown wherever an image hasn't been uploaded yet (or fails to load). */
export const PLACEHOLDER_IMAGE = "/placeholder.svg";

/** Error thrown by fetchers; keeps the HTTP status so retries can be decided. */
export class FetchError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "FetchError";
    this.status = status;
  }
}

/** SWR fetcher for Strapi responses served through the /api/strapi proxy. */
export async function strapiFetcher<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new FetchError(
      `Request failed (HTTP ${response.status})`,
      response.status,
    );
  }

  const result: unknown = await response.json();
  if (!result || typeof result !== "object" || !("data" in result)) {
    throw new FetchError("Unexpected response from the server", 502);
  }

  return result as T;
}

/**
 * Server-side (getStaticProps) fetch. Accepts a proxy path such as
 * "/api/strapi/articles?x=1" and calls Strapi directly.
 */
export async function serverStrapi<T>(proxyPath: string): Promise<T> {
  if (!STRAPI_ORIGIN) {
    throw new Error("NEXT_PUBLIC_API_URL is required to reach Strapi.");
  }

  const upstream = proxyPath.replace(/^\/api\/strapi\//, "/api/");
  const response = await fetch(`${STRAPI_ORIGIN}${upstream}`);
  if (!response.ok) {
    throw new FetchError(
      `Strapi responded with HTTP ${response.status}`,
      response.status,
    );
  }

  return (await response.json()) as T;
}

/**
 * Absolute URL for a Strapi media object. Uploads may be absolute (Cloudinary)
 * or relative to the Strapi origin. `format` picks a smaller rendition when one
 * exists ("thumbnail" | "small" | "medium" | "large").
 */
export function mediaUrl(
  media: StrapiMedia | null | undefined,
  format?: "thumbnail" | "small" | "medium" | "large",
): string | undefined {
  if (!media || typeof media !== "object") return undefined;

  const raw = (format && media.formats?.[format]?.url) || media.url;
  if (typeof raw !== "string" || !raw) return undefined;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (!STRAPI_ORIGIN) return undefined;

  return `${STRAPI_ORIGIN}${raw.startsWith("/") ? "" : "/"}${raw}`;
}

/**
 * SWR retry policy: never hammer the backend, never retry client errors.
 * `retryCount` is 1 on the first failure (SWR increments it itself), so this
 * allows the initial request plus two retries, 4s then 8s apart.
 */
export function onErrorRetry(
  error: unknown,
  _key: string,
  _config: unknown,
  revalidate: (opts: { retryCount: number }) => void,
  { retryCount }: { retryCount: number },
) {
  const status = error instanceof FetchError ? error.status : 0;
  if (status >= 400 && status < 500) return;
  if (retryCount > 2) return;

  setTimeout(() => revalidate({ retryCount }), 4000 * 2 ** (retryCount - 1));
}
