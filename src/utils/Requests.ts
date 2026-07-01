/**
 * Converts a Strapi API path such as
 *   "/api/categories?populate=deep"
 * into a Next.js proxy path such as
 *   "/api/strapi/categories?populate=deep"
 *
 * All product data fetches go through the proxy so they benefit from
 * server-side caching and CDN Cache-Control headers, dramatically
 * reducing direct requests to the Strapi origin.
 */
export function strapiProxy(strapiPath: string): string {
  // Strip leading "/api/" prefix (present on all Strapi routes)
  const withoutApiPrefix = strapiPath.replace(/^\/api\//, "");
  return `/api/strapi/${withoutApiPrefix}`;
}

/** Raw Strapi API paths – use strapiProxy() when passing to SWR / fetch. */
const Requests = {
  fetchProducts: strapiProxy("/api/categories?populate=deep"),
  fetchPortfolio: strapiProxy("/api/portfolio?populate=deep"),
  fetchBlogs: strapiProxy("/api/product?populate=deep"),
  fetchContacts: "/api/contact", // internal Next.js route, no proxy needed
  fetchWindowFilms: strapiProxy(
    "/api/categories?[filters][parents][subCategory][$eq]=window films&populate=deep",
  ),
  fetchCarpets: strapiProxy(
    "/api/categories?[filters][parents][subCategory][$eq]=Carpets&populate=deep",
  ),
  fetchBlinds: strapiProxy(
    "/api/categories?[filters][parents][subCategory][$eq]=window blinds&populate=deep",
  ),
  fetchWallpaper: strapiProxy(
    "/api/categories?[filters][parents][subCategory][$eq]=wallpapers&populate=deep",
  ),
  fetchMurals: strapiProxy(
    "/api/categories?[filters][parents][subCategory][$eq]=wallMurals&populate=deep",
  ),
  fetchContactPaper: strapiProxy(
    "/api/categories?[filters][parents][subCategory][$eq]=contactPaper&populate=deep",
  ),
  fetchFlutedPanels: strapiProxy(
    "/api/categories?[filters][parents][subCategory][$eq]=fluted panels&populate=deep",
  ),
  fetchFlatBoards: strapiProxy(
    "/api/categories?[filters][parents][subCategory][$eq]=flatboards&populate=deep",
  ),
};

export default Requests;
