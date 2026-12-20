import { buttonVariants } from "@/components/ui/button";
import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import useSWR from "swr";
import ReactMarkdown from "react-markdown";
import StoreImage from "@/components/store/StoreImage";
import QuoteRequestDialog from "@/components/store/QuoteRequestDialog";
import { findVariantIndex, sampleMessage, whatsappLink } from "@/components/store/share";
import {
  formatMoney,
  isColourVariant,
  productVariants,
  unitLabel,
  unitPrice,
  variantAvailability,
  variantName,
} from "@/components/store/price";
import useCategories from "@/hooks/useCategories";
import Requests from "@/utils/Requests";
import { mediaUrl, strapiFetcher } from "@/utils/strapi";
import { categoryHref, productHref, subCategoryHref } from "@/utils/categories";
import type {
  ProductVariant,
  StoreProduct,
  StrapiList,
  StrapiMedia,
} from "@/types/strapi";


/**
 * "Measuring & installation" tab. Only services the site already advertises
 * (site visits with samples, installation, showroom); edit here, not in markup.
 */
const SERVICES: { title: string; text: string }[] = [
  {
    title: "Site visits with samples",
    text: "Our team can visit your home or office with samples and take exact measurements before you order.",
  },
  {
    title: "Professional installation",
    text: "Ask for installation when you request a quote and we will include it in your final price.",
  },
  {
    title: "Nairobi showroom",
    text: "Visit our shop to touch and feel the finishes and compare options side by side.",
  },
];

// ---- small helpers ---------------------------------------------------------------

type IconName =
  | "chevron"
  | "minus"
  | "plus"
  | "quote"
  | "chat"
  | "doc"
  | "ruler"
  | "tool"
  | "arrow"
  | "reset";

function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    chevron: <path d="m9 6 6 6-6 6" />,
    minus: <path d="M5 12h14" />,
    plus: <path d="M12 5v14M5 12h14" />,
    reset: <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />,
    quote: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4" />,
    chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />,
    doc: <path d="M5 4h14v16H5zM9 8h6M9 12h6M9 16h4" />,
    ruler: <path d="m3 17 14-14 4 4L7 21l-4-4Zm4-4 2 2m1-5 2 2m1-5 2 2" />,
    tool: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  };
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {paths[name]}
    </svg>
  );
}

/** 122 cm -> "1.22 m"; 90 cm -> "90 cm". */
function formatLength(cm: number): string {
  return cm >= 100 ? `${(cm / 100).toFixed(2).replace(/\.?0+$/, "")} m` : `${cm} cm`;
}

function toNumber(value: string): number | null {
  const n = Number(value);
  return value.trim() !== "" && Number.isFinite(n) && n > 0 ? n : null;
}

/** "per-roll" -> "Rolls" for the quantity stepper label. */
function quantityLabel(unit?: string | null): string {
  const map: Record<string, string> = {
    "per-roll": "Rolls",
    "per-set": "Sets",
    "per-panel": "Panels",
    "per-piece": "Pieces",
    "per-sqm": "Number of pieces",
  };
  return (unit && map[unit]) || "Quantity";
}

function Stepper({
  label,
  value,
  onChange,
  min = 1,
  max = 999,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const button =
    "inline-flex h-10 w-10 items-center justify-center text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div role="group" aria-label={label} className="flex flex-col gap-2">
      <span className="text-xs font-semibold text-gray-600">{label}</span>
      <div className="inline-flex items-center rounded-md border border-gray-200 bg-white">
        <button
          type="button"
          aria-label={`Decrease ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(clamp(value - 1))}
          className={`${button} border-r border-gray-200`}
        >
          <Icon name="minus" />
        </button>
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          aria-label={label}
          onChange={(e) => {
            const n = Math.floor(Number(e.target.value));
            if (Number.isFinite(n) && n > 0) onChange(clamp(n));
          }}
          className="h-10 w-16 border-0 bg-transparent text-center text-base tabular-nums text-gray-900 focus:ring-0 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <button
          type="button"
          aria-label={`Increase ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(clamp(value + 1))}
          className={`${button} border-l border-gray-200`}
        >
          <Icon name="plus" />
        </button>
      </div>
    </div>
  );
}

// ---- breadcrumb + sub-category tabs ---------------------------------------------

type CategoryRef = { name: string; slug: string };

/**
 * Breadcrumb and the product type's sub-category tabs. Shared by product pages
 * and product-type pages (/window-blinds etc.).
 */
export function CategoryNav({
  main,
  activeSub,
  current,
  intro,
}: {
  main: CategoryRef | null | undefined;
  activeSub: CategoryRef | null | undefined;
  /** Last breadcrumb item when there is no sub-category. */
  current?: string;
  /** Shown under the sub-category tabs, e.g. a CategoryBanner. */
  intro?: ReactNode;
}) {
  const { categories } = useCategories();
  const siblings = categories.find((c) => c.slug === main?.slug)?.children ?? [];
  const last = activeSub?.name ?? current;

  return (
    <section aria-label={`${main?.name ?? "Product"} sub-categories`} className="flex flex-col gap-4">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
          <li>Products</li>
          {main && (
            <>
              <li aria-hidden><Icon name="chevron" className="h-3.5 w-3.5" /></li>
              <li>
                {last ? (
                  <Link href={categoryHref(main.slug)} className="hover:text-brand-700">
                    {main.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-gray-900">{main.name}</span>
                )}
              </li>
            </>
          )}
          {last && (
            <>
              <li aria-hidden><Icon name="chevron" className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="text-gray-900">{last}</li>
            </>
          )}
        </ol>
      </nav>

      {main && siblings.length > 0 && (
        <nav aria-label={`${main.name} types`} className="overflow-x-auto">
          <ul className="flex min-w-max items-center gap-8 border-b border-gray-200">
            {siblings.map((child) => {
              const active = child.slug === activeSub?.slug;
              return (
                <li key={child.slug}>
                  <Link
                    href={subCategoryHref(main.slug, child.slug)}
                    aria-current={active ? "page" : undefined}
                    scroll={false}
                    className={`-mb-px block whitespace-nowrap border-b-2 pb-3 text-sm font-semibold transition-colors ${
                      active
                        ? "border-brand-700 text-brand-700"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {child.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {intro}
    </section>
  );
}

/**
 * Short introduction to a product type or sub-category, from its "Short
 * description" in Strapi. Its heading is the page's h1, so the product shown
 * beneath it uses an h2.
 */
export function CategoryBanner({ title, text }: { title: string; text?: string | null }) {
  return (
    <header className="flex flex-col gap-2 rounded-lg border border-gray-200 bg-gray-50 px-5 py-4">
      <h1 className="text-xl font-semibold tracking-tight text-gray-900">{title}</h1>
      {text && <p className="max-w-4xl text-pretty text-sm text-gray-600">{text}</p>}
    </header>
  );
}

// ---- gallery ------------------------------------------------------------------------

type GalleryItem = { url: string; label: string; detail: string };

function Gallery({
  product,
  variant,
}: {
  product: StoreProduct;
  variant: ProductVariant | null;
}) {
  const items: GalleryItem[] = [];
  const seen = new Set<string>();
  const add = (media: StrapiMedia | null | undefined, label: string, detail: string) => {
    const url = mediaUrl(media, "large");
    if (!url || seen.has(url)) return;
    seen.add(url);
    items.push({ url, label: media?.alternativeText || label, detail });
  };
  add(variant?.image, variant ? variantName(variant) : product.name, "Selected option");
  add(product.coverImage, product.name, "Main photo");
  (product.images ?? []).forEach((media, i) => add(media, `View ${i + 2}`, "Product photo"));

  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  // A newly picked option's image takes over the main view.
  const active =
    items.find((item) => item.url === selectedUrl) ?? items[0] ?? null;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
        <StoreImage
          src={active?.url}
          alt={active?.label ?? product.name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover"
        />
      </div>

      {items.length > 1 && (
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {items.map((item) => {
            const selected = item.url === active?.url;
            return (
              <li key={item.url}>
                <button
                  type="button"
                  onClick={() => setSelectedUrl(item.url)}
                  aria-pressed={selected}
                  className={`flex w-full items-center gap-3 rounded-md border bg-white p-3 text-left transition-colors ${
                    selected ? "border-brand-700" : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md bg-gray-50">
                    <StoreImage src={item.url} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-semibold text-gray-900">
                      {item.label}
                    </span>
                    <span className="block truncate text-xs text-gray-500">{item.detail}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

// ---- product summary ----------------------------------------------------------------

function KeyAttributes({
  product,
  variant,
}: {
  product: StoreProduct;
  variant: ProductVariant | null;
}) {
  const candidates: [string, string | null | undefined, boolean][] = [
    ["Material", product.material, false],
    ["Finish", product.finish, false],
    ["Width", product.widthCm ? formatLength(product.widthCm) : null, true],
    ["Colour", variant?.colorName ?? product.color, false],
    ["Pattern", product.pattern, false],
    ["Thickness", product.thicknessMm ? `${product.thicknessMm} mm` : null, true],
  ];
  const shown = candidates.filter(([, value]) => value).slice(0, 3);
  if (shown.length === 0) return null;

  return (
    <dl className="grid grid-cols-3 gap-3 border-y border-gray-200 py-4">
      {shown.map(([label, value, mono]) => (
        <div key={label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-xs font-semibold text-gray-500">{label}</dt>
          <dd
            className={`truncate text-sm font-semibold text-gray-900 ${mono ? "tabular-nums" : ""}`}
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Options({
  product,
  variants,
  selected,
  onSelect,
}: {
  product: StoreProduct;
  variants: ProductVariant[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  const current = variants[selected];
  // "Colour" when the options are swatches, "Options" for sizes and the like.
  const heading = variants.some(isColourVariant) ? "Colour" : "Options";
  const basePrice = unitPrice(product);

  return (
    <section aria-labelledby="options-heading" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="options-heading" className="text-sm text-gray-900">
          <span className="font-semibold">{heading}</span>
          {current && <span className="text-gray-600"> · {variantName(current)}</span>}
        </h2>
        <p className="text-xs text-gray-500 tabular-nums">
          {variants.length} {variants.length === 1 ? "option" : "options"}
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {variants.map((variant, index) => {
          const thumb = mediaUrl(variant.image, "thumbnail");
          const isSelected = index === selected;
          const unavailable = variant.isAvailable === false;
          const price = unitPrice(product, variant);
          // Second line: availability, size, or a price that differs from the base.
          const detail = unavailable
            ? "Unavailable"
            : (variant.size ??
              (price != null && price !== basePrice
                ? formatMoney(price, product.currency)
                : (variant.sku ?? null)));

          return (
            <li key={variant.id ?? `${variant.label}-${index}`}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-pressed={isSelected}
                disabled={unavailable}
                className={`flex h-full w-full items-center gap-3 rounded-md border bg-white p-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  isSelected ? "border-brand-700 ring-1 ring-brand-700" : "border-gray-200 hover:border-gray-400"
                }`}
              >
                {isColourVariant(variant) && (
                  <span
                    aria-hidden
                    className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md border border-gray-200"
                    style={{ backgroundColor: variant.colorHex ?? "#f3f4f6" }}
                  >
                    {thumb && !variant.colorHex && (
                      <StoreImage src={thumb} alt="" fill sizes="32px" className="object-cover" />
                    )}
                  </span>
                )}
                <span className="min-w-0 px-1">
                  <span className="block truncate text-sm font-semibold text-gray-900">
                    {variantName(variant)}
                  </span>
                  {detail && (
                    <span className="block truncate text-xs text-gray-500 tabular-nums">{detail}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ---- cost estimator -----------------------------------------------------------------

const fieldClass =
  "field mt-2 text-base tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

function CostEstimator({
  product,
  variant,
}: {
  product: StoreProduct;
  variant: ProductVariant | null;
}) {
  const unit = product.pricingUnit;
  const bySqm = unit === "per-sqm";
  const byMetre = unit === "per-metre";

  const [metres, setMetres] = useState(1);
  const [width, setWidth] = useState("");
  const [drop, setDrop] = useState("");
  const [quantity, setQuantity] = useState(1);

  const isPristine = metres === 1 && width === "" && drop === "" && quantity === 1;
  const clear = () => {
    setMetres(1);
    setWidth("");
    setDrop("");
    setQuantity(1);
  };

  const price = unitPrice(product, variant);
  const unitShort = unitLabel(unit)?.replace(/^per /, "") ?? null;

  // Amount of the pricing unit per piece: m² for area pricing, metres for
  // length pricing, otherwise one unit (roll, set, panel…).
  let measure: number | null = 1;
  let sizeNote: string | null = null;
  if (bySqm) {
    const w = toNumber(width);
    const d = toNumber(drop);
    measure = w && d ? (w * d) / 10_000 : null;
    if (w && d && measure) sizeNote = `${w} × ${d} cm (${measure.toFixed(2)} m²)`;
  } else if (byMetre) {
    measure = metres;
    sizeNote = `${metres} m`;
  }
  const pieces = byMetre ? 1 : quantity;
  const total = price != null && measure != null ? price * measure * pieces : null;

  // "6 m × KES 1,000 / m", "2.70 m² × 2 × KES 1,000 / m²", "3 × KES 1,000 / roll"
  const unitAbbrev = bySqm ? "m²" : byMetre ? "m" : unitShort;
  const unitPriceText =
    price != null ? `${formatMoney(price, product.currency)}${unitAbbrev ? ` / ${unitAbbrev}` : ""}` : null;
  const breakdown =
    unitPriceText == null || measure == null
      ? null
      : [
          bySqm ? `${measure.toFixed(2)} m²` : byMetre ? `${metres} m` : null,
          !byMetre && (pieces > 1 || !bySqm) ? String(pieces) : null,
          unitPriceText,
        ]
          .filter(Boolean)
          .join(" × ");

  const [quoteOpen, setQuoteOpen] = useState(false);

  const sampleHref = whatsappLink(
    sampleMessage({
      product,
      variant,
      // Only what the visitor entered, not the estimator's starting values.
      estimate: isPristine ? undefined : { size: sizeNote, quantity: byMetre ? null : pieces, total },
    }),
  );

  return (
    <article className="card flex flex-col gap-5 p-6">
      <header className="flex items-baseline justify-between gap-4 border-b border-gray-200 pb-4">
        <h2 className="text-lg font-semibold text-gray-900">Cost Estimator</h2>
        <p className="text-base font-medium tabular-nums text-brand-700">
          {price == null
            ? "Price on request"
            : `${formatMoney(price, product.currency)}${unitShort ? ` / ${unitShort}` : ""}`}
        </p>
      </header>

      {bySqm && price != null && (
        <div className="grid grid-cols-2 gap-4">
          <label className="text-xs font-semibold text-gray-600">
            Width (cm)
            <input
              type="number"
              inputMode="decimal"
              min={1}
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              placeholder="e.g. 150"
              className={fieldClass}
            />
          </label>
          <label className="text-xs font-semibold text-gray-600">
            Drop / height (cm)
            <input
              type="number"
              inputMode="decimal"
              min={1}
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              placeholder="e.g. 180"
              className={fieldClass}
            />
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-end justify-between gap-4">
        {byMetre ? (
          <Stepper label="Length (metres)" value={metres} onChange={setMetres} max={200} />
        ) : (
          <Stepper label={quantityLabel(unit)} value={quantity} onChange={setQuantity} />
        )}

        {price != null && (
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs font-semibold text-gray-600">
              {bySqm && measure != null ? `Estimated total · ${measure.toFixed(2)} m²` : "Estimated total"}
            </span>
            <span className="text-2xl font-semibold tabular-nums text-gray-900">
              {total != null ? formatMoney(total, product.currency) : "—"}
            </span>
          </div>
        )}
      </div>

      <div className="-mt-2 flex items-center justify-between gap-4">
        <p className="text-xs text-gray-500">
          {bySqm && price != null && measure == null
            ? "Enter your width and drop to see an estimate."
            : null}
        </p>
        <button
          type="button"
          onClick={clear}
          disabled={isPristine}
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-gray-600 transition-colors hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-gray-600"
        >
          <Icon name="reset" className="h-3.5 w-3.5" />
          Clear
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setQuoteOpen(true)}
          className={buttonVariants()}
        >
          <Icon name="quote" />
          Request Quote
        </button>
        <a
          href={sampleHref}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "secondary" })}
        >
          <Icon name="chat" />
          Request a Sample
        </a>
      </div>

      <p className="text-sm text-gray-600">
        Need a site measurement or installation? Request a quote with your estimate
        and our Nairobi team will confirm the final price.
      </p>

      <QuoteRequestDialog
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        product={product}
        variant={variant}
        estimate={{
          breakdown,
          total,
          quantity: pieces,
          size: sizeNote,
          ...(bySqm
            ? { width: toNumber(width) ?? undefined, height: toNumber(drop) ?? undefined, measureUnit: "cm" as const }
            : byMetre
              ? { width: metres, measureUnit: "m" as const }
              : {}),
        }}
      />
    </article>
  );
}

// ---- details tabs -------------------------------------------------------------------

/** Specification rows; the selected variant's values win over the product's. */
function specRows(
  product: StoreProduct,
  variant: ProductVariant | null,
): [string, string, boolean][] {
  const main = product.mainCategory;
  const sub = product.category;
  const price = unitPrice(product, variant);
  const unit = unitLabel(product.pricingUnit);
  const optionName = variant ? variantName(variant) : null;
  const rows: [string, string | null | undefined, boolean][] = [
    ["SKU", variant?.sku ?? product.sku, true],
    ["Brand", product.brand, false],
    ["Category", [main?.name, sub?.name].filter(Boolean).join(" › ") || null, false],
    // Colour options already show as "Colour"; other options (sizes etc.) get their own row.
    ["Option", optionName && optionName !== variant?.colorName ? optionName : null, false],
    ["Material", product.material, false],
    ["Colour", variant?.colorName ?? product.color, false],
    ["Size", variant?.size, false],
    ["Finish", product.finish, false],
    ["Pattern", product.pattern, false],
    ["Width", product.widthCm ? formatLength(product.widthCm) : null, true],
    ["Length", product.lengthCm ? formatLength(product.lengthCm) : null, true],
    ["Thickness", product.thicknessMm ? `${product.thicknessMm} mm` : null, true],
    [
      "Unit price",
      price != null ? `${formatMoney(price, product.currency)}${unit ? ` ${unit}` : ""}` : null,
      true,
    ],
    [
      "Availability",
      product.madeToMeasure ? "Made to measure" : variantAvailability(product, variant),
      false,
    ],
    ...(product.specifications ?? []).map(
      (spec) => [spec.label, spec.value, false] as [string, string, boolean],
    ),
  ];
  return rows.filter((row): row is [string, string, boolean] => Boolean(row[1]));
}

function SpecList({ rows }: { rows: [string, string, boolean][] }) {
  return (
    <dl className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-gray-50 p-5">
      {rows.map(([label, value, mono], i) => (
        <div
          key={label}
          className={`flex items-baseline justify-between gap-4 ${i < rows.length - 1 ? "border-b border-gray-200 pb-2" : ""}`}
        >
          <dt className="text-sm text-gray-600">{label}</dt>
          <dd
            className={`text-right text-sm font-semibold text-gray-900 ${mono ? "tabular-nums" : ""}`}
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type DetailTab = { key: string; label: string; icon: IconName; panel: ReactNode };

function DetailTabs({
  product,
  variant,
}: {
  product: StoreProduct;
  variant: ProductVariant | null;
}) {
  const rows = specRows(product, variant);
  const half = Math.ceil(rows.length / 2);

  const tabs: DetailTab[] = [];
  if (product.description) {
    tabs.push({
      key: "overview",
      label: "Overview",
      icon: "doc",
      panel: (
        <article className="prose max-w-3xl prose-headings:text-gray-900 prose-a:text-brand-700">
          <ReactMarkdown>{product.description}</ReactMarkdown>
        </article>
      ),
    });
  }
  if (rows.length > 0) {
    tabs.push({
      key: "specs",
      label: "Specifications",
      icon: "ruler",
      panel: (
        <div className="grid gap-6 md:grid-cols-2">
          <SpecList rows={rows.slice(0, half)} />
          {rows.length > 1 && <SpecList rows={rows.slice(half)} />}
        </div>
      ),
    });
  }
  tabs.push({
    key: "services",
    label: "Measuring & Installation",
    icon: "tool",
    panel: (
      <div className="grid gap-6 md:grid-cols-3">
        {SERVICES.map((service) => (
          <div key={service.title} className="flex flex-col gap-2 rounded-lg border border-gray-200 bg-gray-50 p-5">
            <h3 className="text-base font-semibold text-gray-900">{service.title}</h3>
            <p className="text-sm text-gray-600">{service.text}</p>
          </div>
        ))}
      </div>
    ),
  });

  const [activeKey, setActiveKey] = useState(tabs[0].key);
  const active = tabs.find((t) => t.key === activeKey) ?? tabs[0];

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setActiveKey(tabs[next].key);
    document.getElementById(`tab-${tabs[next].key}`)?.focus();
  };

  return (
    <section aria-label="Product details" className="flex flex-col gap-6 border-t border-gray-200 pt-10">
      <div className="overflow-x-auto">
        <div role="tablist" aria-label="Product details" className="flex min-w-max items-center gap-8 border-b border-gray-200">
          {tabs.map((tab, index) => {
            const selected = tab.key === active.key;
            return (
              <button
                key={tab.key}
                id={`tab-${tab.key}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${tab.key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveKey(tab.key)}
                onKeyDown={(e) => onKeyDown(e, index)}
                className={`-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 pb-3 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-brand-700 text-brand-700"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <Icon name={tab.icon} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div role="tabpanel" id={`panel-${active.key}`} aria-labelledby={`tab-${active.key}`} tabIndex={0}>
        {active.panel}
      </div>
    </section>
  );
}

// ---- related products ---------------------------------------------------------------

/** How many related products a product page shows: two rows at the widest grid. */
const RELATED_LIMIT = 10;

function RelatedProducts({
  product,
  items,
  title,
}: {
  product: StoreProduct;
  /** Products to show; when omitted, others from the same product type. */
  items?: StoreProduct[];
  title?: string;
}) {
  const main = product.mainCategory;
  const { data } = useSWR<StrapiList<StoreProduct>>(
    main && !items ? Requests.productsByMainCategory(main.slug, { pageSize: RELATED_LIMIT + 1 }) : null,
    strapiFetcher,
  );

  const related = (items ?? data?.data ?? [])
    .filter((item) => item.documentId !== product.documentId)
    .slice(0, items ? undefined : RELATED_LIMIT);
  if (!main || related.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="flex flex-col gap-6 border-t border-gray-200 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 id="related-heading" className="text-2xl font-semibold text-gray-900">
            {title ?? `Related ${main.name}`}
          </h2>
          <p className="text-sm text-gray-600">
            More {main.name.toLowerCase()} available through our Nairobi showroom.
          </p>
        </div>
        <Link
          href={categoryHref(main.slug)}
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
        >
          View all {main.name}
          <Icon name="arrow" />
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
        {related.map((item) => {
          const image =
            mediaUrl(item.coverImage, "medium") ?? mediaUrl(item.images?.[0], "medium");
          const price = unitPrice(item);
          const unit = unitLabel(item.pricingUnit);
          return (
            <li key={item.documentId}>
              <Link
                href={productHref(item.slug)}
                className="group card-interactive flex h-full flex-col"
              >
                <span className="relative block aspect-[4/3] w-full overflow-hidden border-b border-gray-200 bg-gray-50">
                  <StoreImage
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-1 flex-col justify-between gap-1 p-3 sm:p-4">
                  <span className="text-sm font-semibold sm:text-base text-gray-900 transition-colors group-hover:text-brand-700">
                    {item.name}
                  </span>
                  <span className="text-xs tabular-nums text-gray-600 sm:text-sm">
                    {price == null
                      ? "Price on request"
                      : `${formatMoney(price, item.currency)}${unit ? ` ${unit}` : ""}`}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ---- product detail ---------------------------------------------------------------

/**
 * The full product layout: tabs, gallery, summary, cost estimator, details and
 * related products. Used by /product/[slug] and by product-type pages.
 */
export default function ProductDetail({
  product,
  activeSub,
  related,
  relatedTitle,
  intro,
}: {
  product: StoreProduct;
  /** Sub-category tab to highlight; defaults to the product's own. */
  activeSub?: CategoryRef | null;
  related?: StoreProduct[];
  relatedTitle?: string;
  /** Category banner; when given, it holds the page's h1 and the product name is an h2. */
  intro?: ReactNode;
}) {
  const TitleTag = intro ? "h2" : "h1";
  const variants = productVariants(product);
  const [variantIndex, setVariantIndex] = useState(() =>
    Math.max(0, variants.findIndex((v) => v.isAvailable !== false)),
  );
  const variant = variants[variantIndex] ?? null;
  const sku = variant?.sku ?? product.sku;

  // Shared links (e.g. from a WhatsApp sample request) name an option with
  // ?option=; open on it. Read after hydration, as the page is static.
  const { query, isReady } = useRouter();
  const optionParam = typeof query.option === "string" ? query.option : null;
  useEffect(() => {
    if (!isReady || !optionParam) return;
    const index = findVariantIndex(variants, optionParam);
    if (index >= 0) setVariantIndex(index);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per option link
  }, [isReady, optionParam]);

  return (
    <div className="flex flex-col gap-12">
      <CategoryNav
        main={product.mainCategory}
        activeSub={activeSub ?? product.category}
        current={product.name}
        intro={intro}
      />

      <section className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Gallery product={product} variant={variant} />
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <p className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-gray-500">
              {product.brand && <span>{product.brand}</span>}
              {product.brand && sku && <span aria-hidden>·</span>}
              {sku && <span className="tabular-nums">{sku}</span>}
              <span aria-hidden>·</span>
              <span className={product.madeToMeasure ? "text-brand-700" : undefined}>
                {product.madeToMeasure ? "Made to measure" : variantAvailability(product, variant)}
              </span>
            </p>
            <TitleTag className="text-balance text-3xl font-semibold leading-tight tracking-tight text-gray-900 lg:text-4xl">
              {product.name}
            </TitleTag>
            {product.shortDescription && (
              <p className="text-pretty text-base text-gray-600">{product.shortDescription}</p>
            )}
          </div>

          <KeyAttributes product={product} variant={variant} />

          {variants.length > 0 && (
            <Options
              product={product}
              variants={variants}
              selected={variantIndex}
              onSelect={setVariantIndex}
            />
          )}

          <CostEstimator key={product.documentId} product={product} variant={variant} />
        </div>
      </section>

      <DetailTabs product={product} variant={variant} />
      <RelatedProducts product={product} items={related} title={relatedTitle} />
    </div>
  );
}
