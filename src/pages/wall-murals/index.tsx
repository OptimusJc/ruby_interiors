"use client";
import Image from "next/image";
import { useEffect, useMemo, useCallback, memo } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Requests from "../../utils/Requests";
import ModalContent from "@/components/modal/ModalContent";
import {
  topFunction,
  formatItemCode,
  createSlug,
} from "../../utils/utilFunctions";
import useSWR from "swr";
import ReactMarkdown from "react-markdown";
import Meta from "@/components/Meta";
import Breadcrumb from "@/components/Breadcrumb";
import { useRouter } from "next/router";
import { RESPONSIVE_CONFIG } from "@/utils/utilFunctions";
import useFetcher from "@/hooks/useFetcher";
import useContactPaperState from "@/hooks/useContactPaperState";
import ProductButton from "@/components/ProductButton";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import CarouselImageItem from "@/components/CarouselImageItem";
import { chunkArray } from "../../utils/utilFunctions";

const WallMurals: React.FC = () => {
  const router = useRouter();
  const { query } = router;

  const state = useContactPaperState();

  // Memoize the SWR key to prevent unnecessary refetches
  const swrKey = useMemo(
    () => `${process.env.NEXT_PUBLIC_BASE_URL}${Requests.fetchMurals}`,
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

  // Get current subcategory from URL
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

  // Get current image (either selected or default)
  const currentImage = useMemo(() => {
    if (!displayedProduct) return null;

    if (state.selectedImageId) {
      // Check if selected image is in optional images
      const optionalImage = displayedProduct.optionalImages?.data?.find(
        (img: any) => img.id === state.selectedImageId,
      );
      if (optionalImage) return optionalImage;

      // Check if it's the main image
      if (displayedProduct.image?.data?.id === state.selectedImageId) {
        return displayedProduct.image.data;
      }
    }

    // Default to main image
    return displayedProduct.image?.data;
  }, [displayedProduct, state.selectedImageId]);

  // Get all images for carousel (excluding the currently displayed one)
  const carouselImages = useMemo(() => {
    if (!displayedProduct) return [];

    const allImages = [];

    // Add main image if it's not the currently displayed one
    if (
      displayedProduct.image?.data &&
      displayedProduct.image.data.id !== currentImage?.id
    ) {
      allImages.push(displayedProduct.image.data);
    }

    // Add optional images (excluding the currently displayed one)
    if (displayedProduct.optionalImages?.data) {
      const filtered = displayedProduct.optionalImages.data.filter(
        (img: any) => img.id !== currentImage?.id,
      );
      allImages.push(...filtered);
    }

    return allImages;
  }, [displayedProduct, currentImage]);

  // Memoized event handlers
  const handleSubCategoryClick = useCallback(
    (subcategory: string) => {
      state.resetAllState();
      state.setSelectedSubcategory(subcategory);
      router.push(`/wall-murals?subcategory=${subcategory}`, undefined, {
        shallow: true,
      });
    },
    [state, router],
  );

  // const handleProductSelection = useCallback(
  //   (productId: number) => {
  //     state.setSelectedProductId(productId);
  //     state.setSelectedImageId(null); // Reset image selection
  //     state.setCount(1); // Reset count when selecting new product
  //     topFunction();
  //   },
  //   [state],
  // );

  const handleImageSelection = useCallback(
    (imageId: number) => {
      state.setSelectedImageId(imageId);
      state.setCount(1); // Reset count when selecting new image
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
    const code = currentImage
      ? formatItemCode(currentImage.attributes?.name)
      : "";
    state.setItemCode(code);
    state.setShowModal(true);
  }, [currentImage, state]);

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
        `/wall-murals?subcategory=${firstSubcategory}`,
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
      <ErrorMessage message="Error loading contact paper data. Please try again later." />
    );
  }

  if (!products || products.length === 0) {
    return (
      <ErrorMessage message="No contact papers available at the moment." />
    );
  }

  if (!displayedProduct || !currentImage) {
    return <LoadingSpinner />;
  }

  const totalPrice = (displayedProduct?.price || 0) * state.count;

  return (
    <div>
      <Meta
        title="Nature-Inspired Wall Murals Kenya | Serene & Custom – Ruby Interiors"
        description="Discover stunning nature-inspired wall murals in Kenya—lush forests, waterfalls, wildlife. Custom designs, durable materials, and expert installation across Nairobi & beyond."
        keywords="'nature-inspired wall murals Kenya', 'Nature wall murals Nairobi', 'Forest mural Kenya', 'Waterfall wall mural Kenya', 'Wildlife wall murals Kenya', 'Scenic wall murals Kenya'"
      />

      <Breadcrumb route={router.route} subcategory={currentSlug} />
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
                src={currentImage.attributes?.url}
                width={500}
                height={500}
                alt={currentImage.attributes?.name || "Contact paper"}
                className="md:w-full md:object-cover md:object-center rounded-lg shadow-lg"
              />
              <p className="py-4 text-gray-600">
                <span className="font-bold text-gray-900">Item Code: </span>
                {formatItemCode(currentImage.attributes?.name)}
              </p>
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
            <div className="p-6 rounded-lg bg-red-300">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-gray-700">
                  Amount per Meter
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
                  className="bg-maroon-500 hover:bg-maroon-600 text-white-100 rounded-lg px-6 py-3 font-semibold capitalize transition-colors focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:ring-offset-2"
                  onClick={handlePlaceOrder}
                >
                  Place Order
                </button>
              </div>
            </div>
          </section>

          {carouselImages.length > 0 && (
            <section className="mb-12" aria-label="Available designs">
              <h2 className="text-xl font-bold mb-4 text-gray-900">
                Available Designs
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
                {chunkArray(carouselImages, 2).map((chunk, idx) => (
                  <div key={idx} className="grid grid-rows-2 gap-4">
                    {chunk.map((image: any) => (
                      <CarouselImageItem
                        key={image.id}
                        image={image}
                        onClick={handleImageSelection}
                      />
                    ))}
                  </div>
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

export default memo(WallMurals);
