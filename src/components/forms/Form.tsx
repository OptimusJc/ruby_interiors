import { forwardRef, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";

import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { FormData } from "@/utils/PropTypes";
import Requests from "@/utils/Requests";
import type { InquiryItem } from "@/types/strapi";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/classname";
import { CheckCircle2, Send } from "lucide-react";

const CONSULTATION_POINTS = [
  "Premium window blinds & films",
  "Custom wall murals & wallpapers",
  "Luxury carpets & flooring solutions",
  "Tailored interior styling advice",
];

const schema = yup.object().shape({
  firstName: yup
    .string()
    .required("First name is required")
    .min(2, "First name must be at least 2 characters"),
  lastName: yup
    .string()
    .required("Last name is required")
    .min(2, "Last name must be at least 2 characters"),
  contact: yup
    .string()
    .required("Contact number is required")
    .matches(/^\d{10}$/, "Contact number must be exactly 10 digits"),
  email: yup
    .string()
    .required("Email is required")
    .email("Invalid email format"),
  message: yup
    .string()
    .required("Message is required")
    .min(10, "Message must be at least 10 characters"),
});

type FormProps = {
  title: string;
  /**
   * When provided, the form submits a quote request to the inquiries API with
   * these line items (may be empty). Without it, it sends the contact email.
   */
  quoteItems?: InquiryItem[];
};

const Form = ({ title, quoteItems }: FormProps) => {
  const isQuote = quoteItems !== undefined;
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<FormData>({ resolver: yupResolver(schema), mode: "onChange" });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      if (!executeRecaptcha) {
        alert("Recaptcha not yet available!!");
        return;
      }

      // Get token
      const token = await executeRecaptcha("contact_form");

      const response = isQuote
        ? await fetch(Requests.createInquiry, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              token,
              data: {
                type: "quote",
                customerName: `${data.firstName} ${data.lastName}`.trim(),
                phone: data.contact,
                email: data.email,
                preferredContact: data.preferredContact || "whatsapp",
                message: data.message,
                items: quoteItems,
                // Honeypot: only bots fill this in.
                ...(data.website ? { website: data.website } : {}),
              },
            }),
          })
        : await fetch("/api/contact", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ ...data, token }),
          });

      const results = await response.json();

      if (!response.ok) {
        throw new Error(results.error || "Failed to send email!");
      }

      setSubmitted(true);
      reset();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
        {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        },
      );
    }
  };

  return (
    <section className="card flex flex-col gap-6 p-5 sm:p-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
          Request a consultation
        </h2>
        <p className="text-pretty text-sm text-gray-600">
          Let&apos;s transform your space into something exceptional. Our interior design team
          will help you select the perfect:
        </p>
      </div>

      <ul className="grid gap-3 rounded-md border border-gray-200 bg-gray-50 p-4 sm:grid-cols-2">
        {CONSULTATION_POINTS.map((point) => (
          <li key={point} className="flex items-center gap-2 text-sm text-gray-900">
            <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-brand-700" aria-hidden />
            {point}
          </li>
        ))}
      </ul>

      {submitted && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-md border border-brand-700 bg-brand-50 p-4"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold text-gray-900">Message received</p>
            <p className="text-sm text-gray-600">
              Thank you for reaching out. Our team will get back to you shortly.
            </p>
          </div>
        </div>
      )}

          <form
            method="POST"
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            {/* Name fields */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="field-label"
                >
                  First Name *
                </label>
                <Input
                  id="firstName"
                  placeholder="e.g. Wanjiku"
                  error={errors.firstName?.message}
                  {...register("firstName", {
                    required: "First name is required",
                  })}
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="field-label"
                >
                  Last Name *
                </label>
                <Input
                  id="lastName"
                  placeholder="e.g. Kamau"
                  error={errors.lastName?.message}
                  {...register("lastName", {
                    required: "Last name is required",
                  })}
                />
              </div>
            </div>

            {/* Email + Phone */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="field-label"
                >
                  Email *
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.co.ke"
                  error={errors.email?.message}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email",
                    },
                  })}
                />
              </div>

              <div>
                <label
                  htmlFor="contact"
                  className="field-label"
                >
                  Phone Number *
                </label>
                <Input
                  id="contact"
                  type="tel"
                  placeholder="0712345678"
                  error={errors.contact?.message}
                  {...register("contact", {
                    required: "Phone number is required",
                  })}
                />
              </div>
            </div>

            {isQuote && (
              <>
                <div>
                  <label
                    htmlFor="preferredContact"
                    className="field-label"
                  >
                    How should we reach you?
                  </label>
                  <select
                    id="preferredContact"
                    defaultValue="whatsapp"
                    {...register("preferredContact")}
                    className="field"
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="phone">Phone call</option>
                    <option value="email">Email</option>
                  </select>
                </div>
                {/* Honeypot field: hidden from people, tempting to bots */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="website">Leave this field empty</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>
              </>
            )}

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="field-label"
              >
                Tell us about your space and requirements *
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Share your room type, approximate window or wall dimensions, and whether you'd like a site visit with samples."
                {...register("message", {
                  required: "Project details are required",
                })}
                className={`field min-h-[120px] resize-y ${errors.message ? "field-error" : ""}`}
              />
              {errors.message && (
                <p className="mt-1.5 text-sm text-brand-600">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="flex flex-col-reverse items-stretch gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-500">
                Tell us about your project and we&apos;ll provide a tailored quote.
              </p>
              <button
                type="submit"
                disabled={!isValid || isSubmitting}
                aria-disabled={!isValid || isSubmitting}
                aria-label={
                  isSubmitting
                    ? "Submitting form"
                    : !isValid
                      ? "Please complete required fields"
                      : "Submit form"
                }
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full sm:w-auto",
                  isSubmitting && "cursor-wait",
                )}
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="h-5 w-5 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8h8a8 8 0 01-16 0z"
                      ></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send aria-hidden />
                    {title || "Submit"}
                  </>
                )}
              </button>
            </div>
          </form>
          <ToastContainer
            position="bottom-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
    </section>
  );
};

export default Form;

/* Reusable Input Component */


interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          {...props}
          aria-invalid={error ? true : undefined}
          className={`field ${error ? "field-error" : ""}`}
        />
        {error && <p className="mt-1 text-sm text-brand-600">{error}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";
