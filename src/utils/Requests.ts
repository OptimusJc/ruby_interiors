/**
 * Converts a Strapi API path such as
 *   "/api/categories?populate=deep"
 * into a Next.js proxy path such as
 *   "/api/strapi/categories?populate=deep"
 */
export function strapiProxy(strapiPath: string): string {
  const withoutApiPrefix = strapiPath.replace(/^\/api\//, "");
  return `/api/strapi/${withoutApiPrefix}`;
}

function strapiQuery(
  endpoint: string,
  filters: Record<string, string>,
): string {
  const query = new URLSearchParams(filters).toString();
  return strapiProxy(`/api/${endpoint}?${query}`);
}

function productsByMainCategory(slug: string, pageSize?: string): string {
  const filters: Record<string, string> = {
    "filters[mainCategory][slug][$eq]": slug,
  };
  if (pageSize) filters["pagination[pageSize]"] = pageSize;
  return strapiQuery("store-products", filters);
}

const Requests = {
  fetchCategories: strapiQuery("categories", {
    "filters[parent][id][$null]": "true",
    sort: "sortOrder",
  }),
  fetchWallpapers: productsByMainCategory("wallpapers"),
  fetchWallMurals: productsByMainCategory("wall-murals"),
  fetchFlutedPanels: productsByMainCategory("fluted-panels"),
  fetchContactPaper: productsByMainCategory("contact-papers"),
  fetchFlatboards: productsByMainCategory("flatboards"),
  fetchBlinds: productsByMainCategory("window-blinds"),
  fetchWindowFilms: productsByMainCategory("window-films"),
  fetchCarpets: productsByMainCategory("carpets", "12"),
  fetchZebraBlinds: strapiQuery("store-products", {
    "filters[category][slug][$eq]": "window-blinds-zebra-blinds",
  }),
  fetchFeaturedProducts: strapiQuery("store-products", {
    "filters[isFeatured][$eq]": "true",
    sort: "sortOrder",
  }),
  fetchProductBySlug: (slug: string) =>
    strapiQuery("store-products", { "filters[slug][$eq]": slug }),
  fetchProductByDocumentId: (documentId: string) =>
    strapiProxy(`/api/store-products/${encodeURIComponent(documentId)}`),
  searchProducts: (searchTerm: string) =>
    strapiQuery("store-products", {
      "filters[name][$containsi]": searchTerm,
    }),
  createInquiry: strapiProxy("/api/inquiries"),

  fetchBlogCategories: strapiQuery("blog-categories", { sort: "name" }),
  fetchArticles: strapiQuery("articles", {
    "pagination[pageSize]": "9",
  }),
  fetchArticlesByCategory: (slug: string) =>
    strapiQuery("articles", { "filters[blogCategory][slug][$eq]": slug }),
  fetchFeaturedArticles: strapiQuery("articles", {
    "filters[isFeatured][$eq]": "true",
  }),
  fetchArticleBySlug: (slug: string) =>
    strapiQuery("articles", {
      "filters[slug][$eq]": slug,
      "populate[cover]": "true",
      "populate[blogCategory]": "true",
      "populate[relatedProducts]": "true",
    }),
  searchArticles: (searchTerm: string) =>
    strapiQuery("articles", { "filters[title][$containsi]": searchTerm }),

  fetchPortfolio: strapiProxy("/api/portfolio?populate=deep"),
  fetchContacts: "/api/contact",
};

export default Requests;
