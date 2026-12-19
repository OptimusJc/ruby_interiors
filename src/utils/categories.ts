/** Product types that have their own page at /<slug> (kept for SEO/legacy URLs). */
const STATIC_ROUTES: Record<string, string> = {
  wallpapers: "/wallpapers",
  "wall-murals": "/wall-murals",
  "fluted-panels": "/fluted-panels",
  flatboards: "/flatboards",
  "window-blinds": "/window-blinds",
  "window-films": "/window-films",
  carpets: "/carpets",
  "contact-papers": "/contact-paper",
};

/** Page for a product type. New CMS categories fall back to /products/<slug>. */
export function categoryHref(slug: string): string {
  return STATIC_ROUTES[slug] ?? `/products/${slug}`;
}

/** Page for one sub-category of a product type. */
export function subCategoryHref(parentSlug: string, subSlug: string): string {
  return `${categoryHref(parentSlug)}?sub=${encodeURIComponent(subSlug)}`;
}

export function productHref(slug: string): string {
  return `/product/${slug}`;
}

/** Shown if the categories API is unreachable, so the menu never goes empty. */
export const FALLBACK_CATEGORIES = [
  { name: "Wallpapers", slug: "wallpapers" },
  { name: "Wall Murals", slug: "wall-murals" },
  { name: "Fluted Panels", slug: "fluted-panels" },
  { name: "Contact Papers", slug: "contact-papers" },
  { name: "Flatboards", slug: "flatboards" },
  { name: "Window Blinds", slug: "window-blinds" },
  { name: "Window Films", slug: "window-films" },
  { name: "Carpets", slug: "carpets" },
];
