import type { NextApiRequest, NextApiResponse } from "next";

const STORE_PRODUCTS_URL =
  "https://rubyinteriors-test-lzyol.ondigitalocean.app/api/store-products/";
const PAGE_SIZE = 100;

type StoreProduct = {
  id: number | string;
  name: string;
  mainCategory: {
    slug: string;
  };
};

type StoreProductsPage = {
  data: StoreProduct[];
  meta?: {
    pagination?: {
      pageCount?: number;
      total?: number;
    };
  };
};

function isStoreProduct(value: unknown): value is StoreProduct {
  if (!value || typeof value !== "object") return false;

  const product = value as Record<string, unknown>;
  const mainCategory = product.mainCategory;

  return (
    (typeof product.id === "number" || typeof product.id === "string") &&
    typeof product.name === "string" &&
    !!mainCategory &&
    typeof mainCategory === "object" &&
    typeof (mainCategory as Record<string, unknown>).slug === "string"
  );
}

async function fetchProductsPage(page: number): Promise<StoreProductsPage> {
  const url = new URL(STORE_PRODUCTS_URL);
  url.searchParams.set("pagination[page]", String(page));
  url.searchParams.set("pagination[pageSize]", String(PAGE_SIZE));

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Store products API returned ${response.status}`);
  }

  const result: unknown = await response.json();
  if (!result || typeof result !== "object") {
    throw new Error("Store products API returned an invalid response");
  }

  const payload = result as Record<string, unknown>;
  if (!Array.isArray(payload.data) || !payload.data.every(isStoreProduct)) {
    throw new Error("Store products API returned invalid product data");
  }

  return payload as StoreProductsPage;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const firstPage = await fetchProductsPage(1);
    const pageCount = firstPage.meta?.pagination?.pageCount ?? 1;
    if (!Number.isInteger(pageCount) || pageCount < 1) {
      throw new Error("Store products API returned invalid pagination data");
    }

    const remainingPages = await Promise.all(
      Array.from({ length: pageCount - 1 }, (_, index) =>
        fetchProductsPage(index + 2),
      ),
    );
    const products = [
      ...firstPage.data,
      ...remainingPages.flatMap((page) => page.data),
    ];

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=60",
    );
    return res.status(200).json({
      data: products,
      meta: {
        pagination: {
          page: 1,
          pageSize: PAGE_SIZE,
          pageCount: 1,
          total: firstPage.meta?.pagination?.total ?? products.length,
        },
      },
    });
  } catch (error) {
    console.error("[store-products] fetch error:", error);
    return res.status(502).json({ error: "Failed to fetch store products" });
  }
}
