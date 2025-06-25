"use client";
import Image from "next/image";
import {
  Suspense,
  useEffect,
  useMemo,
  useState,
  useCallback,
  memo,
} from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Requests from "../../utils/Requests";
import { Product } from "../../utils/PropTypes";
import ModalContent from "@/components/modal/ModalContent";
import {
  topFunction,
  formatItemCode,
  createSlug,
} from "../../utils/utilFunctions";
import useSWR from "swr";
import { ClapSpinner } from "react-spinners-kit";
import ReactMarkdown from "react-markdown";
import Meta from "@/components/meta/Meta";
import { useRouter } from "next/router";
import {
  RESPONSIVE_CONFIG,
  RESPONSIVE_SWATCH,
} from "../../utils/utilFunctions";
import useFetcher from "@/hooks/useFetcher";
import useWindowFilmsState from "@/hooks/useWindowFilmsState";
import ProductButton from "@/components/productButton";

const formatSwatchName = (name: string): string => {
  const pattern = [
    "-Vertical Blinds Fabric.jpg",
    "Vertical Blinds Fabric.jpg",
    "-Vertical Blinds Fabric.jpg",
    "- Vertical Blinds Fabric.jpg",
    "-Vertical-blinds-.jpg",
    "Office-roller-blinds-in-Kenya.jpg",
    "office-blinds.jpg",
    "Sheer-roller-Blinds.jpg",
    "(2).jpg",
    "Sunscreen-roller-blinds.jpg",
    ".jpg",
  ];
  const regex = new RegExp(pattern.join("|"), "gi");
  return name.replace(regex, "");
};

const CarouselItem = memo(
  ({
    product,
    onClick,
  }: {
    product: any;
    onClick: (productId: number) => void;
  }) => (
    <button
      type="button"
      className="w-full h-full py-3 md:h-56 md:w-56 lg:h-60 lg:w-60 hover:bg-gray-100 hover:shadow-lg transition-colors rounded-lg"
      onClick={() => onClick(product.id)}
    >
      <Image
        src={product?.image?.data?.attributes?.url}
        alt={String(product.id)}
        width={400}
        height={400}
        className="h-44 object-cover rounded"
        loading="lazy"
      />
      <p className="p-1 text-sm lg:w-54 overflow-hidden text-wrap">
        {formatItemCode(product.image?.data?.attributes?.name)}
      </p>
    </button>
  ),
);

CarouselItem.displayName = "CarouselItem";

const SwatchItem = memo(({ swatch }: { swatch: any }) => (
  <div className="mx-1">
    <Image
      src={swatch?.attributes?.url}
      alt={String(swatch.id)}
      width={120}
      height={120}
      className="w-24 h-24 object-cover rounded"
      loading="lazy"
    />
    <p className="text-xs mt-1">{formatSwatchName(swatch?.attributes?.name)}</p>
  </div>
));

SwatchItem.displayName = "SwatchItem";

const LoadingSpinner = memo(() => (
  <div className="flex justify-center items-center min-h-[200px]">
    <ClapSpinner size={30} frontColor="#9b1c21" />
  </div>
));

LoadingSpinner.displayName = "LoadingSpinner";

const ErrorMessage = memo(({ message }: { message: string }) => (
  <div className="text-maroon-500 text-lg font-semibold text-center p-8">
    {message}
  </div>
));

ErrorMessage.displayName = "ErrorMessage";

const WindowBlinds: React.FC = () => {
  const router = useRouter();
  const { query } = router;

  const state = useWindowFilmsState();

  // Memoize the SWR key to prevent unnecessary refetches
  const swrKey = useMemo(
    () => `${process.env.NEXT_PUBLIC_BASE_URL}${Requests.fetchBlinds}`,
    [],
  );

  const {
    data: products,
    isLoading,
    error,
  } = useSWR(swrKey, useFetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    dedupingInterval: 60000, // 1 minute
  });

  // Get current subcategory from URL (fixed the parameter name)
  const currentSlug = useMemo(
    () => query.subcategory as string,
    [query.subcategory],
  );

  // Find the currently selected subcategory data
  const currentSubcategoryData = useMemo(() => {
    if (!products || !currentSlug) return null;
    return products.find(
      (product: any) =>
        createSlug(product.attributes.subCategory) === currentSlug,
    );
  }, [products, currentSlug]);

  // Get products for the current subcategory
  const currentProducts = useMemo(() => {
    if (!currentSubcategoryData?.attributes?.productInfo) return [];
    return currentSubcategoryData.attributes.productInfo;
  }, [currentSubcategoryData]);
  console.log("currentProducts: ", currentProducts);

  // Find the currently displayed product
  const displayedProduct = useMemo(() => {
    if (!currentProducts.length) return null;

    if (state.selectedProductId) {
      const selected = currentProducts.find(
        (p: any) => p.id === state.selectedProductId,
      );
      if (selected) return selected;
    }

    // Default to first product if none selected
    return currentProducts[0];
  }, [currentProducts, state.selectedProductId]);

  // Get other products for the carousel (excluding the displayed one)
  const otherProducts = useMemo(() => {
    if (!currentProducts.length || !displayedProduct) return [];
    return currentProducts.filter((p: any) => p.id !== displayedProduct.id);
  }, [currentProducts, displayedProduct]);
  console.log("otherProducts: ", otherProducts);

  // Memoized event handlers
  const handleSubCategoryClick = useCallback(
    (subcategory: string) => {
      state.resetAllState();
      state.setSelectedSubcategory(subcategory);
      router.push(`/window-blinds?subcategory=${subcategory}`, undefined, {
        shallow: true,
      });
    },
    [state, router],
  );

  const handleProductSelection = useCallback(
    (productId: number) => {
      state.setSelectedProductId(productId);
      state.setCount(1); // Reset count when selecting new product
      topFunction();
    },
    [state],
  );

  const handleIncrement = useCallback(() => {
    state.setCount((prev) => prev + 1);
  }, [state]);

  const handleDecrement = useCallback(() => {
    state.setCount((prev) => Math.max(1, prev - 1));
  }, [state]);

  const handlePlaceOrder = useCallback(() => {
    const code = displayedProduct
      ? formatItemCode(displayedProduct.image?.data?.attributes?.name)
      : "";
    state.setItemCode(code);
    state.setShowModal(true);
  }, [displayedProduct, state]);

  const handleCloseModal = useCallback(() => {
    state.setShowModal(false);
  }, [state]);

  // Effect for handling URL-based subcategory selection
  useEffect(() => {
    if (products && currentSlug && currentSlug !== state.selectedSubcategory) {
      const matched = products.find(
        (product: any) =>
          createSlug(product.attributes.subCategory) === currentSlug,
      );
      if (matched) {
        state.setSelectedSubcategory(currentSlug);
        state.resetProductState(); // Reset product selection when subcategory changes
      }
    }
  }, [products, currentSlug, state]);

  // Effect to set default subcategory if none is selected
  useEffect(() => {
    if (products && products.length > 0 && !currentSlug) {
      const firstSubcategory = createSlug(products[0].attributes.subCategory);
      router.replace(
        `/window-blinds?subcategory=${firstSubcategory}`,
        undefined,
        {
          shallow: true,
        },
      );
    }
  }, [products, currentSlug, router]);

  // Early returns for loading and error states
  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <ErrorMessage message="Error loading window films data. Please try again later." />
    );
  }

  if (!products || products.length === 0) {
    return <ErrorMessage message="No window films available at the moment." />;
  }

  if (!displayedProduct) {
    return <LoadingSpinner />;
  }

  const totalPrice = (displayedProduct?.price || 0) * state.count;

  return (
    <div>
      <Meta
        title="Window Films - Privacy, Security & UV Protection"
        description="Discover our range of window films including frosted, decorative, privacy, and solar protection films. Professional installation available in Kenya."
        keywords="Frosted window films, Window Tint, Decorative window films, Privacy window film Kenya, Solar protection, UV blocking"
      />

      <div className="container text-sm">
        <nav className="mb-6">
          <ul className="flex flex-wrap justify-evenly h-24 mt-2 lg:justify-start">
            {products.map((product: any) => {
              const slug = createSlug(product.attributes.subCategory);
              return (
                <ProductButton
                  key={product.id}
                  product={product}
                  isActive={currentSlug === slug}
                  onClick={() => handleSubCategoryClick(slug)}
                />
              );
            })}
          </ul>
        </nav>

        <main>
          <section className="my-4 lg:flex lg:justify-between xl:items-center xl:justify-around">
            <div className="max-w-sm mb-4 overflow-hidden md:mb-0 md:h-96 md:max-w-2xl lg:w-[450px] lg:h-2/3">
              <Image
                priority
                src={displayedProduct.image?.data?.attributes?.url}
                width={500}
                height={500}
                alt={
                  displayedProduct.image?.data?.attributes?.name ||
                  "Window film"
                }
                className="md:w-full md:object-cover md:object-center rounded-lg shadow-lg"
              />
              {displayedProduct.swatches?.data?.length > 0 && (
                <div className="h-46 max-w-sm mt-4">
                  <h4 className="font-bold text-lg my-4 lg:mb-2">Swatches:</h4>
                  <Carousel
                    ssr
                    itemClass="image-item"
                    responsive={RESPONSIVE_SWATCH}
                    className="mb-6 lg:mb-0"
                    keyBoardControl
                    showDots={false}
                  >
                    {displayedProduct.swatches.data.map((swatch: any) => (
                      <SwatchItem key={swatch.id} swatch={swatch} />
                    ))}
                  </Carousel>
                </div>
              )}{" "}
            </div>

            <div className="p-4 lg:pl-6 md:max-w-xl lg:w-1/2">
              <h1 className="text-2xl font-bold mb-4 capitalize text-gray-900">
                {displayedProduct.title}
              </h1>

              <article className="prose prose-sm max-w-none mb-6">
                <ReactMarkdown>
                  {displayedProduct.productDescription || ""}
                </ReactMarkdown>
              </article>

              {displayedProduct.functionTitle && (
                <>
                  <h2 className="font-bold text-lg pt-5 pb-3 capitalize text-gray-900">
                    {displayedProduct.functionTitle}
                  </h2>
                  <article className="prose prose-sm max-w-none">
                    <ReactMarkdown>
                      {displayedProduct.functionDescription || ""}
                    </ReactMarkdown>
                  </article>
                </>
              )}
            </div>
          </section>

          <section className="pb-12 pt-6">
            <div className="bg-gray-50 p-6 rounded-lg bg-red-300">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-gray-700">
                  Price per Meter
                </span>
                <span className="text-xl font-bold text-gray-900">
                  KSh {displayedProduct.price?.toLocaleString() || 0}
                </span>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-semibold text-gray-700">Total</span>
                <span className="text-2xl font-bold text-maroon-600">
                  KSh {totalPrice.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center bg-white rounded-lg border">
                  <button
                    className="px-4 py-2 text-maroon-600 hover:bg-maroon-50 rounded-l-lg transition-colors"
                    onClick={handleDecrement}
                    disabled={state.count <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 font-semibold min-w-[3rem] text-center">
                    {state.count}
                  </span>
                  <button
                    className="px-4 py-2 text-maroon-600 hover:bg-maroon-50 rounded-r-lg transition-colors"
                    onClick={handleIncrement}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  className="bg-red-800 hover:bg-red-900 text-white-100 rounded-lg px-6 py-3 font-semibold capitalize transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  onClick={handlePlaceOrder}
                >
                  Place Order
                </button>
              </div>
            </div>
          </section>

          {otherProducts.length > 0 && (
            <section className="mb-12" aria-label="Related products">
              <h2 className="text-xl font-bold mb-4 text-gray-900">
                Related Products
              </h2>
              <Carousel
                ssr
                draggable
                showDots={false}
                itemClass="px-2"
                responsive={RESPONSIVE_CONFIG}
                keyBoardControl
                className="bg-gray-200 py-4"
              >
                {otherProducts.map((product: any) => (
                  <CarouselItem
                    key={product.id}
                    product={product}
                    onClick={handleProductSelection}
                  />
                ))}
              </Carousel>
            </section>
          )}
        </main>
      </div>

      <ModalContent
        itemCode={state.itemCode}
        onClose={handleCloseModal}
        show={state.showModal}
      />
    </div>
  );
};

export default memo(WindowBlinds);
