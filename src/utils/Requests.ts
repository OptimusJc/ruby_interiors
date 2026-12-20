/**
 * Strapi 5 endpoints, reached through the /api/strapi proxy (CDN cached).
 * Responses are flat: entries are addressed by `documentId`, not numeric id.
 */

/** "/api/categories?x=1" -> "/api/strapi/categories?x=1" */
export function strapiProxy(strapiPath: string): string {
  const withoutApiPrefix = strapiPath.replace(/^\/api\//, "");
  return `/api/strapi/${withoutApiPrefix}`;
}

type Params = Record<string, string | number | undefined>;

function strapiQuery(endpoint: string, params: Params = {}): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") query.set(key, String(value));
  }
  const qs = query.toString();
  return strapiProxy(`/api/${endpoint}${qs ? `?${qs}` : ""}`);
}

export const PRODUCTS_PAGE_SIZE = 12;
export const ARTICLES_PAGE_SIZE = 9;

type Page = { page?: number; pageSize?: number };

function pageParams({ page, pageSize }: Page): Params {
  return {
    "pagination[page]": page && page > 1 ? page : undefined,
    "pagination[pageSize]": pageSize,
  };
}

const Requests = {
  // ---- categories --------------------------------------------------------
  /** Top-level categories ("product types"), children included by default. */
  fetchCategories: strapiQuery("categories", {
    "filters[parent][id][$null]": "true",
    sort: "sortOrder",
  }),

  // ---- store products ----------------------------------------------------
  /** All products of a product type (e.g. carpets). */
  productsByMainCategory: (slug: string, page: Page = {}) =>
    strapiQuery("store-products", {
      "filters[mainCategory][slug][$eq]": slug,
      sort: "sortOrder",
      ...pageParams(page),
    }),
  /** Products of one sub-category (e.g. window-blinds-zebra-blinds). */
  productsBySubCategory: (slug: string, page: Page = {}) =>
    strapiQuery("store-products", {
      "filters[category][slug][$eq]": slug,
      sort: "sortOrder",
      ...pageParams(page),
    }),
  /** Products of a type that are not filed under any sub-category. */
  productsWithoutSubCategory: (slug: string, page: Page = {}) =>
    strapiQuery("store-products", {
      "filters[mainCategory][slug][$eq]": slug,
      "filters[category][id][$null]": "true",
      sort: "sortOrder",
      ...pageParams(page),
    }),
  fetchFeaturedProducts: strapiQuery("store-products", {
    "filters[isFeatured][$eq]": "true",
    sort: "sortOrder",
  }),
  productBySlug: (slug: string) =>
    strapiQuery("store-products", { "filters[slug][$eq]": slug }),
  /** Strapi 5 addresses a single entry by documentId. */
  productByDocumentId: (documentId: string) =>
    strapiProxy(`/api/store-products/${encodeURIComponent(documentId)}`),
  /** Matches name, SKU, pattern or colour. */
  searchProducts: (term: string, page: Page = {}) =>
    strapiQuery("store-products", {
      "filters[$or][0][name][$containsi]": term,
      "filters[$or][1][sku][$containsi]": term,
      "filters[$or][2][pattern][$containsi]": term,
      "filters[$or][3][color][$containsi]": term,
      sort: "sortOrder",
      ...pageParams(page),
    }),

  // ---- inquiries (quote requests) ----------------------------------------
  /** Next route that checks reCAPTCHA and forwards to POST /api/inquiries. */
  createInquiry: "/api/inquiries",

  // ---- banners -----------------------------------------------------------
  /** Every live banner, all positions: one request (and SWR entry) for the whole site. */
  fetchActiveBanners: strapiQuery("banners", {
    "filters[isActive][$eq]": "true",
    sort: "sortOrder",
    populate: "*",
    "pagination[pageSize]": 50,
  }),

  // ---- portfolio ---------------------------------------------------------
  fetchPortfolios: strapiQuery("portfolios"),
  portfolioByDocumentId: (documentId: string) =>
    strapiProxy(`/api/portfolios/${encodeURIComponent(documentId)}`),

  // ---- blog --------------------------------------------------------------
  fetchBlogCategories: strapiQuery("blog-categories", { sort: "name" }),
  fetchArticles: (page: Page = { pageSize: ARTICLES_PAGE_SIZE }) =>
    strapiQuery("articles", pageParams(page)),
  articlesByCategory: (
    slug: string,
    page: Page = { pageSize: ARTICLES_PAGE_SIZE },
  ) =>
    strapiQuery("articles", {
      "filters[blogCategory][slug][$eq]": slug,
      ...pageParams(page),
    }),
  fetchFeaturedArticles: strapiQuery("articles", {
    "filters[isFeatured][$eq]": "true",
  }),
  /** One full post: content, cover, topic and related products. */
  articleBySlug: (slug: string) =>
    strapiQuery("articles", { "filters[slug][$eq]": slug }),
  searchArticles: (
    term: string,
    page: Page = { pageSize: ARTICLES_PAGE_SIZE },
  ) =>
    strapiQuery("articles", {
      "filters[title][$containsi]": term,
      ...pageParams(page),
    }),

  // ---- legacy ------------------------------------------------------------
  fetchContacts: "/api/contact",
};

export default Requests;
