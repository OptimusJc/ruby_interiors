import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import StoreProductCard, { productImage } from "@/components/store/StoreProductCard";
import StoreImage from "@/components/store/StoreImage";
import SectionHeader from "@/components/SectionHeader";
import { formatMoney, productBadge, unitLabel, unitPrice } from "@/components/store/price";
import { Button, buttonVariants } from "@/components/ui/button";
import Requests from "@/utils/Requests";
import { productHref } from "@/utils/categories";
import { mediaUrl, strapiFetcher } from "@/utils/strapi";
import { cn } from "@/utils/classname";
import type { StoreProduct, StrapiList } from "@/types/strapi";

const LIMIT = 8;

/**
 * Home-page "Showroom picks": the first featured product as a large photo
 * spotlight, the rest in a swipeable rail beside it. Hidden if there are none.
 */
export default function FeaturedProducts() {
  const { data } = useSWR<StrapiList<StoreProduct>>(
    Requests.fetchFeaturedProducts,
    strapiFetcher,
  );
  const products = (data?.data ?? []).slice(0, LIMIT);
  if (products.length === 0) return null;

  const [spotlight, ...rest] = products;

  return (
    <section
      aria-labelledby="featured-products"
      className="border-y border-gray-200 bg-gray-50 py-12 lg:py-16"
    >
      <div className="container flex flex-col gap-8">
        <SectionHeader
          id="featured-products"
          eyebrow="Showroom picks"
          title="Featured Products"
          lead="A hand-picked selection from our showroom, ready to order or sample at your site visit."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Spotlight
            product={spotlight}
            className={rest.length > 0 ? "lg:col-span-5" : "lg:col-span-12"}
          />
          {rest.length > 0 && <Rail products={rest} />}
        </div>
      </div>
    </section>
  );
}

function Spotlight({ product, className }: { product: StoreProduct; className?: string }) {
  const href = productHref(product.slug);
  const image = mediaUrl(product.coverImage, "large") ?? productImage(product);
  const price = unitPrice(product);
  const unit = unitLabel(product.pricingUnit);
  const meta = [product.category?.name ?? product.mainCategory?.name, productBadge(product)]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-lg bg-gray-900",
        className,
      )}
    >
      <StoreImage
        src={image}
        alt=""
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 40vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/30 to-transparent"
      />

      <div className="relative flex flex-col gap-3 p-6 sm:p-8">
        <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          Featured · {meta}
        </span>
        <h3 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {product.name}
        </h3>
        {product.shortDescription && (
          <p className="line-clamp-2 max-w-md text-pretty text-sm text-gray-200">
            {product.shortDescription}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-base font-semibold tabular-nums text-white">
            {price == null ? (
              "Price on request"
            ) : (
              <>
                {formatMoney(price, product.currency)}
                {unit && <span className="ml-1 text-sm font-normal text-gray-200">{unit}</span>}
              </>
            )}
          </p>
          <span className={buttonVariants({ variant: "inverse" })}>
            View product
            <ArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

function Rail({ products }: { products: StoreProduct[] }) {
  const railRef = useRef<HTMLUListElement>(null);
  const [canScroll, setCanScroll] = useState({ back: false, forward: false });

  const update = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setCanScroll({
      back: rail.scrollLeft > 4,
      forward: rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update, products.length]);

  const scroll = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (rail) rail.scrollBy({ left: direction * rail.clientWidth, behavior: "smooth" });
  };

  const showControls = canScroll.back || canScroll.forward;

  return (
    <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
      <ul
        ref={railRef}
        onScroll={update}
        aria-label="More featured products"
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto px-4 pb-1 sm:mx-0 sm:scroll-px-0 sm:px-0"
      >
        {products.map((product) => (
          <li
            key={product.documentId}
            className="grid w-[80%] shrink-0 snap-start sm:w-[calc(50%-12px)]"
          >
            <StoreProductCard product={product} />
          </li>
        ))}
      </ul>

      {showControls && (
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="secondary"
            size="icon"
            onClick={() => scroll(-1)}
            disabled={!canScroll.back}
            aria-label="Previous products"
          >
            <ChevronLeft aria-hidden />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => scroll(1)}
            disabled={!canScroll.forward}
            aria-label="Next products"
          >
            <ChevronRight aria-hidden />
          </Button>
        </div>
      )}
    </div>
  );
}
