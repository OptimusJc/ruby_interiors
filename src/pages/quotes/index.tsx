import { useRouter } from "next/router";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import Form from "../../components/forms/Form";
import Meta from "@/components/Meta";
import StoreImage from "@/components/store/StoreImage";
import { productImage } from "@/components/store/StoreProductCard";
import Requests from "@/utils/Requests";
import { strapiFetcher } from "@/utils/strapi";
import { productHref } from "@/utils/categories";
import type { InquiryItem, StoreProduct, StrapiOne } from "@/types/strapi";

const SITEKEY = "6LcVGGsrAAAAAAowmNw3jtymjxP6_oKtlhIrAME_";

const Quotes = () => {
  const router = useRouter();
  const param = (name: string) => {
    const value = router.query[name];
    return Array.isArray(value) ? value[0] : value;
  };
  const documentId = param("product");
  // Selections carried over from the product page.
  const variantLabel = param("variant");
  const notes = param("notes");
  const initialQty = Math.min(9999, Math.max(1, Number(param("qty")) || 1));
  const [quantity, setQuantity] = useState<number | null>(null);
  const qty = quantity ?? initialQty;

  // Strapi 5 addresses a single product by documentId.
  const { data, error } = useSWR<StrapiOne<StoreProduct>>(
    router.isReady && documentId ? Requests.productByDocumentId(documentId) : null,
    strapiFetcher,
  );
  const product = data?.data;

  const items: InquiryItem[] =
    documentId && product
      ? [
          {
            product: product.documentId,
            productName: product.name,
            variantLabel,
            quantity: qty,
            notes,
          },
        ]
      : [];

  const image = product ? productImage(product) : undefined;

  return (
    <div className="container">
      <Meta title="Request a Quote | Ruby Interiors" />
      <div className="mx-auto lg:px-4">
        <div className="max-w-2xl mx-auto py-12 lg:max-w-7xl">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Request Quote
            </h1>
          </div>

          {documentId && product && (
            <div className="mx-auto mt-8 flex max-w-xl items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                <StoreImage
                  src={image}
                  alt={product.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Quote for
                </p>
                <Link
                  href={productHref(product.slug)}
                  className="block truncate font-semibold text-gray-900 hover:text-red-700"
                >
                  {product.name}
                </Link>
                {(variantLabel || notes) && (
                  <p className="truncate text-xs text-gray-500">
                    {[variantLabel, notes].filter(Boolean).join(" · ")}
                  </p>
                )}
                <label className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                  Quantity
                  <input
                    type="number"
                    min={1}
                    max={9999}
                    value={qty}
                    onChange={(e) =>
                      setQuantity(Math.min(9999, Math.max(1, Number(e.target.value) || 1)))
                    }
                    className="w-20 rounded-md border-gray-300 px-2 py-1 text-sm"
                  />
                </label>
              </div>
              <Link
                href="/quotes"
                shallow
                replace
                aria-label="Remove product from quote"
                className="text-sm text-gray-500 hover:text-red-700"
              >
                Remove
              </Link>
            </div>
          )}

          {documentId && error && (
            <p className="mx-auto mt-8 max-w-xl rounded-lg bg-gray-50 p-4 text-center text-sm text-gray-600">
              We couldn&apos;t load that product, but you can still describe what you
              need below.
            </p>
          )}

          {/* forms  */}
          <GoogleReCaptchaProvider reCaptchaKey={SITEKEY}>
            <Form title="Request Quote" quoteItems={items} />
          </GoogleReCaptchaProvider>
        </div>
      </div>
    </div>
  );
};

export default Quotes;
