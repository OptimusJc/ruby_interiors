import Link from "next/link";
import { getImageProps } from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import useSWR from "swr";
import { ArrowRight, Pause, Play } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import Requests from "@/utils/Requests";
import { mediaUrl, strapiFetcher } from "@/utils/strapi";
import { cn } from "@/utils/classname";
import type { Banner, BannerPosition, StrapiList } from "@/types/strapi";

/**
 * CMS banners ("banners" collection) for offers and announcements. Each one
 * is shown where its `position` says:
 *
 * - hero: replaces the home-page hero (several rotate)
 * - promo: a band on the home page, below Products & Services
 * - category-strip: a slim strip at the top of every product type page
 *
 * All positions share one request, which pages may pre-load into SWR's
 * `fallback` (see the home page and getCategoryPageProps).
 */

const HERO_INTERVAL_MS = 7000;

/** Live banners for one position, in the CMS's sort order. */
export function useBanners(position: BannerPosition): Banner[] {
  const { data } = useSWR<StrapiList<Banner>>(Requests.fetchActiveBanners, strapiFetcher);
  return (data?.data ?? []).filter(
    (banner) => banner.position === position && banner.isActive !== false && banner.title,
  );
}

// ---- shared pieces ------------------------------------------------------------------

/** Banner photo, swapped for `mobileImage` (when set) below the md breakpoint. */
function BannerPicture({
  banner,
  sizes,
  priority = false,
  className,
}: {
  banner: Banner;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const desktop = mediaUrl(banner.image);
  const mobile = mediaUrl(banner.mobileImage);
  if (!desktop && !mobile) return null;

  const common = {
    alt: banner.image?.alternativeText || "",
    fill: true,
    sizes,
    priority,
  };
  // React 18 only passes fetchPriority through in lowercase.
  const {
    props: { fetchPriority, ...imgProps },
  } = getImageProps({
    ...common,
    src: (desktop ?? mobile)!,
    className: cn("object-cover", className),
  });
  const mobileSrcSet =
    desktop && mobile ? getImageProps({ ...common, src: mobile }).props.srcSet : undefined;

  return (
    <picture>
      {mobileSrcSet && <source media="(max-width: 767px)" srcSet={mobileSrcSet} />}
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props from getImageProps */}
      <img {...imgProps} {...(fetchPriority ? { fetchpriority: fetchPriority } : {})} />
    </picture>
  );
}

const isExternal = (url: string) => /^https?:\/\//i.test(url);

/** The banner's call to action, or nothing when it has no link. */
function BannerLink({ banner, className }: { banner: Banner; className: string }) {
  const href = banner.linkUrl?.trim();
  if (!href) return null;
  const external = isExternal(href);

  return (
    <Link
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {banner.linkLabel?.trim() || "Learn more"}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}

// ---- hero ---------------------------------------------------------------------------

/**
 * Home-page hero from "hero" banners, or `fallback` when none is live. Several
 * banners cross-fade every 7 s; hovering, focusing, the pause button or
 * reduced motion stop that.
 */
export function HeroBanners({ fallback }: { fallback: ReactNode }) {
  const banners = useBanners("hero");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const count = banners.length;
  const current = count ? active % count : 0;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const rotating = count > 1 && !paused && !holding && !reducedMotion;
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % count), HERO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [rotating, count]);

  if (count === 0) return <>{fallback}</>;

  return (
    <section
      aria-roledescription={count > 1 ? "carousel" : undefined}
      aria-label="Offers and announcements"
      className="container pt-6 lg:pt-8"
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={() => setHolding(false)}
    >
      <div className="relative grid overflow-hidden rounded-lg bg-gray-900">
        {banners.map((banner, index) => {
          const isActive = index === current;
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <article
              key={banner.documentId}
              aria-roledescription={count > 1 ? "slide" : undefined}
              aria-label={count > 1 ? `${index + 1} of ${count}` : undefined}
              aria-hidden={!isActive || undefined}
              // React 18 only forwards inert as a string; it keeps hidden slides out of tab order.
              {...(!isActive ? ({ inert: "" } as Record<string, string>) : {})}
              className={cn(
                "relative flex min-h-[440px] items-end transition-opacity duration-700 [grid-area:1/1] md:items-center lg:min-h-[520px]",
                isActive ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <BannerPicture
                banner={banner}
                sizes="(max-width: 1536px) 100vw, 1536px"
                priority={index === 0}
                className={cn(
                  "transition-transform duration-[8000ms] ease-out",
                  isActive && !reducedMotion ? "scale-105" : "scale-100",
                )}
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/50 to-gray-950/10 md:bg-gradient-to-r md:from-gray-950/85 md:via-gray-950/45 md:to-transparent"
              />

              <div
                key={isActive ? `on-${index}` : `off-${index}`}
                className={cn(
                  "relative flex max-w-xl flex-col gap-4 p-6 pb-16 sm:p-10 sm:pb-16 lg:p-14",
                  isActive && "motion-safe:animate-fade-up-slow",
                )}
              >
                <Heading className="text-balance text-4xl font-semibold tracking-tight text-white lg:text-5xl">
                  {banner.title}
                </Heading>
                {banner.subtitle && (
                  <p className="text-pretty text-lg text-gray-200">{banner.subtitle}</p>
                )}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {banner.linkUrl?.trim() ? (
                    <>
                      <BannerLink banner={banner} className={buttonVariants({ size: "lg" })} />
                      <Link href="/quotes" className={buttonVariants({ variant: "inverse", size: "lg" })}>
                        Request Quote
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link href="/quotes" className={buttonVariants({ size: "lg" })}>
                        Request Quote
                      </Link>
                      <Link
                        href="#products"
                        className={buttonVariants({ variant: "inverse", size: "lg" })}
                      >
                        Browse Products
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        {count > 1 && (
          <div className="absolute bottom-4 right-4 flex items-center gap-3 rounded-full bg-gray-950/40 px-3 py-2 backdrop-blur-sm sm:bottom-6 sm:right-6">
            <div className="flex items-center gap-2">
              {banners.map((banner, index) => (
                <button
                  key={banner.documentId}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show ${banner.title}`}
                  aria-current={index === current || undefined}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    index === current ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play banners" : "Pause banners"}
              aria-pressed={paused}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white hover:bg-white/20 motion-reduce:hidden"
            >
              {paused ? <Play className="h-3.5 w-3.5" aria-hidden /> : <Pause className="h-3.5 w-3.5" aria-hidden />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ---- promo --------------------------------------------------------------------------

/** Home-page offer bands from "promo" banners: photo beside brand panel, sides alternating. */
export function PromoBanners() {
  const banners = useBanners("promo");
  if (banners.length === 0) return null;

  return (
    <section aria-label="Current offers" className="container flex flex-col gap-6">
      {banners.map((banner, index) => (
        <article
          key={banner.documentId}
          className="group grid overflow-hidden rounded-lg bg-brand-700 text-white md:grid-cols-2"
        >
          <div
            className={cn(
              "relative min-h-[220px] overflow-hidden bg-brand-800 md:min-h-[320px]",
              index % 2 === 1 && "md:order-2",
            )}
          >
            <BannerPicture
              banner={banner}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center gap-3 p-8 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-100">
              Ruby Interiors offers
            </p>
            <h2 className="text-balance text-2xl font-semibold tracking-tight lg:text-3xl">
              {banner.title}
            </h2>
            {banner.subtitle && (
              <p className="text-pretty text-base text-brand-100">{banner.subtitle}</p>
            )}
            <div className="pt-3">
              <BannerLink
                banner={banner}
                className={buttonVariants({ variant: "inverse" })}
              />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

// ---- category strip -----------------------------------------------------------------

/** Slim strips from "category-strip" banners, for the top of product type pages. */
export function CategoryStripBanners({ className }: { className?: string }) {
  const banners = useBanners("category-strip");
  if (banners.length === 0) return null;

  return (
    <aside aria-label="Offers" className={cn("flex flex-col gap-3", className)}>
      {banners.map((banner) => (
        <div
          key={banner.documentId}
          className="flex items-center gap-4 rounded-lg border border-brand-100 bg-brand-50 p-3 pr-4 animate-fade-in"
        >
          <div className="relative hidden h-14 w-20 shrink-0 overflow-hidden rounded-md bg-brand-100 sm:block">
            <BannerPicture banner={banner} sizes="80px" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="text-sm font-semibold text-gray-900">{banner.title}</p>
            {banner.subtitle && (
              <p className="line-clamp-2 text-sm text-gray-600">{banner.subtitle}</p>
            )}
          </div>
          <BannerLink
            banner={banner}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
          />
        </div>
      ))}
    </aside>
  );
}
