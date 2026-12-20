/**
 * Types for the Strapi 5 REST API (flat responses: no `attributes` wrapper,
 * entries are addressed by `documentId`).
 */

export type StrapiMediaFormat = {
  url: string;
  width?: number;
  height?: number;
};

export type StrapiMedia = {
  id?: number;
  documentId?: string;
  name?: string;
  alternativeText?: string | null;
  url: string;
  width?: number | null;
  height?: number | null;
  formats?: Record<string, StrapiMediaFormat> | null;
};

export type StrapiPagination = {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
};

export type StrapiList<T> = {
  data: T[];
  meta?: { pagination?: StrapiPagination };
};

export type StrapiOne<T> = {
  data: T;
  meta?: unknown;
};

export type StrapiBase = {
  id: number;
  documentId: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string | null;
};

export type StoreCategory = StrapiBase & {
  name: string;
  slug: string;
  description?: string | null;
  sortOrder?: number | null;
  isFeatured?: boolean;
  image?: StrapiMedia | null;
  parent?: Pick<StoreCategory, "id" | "documentId" | "name" | "slug"> | null;
  children?: StoreCategory[] | null;
  /** Always filled by the API: empty fields fall back to the name and description. */
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    shareImage?: StrapiMedia | null;
  } | null;
};

export type ProductVariant = {
  id?: number;
  label: string;
  sku?: string | null;
  colorName?: string | null;
  colorHex?: string | null;
  size?: string | null;
  price?: number | null;
  salePrice?: number | null;
  stock?: number | null;
  isAvailable?: boolean;
  image?: StrapiMedia | null;
};

export type ProductSpec = {
  id?: number;
  label: string;
  value: string;
};

export type StoreProduct = StrapiBase & {
  name: string;
  slug: string;
  sku?: string | null;
  shortDescription?: string | null;
  description?: string | null;
  price?: number | null;
  salePrice?: number | null;
  currency?: string | null;
  pricingUnit?: string | null;
  inStock?: boolean;
  stock?: number | null;
  madeToMeasure?: boolean;
  priceOnRequest?: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  sortOrder?: number | null;
  brand?: string | null;
  material?: string | null;
  color?: string | null;
  finish?: string | null;
  pattern?: string | null;
  widthCm?: number | null;
  lengthCm?: number | null;
  thicknessMm?: number | null;
  coverImage?: StrapiMedia | null;
  images?: StrapiMedia[] | null;
  mainCategory?: Pick<
    StoreCategory,
    "id" | "documentId" | "name" | "slug" | "sortOrder"
  > | null;
  category?: Pick<
    StoreCategory,
    "id" | "documentId" | "name" | "slug" | "sortOrder"
  > | null;
  variants?: ProductVariant[] | null;
  specifications?: ProductSpec[] | null;
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    shareImage?: StrapiMedia | null;
  } | null;
};

export type Portfolio = StrapiBase & {
  title: string;
  image?: StrapiMedia | null;
};

/** Where a banner is shown: home hero, home promo band, or the strip on product type pages. */
export type BannerPosition = "hero" | "promo" | "category-strip";

/** An offer or announcement placed by the "banners" collection. */
export type Banner = StrapiBase & {
  title: string;
  subtitle?: string | null;
  image?: StrapiMedia | null;
  /** Optional art-directed picture for small screens. */
  mobileImage?: StrapiMedia | null;
  linkLabel?: string | null;
  linkUrl?: string | null;
  position?: BannerPosition | null;
  isActive?: boolean | null;
  sortOrder?: number | null;
};

export type BlogCategory = StrapiBase & {
  name: string;
  slug: string;
  description?: string | null;
};

/** Strapi "blocks" rich text (inline nodes). */
export type BlockTextNode = {
  type: "text";
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  code?: boolean;
};

export type BlockLinkNode = {
  type: "link";
  url: string;
  children: BlockInlineNode[];
};

export type BlockInlineNode = BlockTextNode | BlockLinkNode;

export type BlockNode =
  | { type: "paragraph"; children: BlockInlineNode[] }
  | { type: "heading"; level: 1 | 2 | 3 | 4 | 5 | 6; children: BlockInlineNode[] }
  | { type: "quote"; children: BlockInlineNode[] }
  | { type: "code"; children: BlockInlineNode[] }
  | {
      type: "list";
      format: "ordered" | "unordered";
      children: (BlockListItem | BlockNode)[];
    }
  | {
      type: "image";
      image: {
        url: string;
        alternativeText?: string | null;
        width?: number;
        height?: number;
      };
      children?: BlockInlineNode[];
    };

export type BlockListItem = {
  type: "list-item";
  children: (BlockInlineNode | BlockNode)[];
};

export type Article = StrapiBase & {
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: BlockNode[] | null;
  authorName?: string | null;
  publishedOn?: string | null;
  isFeatured?: boolean;
  readingMinutes?: number | null;
  coverImage?: StrapiMedia | null;
  blogCategory?: BlogCategory | null;
  relatedProducts?: StoreProduct[] | null;
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    shareImage?: StrapiMedia | null;
  } | null;
};

export type InquiryItem = {
  product?: string;
  productName?: string;
  variantLabel?: string;
  quantity?: number;
  width?: number;
  height?: number;
  measureUnit?: "cm" | "m" | "mm" | "ft" | "in";
  notes?: string;
};

export type InquiryPayload = {
  type: "quote" | "order" | "general";
  customerName: string;
  email?: string;
  phone?: string;
  preferredContact?: "phone" | "whatsapp" | "email";
  location?: string;
  message?: string;
  items?: InquiryItem[];
  /** Honeypot: real users leave this empty. */
  website?: string;
};
