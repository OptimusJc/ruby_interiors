import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import useCategories from "@/hooks/useCategories";
import { FALLBACK_CATEGORIES, categoryHref } from "@/utils/categories";

type ProductType = { name: string; slug: string };

/**
 * Main product types in CMS order (sortOrder, then name). Until the API
 * answers, and on the server, the built-in list is used so the links are
 * always in the HTML.
 */
export function useProductTypes(): ProductType[] {
  const { categories } = useCategories();
  return categories.length > 0
    ? categories.map((c) => ({ name: c.name, slug: c.slug }))
    : FALLBACK_CATEGORIES;
}

/** True when the current page is this product type (sub-category tabs included). */
function useIsActive() {
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  return (slug: string) => path === categoryHref(slug);
}

const linkClass =
  "-mb-px inline-flex h-12 items-center whitespace-nowrap border-b-2 text-sm font-semibold transition-colors";
const activeClass = "border-brand-700 text-brand-700";
const idleClass = "border-transparent text-gray-700 hover:text-brand-700";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
      className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );
}

/**
 * Desktop product bar: every main product type on one line. Types that don't
 * fit move into a "More" menu at the end, so new CMS categories never wrap or
 * crowd the bar.
 */
export function DesktopProductTypesNav() {
  const types = useProductTypes();
  const isActive = useIsActive();

  const barRef = useRef<HTMLUListElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  // Server and first render show everything; the bar clips what doesn't fit
  // until it has been measured.
  const [visibleCount, setVisibleCount] = useState(types.length);
  const [moreOpen, setMoreOpen] = useState(false);

  const measure = useCallback(() => {
    const bar = barRef.current;
    const ruler = measureRef.current;
    if (!bar || !ruler) return;

    const gap = parseFloat(getComputedStyle(bar).columnGap) || 0;
    const items = Array.from(ruler.querySelectorAll<HTMLElement>("[data-item]"));
    const moreWidth = ruler.querySelector<HTMLElement>("[data-more]")?.offsetWidth ?? 0;
    const widths = items.map((el) => el.offsetWidth);
    const available = bar.clientWidth;

    const all = widths.reduce((sum, w) => sum + w, 0) + gap * Math.max(0, widths.length - 1);
    if (all <= available) {
      setVisibleCount(widths.length);
      return;
    }

    let used = moreWidth;
    let count = 0;
    for (const width of widths) {
      if (used + gap + width > available) break;
      used += gap + width;
      count += 1;
    }
    setVisibleCount(count);
  }, []);

  // Re-measure when the bar resizes or the list of types changes.
  const typesKey = types.map((t) => `${t.slug}:${t.name}`).join("|");
  useEffect(() => {
    measure();
    const bar = barRef.current;
    if (!bar || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [measure, typesKey]);

  // Close "More" on navigation and on Escape.
  const router = useRouter();
  useEffect(() => {
    const close = () => setMoreOpen(false);
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events]);

  const visible = types.slice(0, visibleCount);
  const hidden = types.slice(visibleCount);
  const moreActive = hidden.some((t) => isActive(t.slug));

  return (
    <nav aria-label="Products" className="relative">
      <ul ref={barRef} className="flex items-center gap-x-8 overflow-hidden">
        {visible.map((type) => {
          const active = isActive(type.slug);
          return (
            <li key={type.slug} className="shrink-0">
              <Link
                href={categoryHref(type.slug)}
                aria-current={active ? "page" : undefined}
                className={`${linkClass} ${active ? activeClass : idleClass}`}
              >
                {type.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {hidden.length > 0 && (
        <div
          className="absolute right-0 top-0"
          onMouseEnter={() => setMoreOpen(true)}
          onMouseLeave={() => setMoreOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMoreOpen(false)}
        >
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((open) => !open)}
            className={`${linkClass} gap-1 bg-white pl-4 ${moreActive ? activeClass : idleClass}`}
          >
            More
            <Chevron open={moreOpen} />
          </button>

          {moreOpen && (
            <ul className="absolute right-0 top-full z-50 min-w-[14rem] rounded-md border border-gray-200 bg-white py-2 shadow-lg">
              {hidden.map((type) => {
                const active = isActive(type.slug);
                return (
                  <li key={type.slug}>
                    <Link
                      href={categoryHref(type.slug)}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMoreOpen(false)}
                      className={`block px-4 py-2.5 text-sm transition-colors hover:bg-brand-50 hover:text-brand-700 ${
                        active ? "font-semibold text-brand-700" : "text-gray-700"
                      }`}
                    >
                      {type.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {/* Off-screen copy used only to measure item widths. */}
      <div
        ref={measureRef}
        aria-hidden
        className="pointer-events-none invisible absolute left-0 top-0 flex h-0 overflow-hidden"
      >
        {types.map((type) => (
          <span key={type.slug} data-item className={`${linkClass} shrink-0`}>
            {type.name}
          </span>
        ))}
        <span data-more className={`${linkClass} shrink-0 gap-1 pl-4`}>
          More
          <Chevron open={false} />
        </span>
      </div>
    </nav>
  );
}

/** Mobile menu section: all product types, two per row. */
export function MobileProductTypesNav({ onNavigate }: { onNavigate: () => void }) {
  const types = useProductTypes();
  const isActive = useIsActive();

  return (
    <section aria-labelledby="mobile-products-heading" className="px-4">
      <p
        id="mobile-products-heading"
        className="pb-2 text-xs font-bold uppercase tracking-wide text-brand-700"
      >
        Products
      </p>
      <ul className="grid grid-cols-2 gap-2">
        {types.map((type) => {
          const active = isActive(type.slug);
          return (
            <li key={type.slug}>
              <Link
                href={categoryHref(type.slug)}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`block rounded-md border px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "border-brand-700 bg-brand-50 font-semibold text-brand-700"
                    : "border-gray-200 text-gray-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                {type.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
