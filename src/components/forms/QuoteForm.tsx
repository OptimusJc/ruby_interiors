import { useEffect, useState, type ReactNode } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { CheckCircle2, Loader2, Ruler, Send } from "lucide-react";
import Requests from "@/utils/Requests";
import useCategories from "@/hooks/useCategories";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/classname";
import type { InquiryItem } from "@/types/strapi";

type MeasurementMode = "site-visit" | "own-measurements";

type QuoteFormData = {
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  location?: string;
  preferredContact: "phone" | "whatsapp" | "email";
  measurement: MeasurementMode;
  message: string;
  website?: string; // honeypot, left empty by real visitors
};

// Same rules as the contact form, plus the quote-only fields.
const schema: yup.ObjectSchema<QuoteFormData> = yup.object({
  firstName: yup
    .string()
    .required("First name is required")
    .min(2, "First name must be at least 2 characters"),
  lastName: yup
    .string()
    .required("Last name is required")
    .min(2, "Last name must be at least 2 characters"),
  email: yup.string().required("Email is required").email("Invalid email format"),
  contact: yup
    .string()
    .required("Contact number is required")
    .matches(/^\d{10}$/, "Contact number must be exactly 10 digits"),
  location: yup.string().max(200, "Keep the location under 200 characters"),
  preferredContact: yup
    .mixed<QuoteFormData["preferredContact"]>()
    .oneOf(["phone", "whatsapp", "email"])
    .required(),
  measurement: yup
    .mixed<MeasurementMode>()
    .oneOf(["site-visit", "own-measurements"])
    .required(),
  message: yup
    .string()
    .required("Message is required")
    .min(10, "Message must be at least 10 characters"),
  website: yup.string(),
});

const MEASUREMENT_OPTIONS: { value: MeasurementMode; title: string; text: string }[] = [
  { value: "site-visit", title: "Book a site visit", text: "We measure and bring samples" },
  { value: "own-measurements", title: "I have measurements", text: "Share dimensions below" },
];

const MEASUREMENT_LABEL: Record<MeasurementMode, string> = {
  "site-visit": "Book a site visit",
  "own-measurements": "Customer has measurements",
};

type QuoteFormProps = {
  /** Products carried over from a product page (may be empty). */
  quoteItems: InquiryItem[];
  /** Product type names to preselect, e.g. the product's own type. */
  defaultInterests?: string[];
  /** Shown at the top of the card, e.g. the product being quoted. */
  children?: ReactNode;
};

/**
 * The /quotes form. Sends a quote inquiry to Strapi like the shared Form does
 * (same reCAPTCHA action, honeypot and field ids), with the product types of
 * interest, measurement preference and site location added.
 */
export default function QuoteForm({ quoteItems, defaultInterests = [], children }: QuoteFormProps) {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const { categories } = useCategories();
  const [interests, setInterests] = useState<string[]>(defaultInterests);
  const [submitted, setSubmitted] = useState(false);

  // The product loads after the first render; preselect its type when it does.
  const defaultKey = defaultInterests.join("|");
  useEffect(() => {
    if (defaultKey) {
      setInterests((current) => Array.from(new Set([...current, ...defaultKey.split("|")])));
    }
  }, [defaultKey]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<QuoteFormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: { preferredContact: "whatsapp", measurement: "site-visit" },
  });
  const measurement = watch("measurement");

  const toggleInterest = (name: string) =>
    setInterests((current) =>
      current.includes(name) ? current.filter((n) => n !== name) : [...current, name],
    );

  const onSubmit: SubmitHandler<QuoteFormData> = async (data) => {
    try {
      if (!executeRecaptcha) {
        alert("Recaptcha not yet available!!");
        return;
      }
      const token = await executeRecaptcha("contact_form");

      // Strapi has no fields for these, so they lead the message.
      const summary = [
        interests.length > 0 && `Products of interest: ${interests.join(", ")}`,
        `Measurements: ${MEASUREMENT_LABEL[data.measurement]}`,
      ].filter(Boolean);

      const response = await fetch(Requests.createInquiry, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          data: {
            type: "quote",
            customerName: `${data.firstName} ${data.lastName}`.trim(),
            phone: data.contact,
            email: data.email,
            preferredContact: data.preferredContact,
            ...(data.location?.trim() ? { location: data.location.trim() } : {}),
            message: `${summary.join("\n")}\n\n${data.message}`,
            items: quoteItems,
            ...(data.website ? { website: data.website } : {}),
          },
        }),
      });

      const results = await response.json();
      if (!response.ok) {
        throw new Error(results.error || "Failed to send your request!");
      }

      setSubmitted(true);
      reset();
      setInterests(defaultInterests);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong", {
        position: "bottom-center",
        autoClose: 5000,
      });
    }
  };

  return (
    <div className="card flex flex-col gap-6 p-5 sm:p-8">
      {submitted && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-md border border-brand-700 bg-brand-50 p-4"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold text-gray-900">Quote request submitted</p>
            <p className="text-sm text-gray-600">
              We have your project details. Our team will contact you shortly to confirm
              measurements or book a site visit.
            </p>
          </div>
        </div>
      )}

      {children}

      <form method="POST" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
        {categories.length > 0 && (
          <fieldset className="flex flex-col gap-2.5">
            <legend className="field-label">Products of interest</legend>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const selected = interests.includes(category.name);
                return (
                  <button
                    key={category.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleInterest(category.name)}
                    className={cn("chip", selected && "chip-active")}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        <fieldset className="flex flex-col gap-2.5">
          <legend className="field-label">Measurement preference</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {MEASUREMENT_OPTIONS.map((option) => {
              const checked = measurement === option.value;
              return (
                <label
                  key={option.value}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-md border p-3.5 transition-colors",
                    checked
                      ? "border-brand-700 bg-brand-50"
                      : "border-gray-200 bg-white hover:border-gray-300",
                  )}
                >
                  <input
                    type="radio"
                    value={option.value}
                    {...register("measurement")}
                    className="mt-0.5 h-4 w-4 border-gray-300 text-brand-700 focus:ring-brand-700"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-gray-900">{option.title}</span>
                    <span className="text-sm text-gray-600">{option.text}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="firstName" label="First name *" error={errors.firstName?.message}>
            <input
              id="firstName"
              autoComplete="given-name"
              placeholder="e.g. Brian"
              {...register("firstName")}
              {...fieldProps(errors.firstName?.message)}
            />
          </Field>
          <Field id="lastName" label="Last name *" error={errors.lastName?.message}>
            <input
              id="lastName"
              autoComplete="family-name"
              placeholder="e.g. Ochieng"
              {...register("lastName")}
              {...fieldProps(errors.lastName?.message)}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="email" label="Email *" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.co.ke"
              {...register("email")}
              {...fieldProps(errors.email?.message)}
            />
          </Field>
          <Field id="contact" label="Phone number *" error={errors.contact?.message}>
            <input
              id="contact"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="0712345678"
              {...register("contact")}
              {...fieldProps(errors.contact?.message, "tabular-nums")}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="location" label="Site location (area / building)" error={errors.location?.message}>
            <input
              id="location"
              placeholder="e.g. Westlands, Kilimani or Karen"
              {...register("location")}
              {...fieldProps(errors.location?.message)}
            />
          </Field>
          <Field id="preferredContact" label="How should we reach you?">
            <select id="preferredContact" {...register("preferredContact")} className="field">
              <option value="whatsapp">WhatsApp</option>
              <option value="phone">Phone call</option>
              <option value="email">Email</option>
            </select>
          </Field>
        </div>

        <Field id="message" label="Tell us about your space and requirements *" error={errors.message?.message}>
          <textarea
            id="message"
            rows={5}
            placeholder={
              measurement === "own-measurements"
                ? "Window/wall counts and their dimensions, preferred style and installation timeline."
                : "Window/wall counts, approximate sizes, preferred style and installation timeline."
            }
            {...register("message")}
            {...fieldProps(errors.message?.message, "min-h-[120px] resize-y")}
          />
        </Field>

        {/* Honeypot field: hidden from people, tempting to bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="flex flex-col-reverse items-stretch gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-gray-500">
            <Ruler className="h-4 w-4 shrink-0" aria-hidden />
            Site visits and samples available across Nairobi.
          </p>
          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            aria-disabled={!isValid || isSubmitting}
            className={cn(buttonVariants({ size: "lg" }), isSubmitting && "cursor-wait")}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" aria-hidden />
                Submitting…
              </>
            ) : (
              <>
                <Send aria-hidden />
                Request Quote
              </>
            )}
          </button>
        </div>
      </form>

      <ToastContainer position="bottom-center" theme="light" />
    </div>
  );
}

function fieldProps(error: string | undefined, extra = "") {
  return {
    "aria-invalid": error ? true : undefined,
    className: cn("field", error && "field-error", extra),
  } as const;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-sm text-brand-600">{error}</p>}
    </div>
  );
}
