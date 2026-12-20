import { useRouter } from "next/router";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import QuoteForm from "@/components/forms/QuoteForm";
import Meta from "@/components/Meta";
import StoreImage from "@/components/store/StoreImage";
import { productImage } from "@/components/store/StoreProductCard";
import Requests from "@/utils/Requests";
import { strapiFetcher } from "@/utils/strapi";
import { productHref } from "@/utils/categories";
import type { InquiryItem, StoreProduct, StrapiOne } from "@/types/strapi";

import { RECAPTCHA_SITE_KEY as SITEKEY } from "@/utils/recaptcha";
import { CheckCircle2, Mail, Phone, ReceiptText, Ruler } from "lucide-react";

const CONSULTATION_POINTS = [
  "Premium window blinds & films",
  "Custom wall murals & wallpapers",
  "Luxury carpets & flooring solutions",
  "Tailored interior styling advice",
];

const NEXT_STEPS = [
  {
    icon: Ruler,
    title: "Site measurement & samples",
    text: "We visit your home or office with physical samples and take exact measurements.",
  },
  {
    icon: ReceiptText,
    title: "Itemised quotation",
    text: "You receive clear per-metre or per-unit pricing, including professional installation.",
  },
];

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
    <main className="container flex flex-col gap-10 py-10 lg:py-14">
      <Meta title="Request a Quote | Ruby Interiors" />

      <header className="flex max-w-2xl flex-col gap-2 border-b border-gray-200 pb-8">
        <p className="eyebrow">Tailored estimates &amp; site measurements</p>
        <h1 className="page-title">Request Quote</h1>
        <p className="section-lead">
          Tell us about your project and we&apos;ll provide a tailored quote based on your
          space, style and budget.
        </p>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <GoogleReCaptchaProvider reCaptchaKey={SITEKEY}>
            <QuoteForm
              quoteItems={items}
              defaultInterests={product?.mainCategory ? [product.mainCategory.name] : []}
            >
              {documentId && product && (
                <div className="flex items-center gap-4 rounded-md border border-gray-200 bg-gray-50 p-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-gray-100">
                    <StoreImage src={image} alt={product.name} fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Quote for
                    </p>
                    <Link
                      href={productHref(product.slug)}
                      className="block truncate font-semibold text-gray-900 hover:text-brand-700"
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
                        className="field w-20 px-2 py-1 tabular-nums"
                      />
                    </label>
                  </div>
                  <Link
                    href="/quotes"
                    shallow
                    replace
                    aria-label="Remove product from quote"
                    className="self-start text-sm text-gray-500 hover:text-brand-700"
                  >
                    Remove
                  </Link>
                </div>
              )}

              {documentId && error && (
                <p className="rounded-md bg-gray-50 p-4 text-sm text-gray-600">
                  We couldn&apos;t load that product, but you can still describe what you
                  need below.
                </p>
              )}
            </QuoteForm>
          </GoogleReCaptchaProvider>
        </div>

        <aside className="flex flex-col gap-6 lg:col-span-5">
          <section className="card flex flex-col gap-4 p-6">
            <h2 className="text-lg font-semibold text-gray-900">Request a consultation</h2>
            <p className="text-sm text-gray-600">
              Let&apos;s transform your space into something exceptional. Our interior design
              team will help you select the perfect:
            </p>
            <ul className="flex flex-col gap-3 border-t border-gray-200 pt-4">
              {CONSULTATION_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm text-gray-900">
                  <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-brand-700" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-lg font-semibold text-gray-900">What happens next</h2>
            <ol className="flex flex-col gap-4">
              {NEXT_STEPS.map(({ icon: StepIcon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <StepIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-gray-900">{title}</span>
                    <span className="text-sm text-gray-600">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="card flex flex-col gap-3 p-6">
            <h2 className="text-sm font-semibold text-gray-900">Need an immediate estimate?</h2>
            <p className="text-sm text-gray-600">
              Call or WhatsApp our showroom team directly with your dimensions.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
              <a
                href="tel:+254791333689"
                className="inline-flex items-center gap-1.5 font-semibold tabular-nums text-brand-700 hover:text-brand-800"
              >
                <Phone className="h-4 w-4" aria-hidden />
                0791 333 689
              </a>
              <a
                href="mailto:info@rubyinteriors.co.ke"
                className="inline-flex items-center gap-1.5 text-gray-600 hover:text-brand-700"
              >
                <Mail className="h-4 w-4" aria-hidden />
                info@rubyinteriors.co.ke
              </a>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
};

export default Quotes;
