import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useForm } from "react-hook-form";
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { buttonVariants } from "@/components/ui/button";
import { formatMoney, variantName } from "@/components/store/price";
import Requests from "@/utils/Requests";
import { RECAPTCHA_SITE_KEY } from "@/utils/recaptcha";
import { cn } from "@/utils/classname";
import type { InquiryPayload, ProductVariant, StoreProduct } from "@/types/strapi";

/** What the cost estimator worked out, shown at the top of the form. */
export type QuoteEstimate = {
  /** How the total was reached, e.g. "6 m × KES 1,000 / m". */
  breakdown: string | null;
  total: number | null;
  quantity: number;
  /** e.g. "150 × 180 cm (2.70 m²)" or "6 m". */
  size: string | null;
  /** Measurements as entered, saved on the inquiry item. */
  width?: number;
  height?: number;
  measureUnit?: "cm" | "m";
};

type ProductCopy = { intro: string; notes: string; location: string };

/**
 * Wording that fits each product type: what the team will do with the
 * request, and what to put in the notes so they can quote without a call.
 * Keyed by main category slug.
 */
const COPY: Record<string, ProductCopy> = {
  "window-films": {
    intro: "Send your estimate to our Nairobi team for confirmation and installation scheduling.",
    notes: "Share glass panel dimensions, installation preference, or site visit request.",
    location: "e.g. Westlands, Nairobi",
  },
  "window-blinds": {
    intro: "Send your estimate and our team will confirm sizes, fabric and fitting.",
    notes: "Share each window's width × drop, inside or outside mount, the room, and which side you want the controls.",
    location: "e.g. Kilimani, Nairobi",
  },
  wallpapers: {
    intro: "Send your estimate and our team will confirm the number of rolls and installation.",
    notes: "Share wall width and height, number of walls, the wall's condition, and whether you need installation.",
    location: "e.g. Karen, Nairobi",
  },
  "wall-murals": {
    intro: "Send your estimate and our team will confirm the print size, design and installation.",
    notes: "Share the wall's width and height, the design or photo you have in mind, and the room it's for.",
    location: "e.g. Lavington, Nairobi",
  },
  carpets: {
    intro: "Send your estimate and our team will confirm measurements and fitting.",
    notes: "Share room sizes, the current floor type (tiles, cement, wood), and whether you need fitting or underlay.",
    location: "e.g. Runda, Nairobi",
  },
  "fluted-panels": {
    intro: "Send your estimate and our team will confirm the number of panels and installation.",
    notes: "Share the wall's width and height, your preferred finish, and whether there are sockets or switches on the wall.",
    location: "e.g. Kileleshwa, Nairobi",
  },
  flatboards: {
    intro: "Send your estimate and our team will confirm the number of boards and installation.",
    notes: "Share the wall or ceiling dimensions, your preferred finish, and the room it's for.",
    location: "e.g. Parklands, Nairobi",
  },
  "contact-papers": {
    intro: "Send your estimate and our team will confirm the quantity and application.",
    notes: "Share the surface you want covered (cabinets, worktop, furniture) and its size.",
    location: "e.g. South B, Nairobi",
  },
};

const DEFAULT_COPY: ProductCopy = {
  intro: "Send your estimate to our Nairobi team for confirmation and installation scheduling.",
  notes: "Share measurements, installation preference, or a site visit request.",
  location: "e.g. Westlands, Nairobi",
};

type FormValues = {
  name: string;
  phone: string;
  email: string;
  location: string;
  notes: string;
  /** Honeypot: hidden from people, filled by bots. */
  website: string;
};

type QuoteRequestDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: StoreProduct;
  variant: ProductVariant | null;
  estimate: QuoteEstimate;
};

/**
 * "Request Product Quote" popup: the product and estimate on top, contact
 * details below, sent to Strapi as a quote inquiry. reCAPTCHA only loads
 * once the popup is opened.
 */
export default function QuoteRequestDialog(props: QuoteRequestDialogProps) {
  return (
    <DialogPrimitive.Root open={props.open} onOpenChange={props.onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-gray-900/50 backdrop-blur-[2px] data-[state=open]:animate-fade-in" />
        <DialogPrimitive.Content
          className="fixed inset-x-0 bottom-0 z-50 max-h-[92vh] overflow-y-auto rounded-t-lg bg-white p-6 font-sans text-gray-900 shadow-lg focus:outline-none data-[state=open]:animate-fade-up sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-full sm:max-w-2xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-lg sm:p-8 sm:data-[state=open]:animate-fade-in"
        >
          {props.open && (
            <GoogleReCaptchaProvider reCaptchaKey={RECAPTCHA_SITE_KEY}>
              <QuoteForm {...props} />
            </GoogleReCaptchaProvider>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function QuoteForm({ onOpenChange, product, variant, estimate }: QuoteRequestDialogProps) {
  const copy = COPY[product.mainCategory?.slug ?? ""] ?? DEFAULT_COPY;
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ mode: "onTouched" });

  const optionLabel = variant
    ? `${variantName(variant)}${variant.sku ? ` (SKU ${variant.sku})` : ""}`
    : null;

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    try {
      const token = executeRecaptcha ? await executeRecaptcha("quote_request") : undefined;

      const estimateNote = [
        estimate.size && `Size: ${estimate.size}`,
        estimate.breakdown && `Calculation: ${estimate.breakdown}`,
        estimate.total != null && `Website estimate: ${formatMoney(estimate.total, product.currency)}`,
      ]
        .filter(Boolean)
        .join(". ");

      const data: InquiryPayload = {
        type: "quote",
        customerName: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        preferredContact: "whatsapp",
        location: values.location.trim() || undefined,
        message: values.notes.trim() || undefined,
        items: [
          {
            product: product.documentId,
            productName: product.name,
            variantLabel: optionLabel ?? undefined,
            quantity: estimate.quantity,
            width: estimate.width,
            height: estimate.height,
            measureUnit: estimate.measureUnit,
            notes: estimateNote || undefined,
          },
        ],
        ...(values.website ? { website: values.website } : {}),
      };

      const response = await fetch(Requests.createInquiry, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, data }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We couldn't send your request.");

      setStatus("sent");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "We couldn't send your request.",
      );
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
          </svg>
        </span>
        <DialogPrimitive.Title className="text-xl font-semibold text-gray-900">
          Quote request sent
        </DialogPrimitive.Title>
        <DialogPrimitive.Description className="max-w-md text-sm text-gray-600">
          Thank you. Our Nairobi team will confirm your quote for {product.name} on
          WhatsApp or by phone, usually within one working day.
        </DialogPrimitive.Description>
        <DialogPrimitive.Close className={buttonVariants({ className: "mt-2" })}>
          Done
        </DialogPrimitive.Close>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <header className="flex items-start justify-between gap-6 border-b border-gray-200 pb-5">
        <div className="flex flex-col gap-2">
          <DialogPrimitive.Title className="text-balance text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
            Request Product Quote
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="max-w-xl text-pretty text-sm leading-relaxed text-gray-600">
            {copy.intro}
          </DialogPrimitive.Description>
        </div>
        <DialogPrimitive.Close
          aria-label="Close"
          className={buttonVariants({ variant: "secondary", size: "icon", className: "shrink-0" })}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
          </svg>
        </DialogPrimitive.Close>
      </header>

      {/* Product and estimate */}
      <section
        aria-label="Your estimate"
        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-lg border border-brand-100 bg-brand-50/60 px-5 py-4"
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-900">
            {product.name}
            {optionLabel && <span className="font-normal text-gray-600"> · {optionLabel}</span>}
          </p>
          {estimate.breakdown && (
            <p className="mt-1 text-sm tabular-nums text-gray-600">{estimate.breakdown}</p>
          )}
        </div>
        <p className="text-lg font-semibold tabular-nums text-brand-700">
          {estimate.total != null ? formatMoney(estimate.total, product.currency) : "Price on request"}
        </p>
      </section>

      <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name?.message} htmlFor="quote-name">
          <input
            id="quote-name"
            autoComplete="name"
            placeholder="e.g. Wanjiku Kamau"
            className={cn("field", errors.name && "field-error")}
            aria-invalid={errors.name ? true : undefined}
            {...register("name", {
              required: "Enter your name",
              minLength: { value: 2, message: "Enter your name" },
              maxLength: { value: 120, message: "Keep it under 120 characters" },
            })}
          />
        </Field>

        <Field label="Phone Number" required error={errors.phone?.message} htmlFor="quote-phone">
          <input
            id="quote-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0712 345 678"
            className={cn("field", errors.phone && "field-error")}
            aria-invalid={errors.phone ? true : undefined}
            {...register("phone", {
              required: "Enter your phone number",
              validate: (value) =>
                /^\+?[\d\s()-]{9,20}$/.test(value.trim()) || "Enter a valid phone number",
            })}
          />
        </Field>

        <Field label="Email Address" required error={errors.email?.message} htmlFor="quote-email">
          <input
            id="quote-email"
            type="email"
            autoComplete="email"
            placeholder="name@company.co.ke"
            className={cn("field", errors.email && "field-error")}
            aria-invalid={errors.email ? true : undefined}
            {...register("email", {
              required: "Enter your email address",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
            })}
          />
        </Field>

        <Field label="Site Location" error={errors.location?.message} htmlFor="quote-location">
          <input
            id="quote-location"
            autoComplete="address-level2"
            placeholder={copy.location}
            className={cn("field", errors.location && "field-error")}
            {...register("location", {
              maxLength: { value: 200, message: "Keep it under 200 characters" },
            })}
          />
        </Field>

        <Field
          label="Project Notes"
          error={errors.notes?.message}
          htmlFor="quote-notes"
          className="sm:col-span-2"
        >
          <textarea
            id="quote-notes"
            rows={4}
            placeholder={copy.notes}
            className={cn("field min-h-[112px] resize-y", errors.notes && "field-error")}
            {...register("notes", {
              maxLength: { value: 3000, message: "Keep it under 3,000 characters" },
            })}
          />
        </Field>

        {/* Honeypot */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" {...register("website")} />
          </label>
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-sm text-brand-800">
          {errorMessage} You can also reach us on WhatsApp at +254 791 333 689.
        </p>
      )}

      <footer className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:justify-end">
        <DialogPrimitive.Close className={buttonVariants({ variant: "secondary" })}>
          Cancel
        </DialogPrimitive.Close>
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonVariants({ className: isSubmitting ? "cursor-wait" : "" })}
        >
          {isSubmitting ? (
            <svg viewBox="0 0 24 24" fill="none" className="animate-spin" aria-hidden>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
              <path fill="currentColor" d="M4 12a8 8 0 018-8v8z" className="opacity-75" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinejoin="round" d="M4 4l16 8-16 8 3-8-3-8zM7 12h13" />
            </svg>
          )}
          {isSubmitting ? "Sending…" : "Send Quote Request"}
        </button>
      </footer>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  htmlFor,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  htmlFor: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="field-label">
        {label}
        {required && <span aria-hidden className="text-brand-700"> *</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-sm text-brand-600">{error}</p>}
    </div>
  );
}
