import Link from "next/link";
import { getImageProps } from "next/image";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import useSWR from "swr";
import { ArrowRight, Pause, Play } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import useReducedMotion from "@/hooks/useReducedMotion";
import useRevealed from "@/hooks/useRevealed";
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
 * - category-strip: a strip at the top of every product type page (several rotate)
 *
 * All positions share one request, which pages may pre-load into SWR's
 * `fallback` (see the home page and getCategoryPageProps).
 *
 * Motion (light sweeps, pulsing badges, moving gradients, slow zooms, timed
 * rotation) is all `motion-safe`: with reduced motion the banners stand still
 * and several of one kind are listed instead of rotated.
 */

const HERO_SECONDS = 7;
const STRIP_SECONDS = 5;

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

/** A band of light that sweeps across its (relative, overflow-hidden) parent every few seconds. */
function Sheen({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] bg-gradient-to-r from-transparent via-white/25 to-transparent motion-safe:animate-shimmer motion-reduce:hidden",
        className,
      )}
    />
  );
}

/** A dot with a ping ring, in the current text colour: "this is live". */
function LiveDot() {
  return (
    <span aria-hidden className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full rounded-full bg-current opacity-75 motion-safe:animate-ping" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
    </span>
  );
}

/** Arrow that nudges right while its `group/cta` link is hovered. */
const ctaArrow = (
  <ArrowRight
    className="h-4 w-4 transition-transform group-hover/cta:translate-x-1"
    aria-hidden
  />
);

const isExternal = (url: string) => /^https?:\/\//i.test(url);

/** The banner's call to action, or nothing when it has no link. */
function BannerLink({
  banner,
  className,
  sheen,
}: {
  banner: Banner;
  className: string;
  /** Light sweep across the button (for solid buttons). */
  sheen?: boolean;
}) {
  const href = banner.linkUrl?.trim();
  if (!href) return null;

  return (
    <Link
      href={href}
      className={cn("group/cta", sheen && "relative overflow-hidden", className)}
      {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {sheen && <Sheen />}
      {banner.linkLabel?.trim() || "Learn more"}
      {ctaArrow}
    </Link>
  );
}

/** Staggered entrance: `step` 0, 1, 2… start 120 ms apart. */
function stagger(step: number, on: boolean): { className?: string; style?: CSSProperties } {
  return on
    ? { className: "motion-safe:animate-fade-up-slow", style: { animationDelay: `${step * 120}ms` } }
    : {};
}

// ---- hero ---------------------------------------------------------------------------

/**
 * Home-page hero from "hero" banners, or `fallback` when none is live.
 * Each slide zooms its photo slowly and brings its text in line by line;
 * several slides advance when the active dot's progress bar fills, so pausing
 * (hover, focus, the pause button) freezes the bar where it is.
 */
export function HeroBanners({ fallback }: { fallback: ReactNode }) {
  const banners = useBanners("hero");
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const count = banners.length;
  const current = count ? active % count : 0;

  if (count === 0) return <>{fallback}</>;

  // Wait for a definite "no" to reduced motion: the global reduced-motion CSS
  // would end the progress bar at once and skip through the slides.
  const rotating = count > 1 && reducedMotion === false;
  const next = () => setActive((i) => (i + 1) % count);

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
      <div className="relative grid overflow-hidden rounded-lg bg-gray-950 shadow-xl shadow-brand-900/10">
        {banners.map((banner, index) => {
          const isActive = index === current;
          const Heading = index === 0 ? "h1" : "h2";
          const step = (n: number) => stagger(n, isActive);
          const hasLink = Boolean(banner.linkUrl?.trim());

          return (
            <article
              key={banner.documentId}
              aria-roledescription={count > 1 ? "slide" : undefined}
              aria-label={count > 1 ? `${index + 1} of ${count}` : undefined}
              aria-hidden={!isActive || undefined}
              // React 18 only forwards inert as a string; it keeps hidden slides out of tab order.
              {...(!isActive ? ({ inert: "" } as Record<string, string>) : {})}
              className={cn(
                "relative flex min-h-[460px] items-end overflow-hidden transition-opacity duration-700 [grid-area:1/1] md:items-center lg:min-h-[540px]",
                isActive ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <BannerPicture
                banner={banner}
                sizes="(max-width: 1536px) 100vw, 1536px"
                priority={index === 0}
                className={cn(isActive && "motion-safe:animate-ken-burns")}
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-950/55 to-gray-950/10 md:bg-gradient-to-r md:from-gray-950/90 md:via-gray-950/50 md:to-transparent"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-brand-600/40 blur-3xl motion-safe:animate-drift"
              />

              <div
                key={isActive ? `on-${index}` : `off-${index}`}
                className="relative flex max-w-xl flex-col gap-4 p-6 pb-20 sm:p-10 sm:pb-20 lg:p-14"
              >
                <span
                  style={step(0).style}
                  className={cn(
                    "inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm",
                    step(0).className,
                  )}
                >
                  <span className="text-brand-300">
                    <LiveDot />
                  </span>
                  Happening now
                </span>

                <div style={step(1).style} className={cn("flex flex-col gap-3", step(1).className)}>
                  <Heading className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {banner.title}
                  </Heading>
                  <span
                    aria-hidden
                    className={cn(
                      "h-1 w-20 origin-left rounded-full bg-gradient-to-r from-brand-500 to-brand-300",
                      isActive && "motion-safe:animate-grow-x",
                    )}
                    style={isActive ? { animationDelay: "450ms" } : undefined}
                  />
                </div>

                {banner.subtitle && (
                  <p
                    style={step(2).style}
                    className={cn("text-pretty text-lg text-gray-200", step(2).className)}
                  >
                    {banner.subtitle}
                  </p>
                )}

                <div
                  style={step(3).style}
                  className={cn("flex flex-wrap items-center gap-3 pt-2", step(3).className)}
                >
                  {hasLink ? (
                    <BannerLink banner={banner} sheen className={buttonVariants({ size: "lg" })} />
                  ) : (
                    <Link
                      href="/quotes"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "group/cta relative overflow-hidden",
                      )}
                    >
                      <Sheen />
                      Request Quote
                      {ctaArrow}
                    </Link>
                  )}
                  <Link
                    href={hasLink ? "/quotes" : "#products"}
                    className={buttonVariants({ variant: "inverse", size: "lg" })}
                  >
                    {hasLink ? "Request Quote" : "Browse Products"}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}

        {count > 1 && (
          <div className="absolute bottom-4 right-4 flex items-center gap-3 rounded-full bg-gray-950/50 px-3 py-2 backdrop-blur-sm sm:bottom-6 sm:right-6">
            <div className="flex items-center gap-2">
              {banners.map((banner, index) => {
                const isCurrent = index === current;
                return (
                  <button
                    key={banner.documentId}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show ${banner.title}`}
                    aria-current={isCurrent || undefined}
                    className={cn(
                      "relative h-2 overflow-hidden rounded-full bg-white/40 transition-all duration-300 hover:bg-white/70",
                      isCurrent ? "w-10" : "w-2",
                    )}
                  >
                    {isCurrent &&
                      (rotating ? (
                        <span
                          key={current}
                          aria-hidden
                          onAnimationEnd={next}
                          className="absolute inset-0 origin-left animate-progress bg-white"
                          style={
                            {
                              "--progress-duration": `${HERO_SECONDS}s`,
                              animationPlayState: paused || holding ? "paused" : "running",
                            } as CSSProperties
                          }
                        />
                      ) : (
                        <span aria-hidden className="absolute inset-0 bg-white" />
                      ))}
                  </button>
                );
              })}
            </div>
            {rotating && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play banners" : "Pause banners"}
                aria-pressed={paused}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white hover:bg-white/20"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden />
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// ---- promo --------------------------------------------------------------------------

/** Home-page offer bands from "promo" banners, photo side alternating. */
export function PromoBanners() {
  const banners = useBanners("promo");
  if (banners.length === 0) return null;

  return (
    <section aria-label="Current offers" className="container flex flex-col gap-6">
      {banners.map((banner, index) => (
        <PromoCard key={banner.documentId} banner={banner} imageRight={index % 2 === 1} />
      ))}
    </section>
  );
}

/**
 * Photo beside a brand panel with a flowing gradient, a slowly turning ring
 * and a light sweep. Photo and panel slide in from opposite sides when the
 * band scrolls into view.
 */
function PromoCard({ banner, imageRight }: { banner: Banner; imageRight: boolean }) {
  const { ref, revealed } = useRevealed<HTMLElement>(0.25);
  const enter = (fromLeft: boolean) =>
    revealed
      ? fromLeft
        ? "motion-safe:animate-fade-left"
        : "motion-safe:animate-fade-right"
      : "motion-safe:opacity-0";

  return (
    <article
      ref={ref}
      className="group grid overflow-hidden rounded-lg shadow-xl shadow-brand-900/15 md:grid-cols-2"
    >
      <div
        className={cn(
          "relative min-h-[240px] overflow-hidden bg-brand-800 md:min-h-[340px]",
          imageRight && "md:order-2",
          enter(!imageRight),
        )}
      >
        <BannerPicture
          banner={banner}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="motion-safe:animate-ken-burns-loop"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 shadow-md">
          <LiveDot />
          Special offer
        </span>
      </div>

      {/* The gradient flow and the slide-in are separate layers: one element
          can't run two `animation`s from two utility classes. */}
      <div className={cn("relative", enter(imageRight))} style={revealed ? { animationDelay: "120ms" } : undefined}>
        <div className="relative flex h-full flex-col justify-center gap-4 overflow-hidden bg-gradient-to-br from-brand-700 via-brand-900 to-brand-600 bg-[length:200%_200%] p-8 text-white motion-safe:animate-gradient-flow lg:p-12">
          <span
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-2 border-dashed border-white/15 motion-safe:animate-[spin_40s_linear_infinite]"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -right-8 h-40 w-40 rounded-full border border-white/10"
          />
          <Sheen className="w-1/4 via-white/10" />

          <h2 className="relative text-balance text-3xl font-semibold tracking-tight lg:text-4xl">
            {banner.title}
          </h2>
          {banner.subtitle && (
            <p className="relative text-pretty text-base text-brand-100 lg:text-lg">
              {banner.subtitle}
            </p>
          )}
          <div className="relative pt-2">
            <BannerLink
              banner={banner}
              className={cn(buttonVariants({ variant: "inverse", size: "lg" }), "shadow-lg")}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

// ---- category strip -----------------------------------------------------------------

/**
 * Strips from "category-strip" banners, for the top of product type pages.
 * Several share one slot and rotate every 5 s (paused on hover or focus);
 * with reduced motion they are listed.
 */
export function CategoryStripBanners({ className }: { className?: string }) {
  const banners = useBanners("category-strip");
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [holding, setHolding] = useState(false);
  const count = banners.length;
  // One slot unless reduced motion is on; the timer waits for a definite "no".
  const single = count > 1 && reducedMotion !== true;
  const rotating = count > 1 && reducedMotion === false;
  const current = count ? active % count : 0;

  useEffect(() => {
    if (!rotating || holding) return;
    const timer = window.setInterval(
      () => setActive((i) => (i + 1) % count),
      STRIP_SECONDS * 1000,
    );
    return () => window.clearInterval(timer);
  }, [rotating, holding, count]);

  if (count === 0) return null;

  const shown = single ? [banners[current]] : banners;
  const dots = single ? (
    <div className="flex items-center gap-1.5">
      {banners.map((banner, index) => (
        <button
          key={banner.documentId}
          type="button"
          onClick={() => setActive(index)}
          aria-label={`Show ${banner.title}`}
          aria-current={index === current || undefined}
          className={cn(
            "h-1.5 rounded-full transition-all duration-300",
            index === current ? "w-4 bg-brand-700" : "w-1.5 bg-brand-200 hover:bg-brand-300",
          )}
        />
      ))}
    </div>
  ) : null;

  return (
    <aside
      aria-label="Offers"
      className={cn("flex flex-col gap-3", className)}
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={() => setHolding(false)}
    >
      {shown.map((banner) => (
        <StripCard key={banner.documentId} banner={banner} dots={dots} />
      ))}
    </aside>
  );
}

/** One strip: animated gradient border, live badge, light sweep. */
function StripCard({ banner, dots }: { banner: Banner; dots: ReactNode }) {
  return (
    <div className="rounded-lg bg-gradient-to-r from-brand-300 via-brand-700 to-brand-300 bg-[length:200%_200%] p-[1.5px] shadow-md shadow-brand-900/10 motion-safe:animate-gradient-flow">
      <div className="relative flex items-center gap-4 overflow-hidden rounded-[calc(0.5rem-1.5px)] bg-white p-3 pr-4 motion-safe:animate-fade-up">
        <Sheen className="via-brand-100/80" />

        <div className="relative hidden h-14 w-20 shrink-0 overflow-hidden rounded-md bg-brand-100 sm:block">
          <BannerPicture banner={banner} sizes="80px" />
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-700 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
              <LiveDot />
              Now on
            </span>
            <p className="text-sm font-semibold text-gray-900">{banner.title}</p>
          </div>
          {banner.subtitle && (
            <p className="line-clamp-2 text-sm text-gray-600">{banner.subtitle}</p>
          )}
        </div>

        <div className="relative flex shrink-0 flex-col items-end gap-2">
          <BannerLink banner={banner} sheen className={buttonVariants({ size: "sm" })} />
          {dots}
        </div>
      </div>
    </div>
  );
}
