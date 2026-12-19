import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";

import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { FormData } from "@/utils/PropTypes";
import Requests from "@/utils/Requests";
import type { InquiryItem } from "@/types/strapi";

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

      toast.success("Form submitted successfully!", {
        position: "bottom-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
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
    <section className="pt-16 bg-gray-50/70 lg:px-8">
      <div className="max-w-full mx-auto">
        {/* Card with subtle glassmorphism + soft shadow */}
        <div className="grid gap-6 p-4 overflow-hidden border shadow-xl  bg-white/70 backdrop-blur-lg rounded-3xl shadow-teal-900/10 border-white/30 lg:grid-cols-2 sm:p-10">
          {/* LEFT SIDE - Information */}
          <div className="flex flex-col justify-center space-y-7 lg:space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-4xl">
              Request a Consultation
            </h2>

            <p className="text-base leading-relaxed text-gray-700">
              Let’s transform your space into something exceptional. Our
              interior design team will help you select the perfect:
            </p>

            <ul className="space-y-4 text-gray-700 text-[14px]">
              <li className="flex items-start">
                <span className="mt-1 mr-3 font-bold text-teal-600">✔</span>
                Premium window blinds & films
              </li>
              <li className="flex items-start">
                <span className="mt-1 mr-3 font-bold text-teal-600">✔</span>
                Custom wall murals & wallpapers
              </li>
              <li className="flex items-start">
                <span className="mt-1 mr-3 font-bold text-teal-600">✔</span>
                Luxury carpets & flooring solutions
              </li>
              <li className="flex items-start">
                <span className="mt-1 mr-3 font-bold text-teal-600">✔</span>
                Tailored interior styling advice
              </li>
            </ul>

            <p className="leading-relaxed text-gray-700">
              Tell us about your project and we’ll provide a tailored quote
              based on your space, style, and budget.
            </p>
          </div>

          {/* RIGHT SIDE - Form */}
          <form
            method="POST"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* Name fields */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  First Name *
                </label>
                <Input
                  id="firstName"
                  placeholder="Your first name"
                  error={errors.firstName?.message}
                  className={`
                w-full rounded-xl border-gray-300 
                bg-white/70 backdrop-blur-sm
                focus:border-teal-500 focus:ring-teal-500/30
                shadow-sm transition-all
              `}
                  {...register("firstName", {
                    required: "First name is required",
                  })}
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Last Name *
                </label>
                <Input
                  id="lastName"
                  placeholder="Your last name"
                  error={errors.lastName?.message}
                  className={`
                w-full rounded-xl border-gray-300 
                bg-white/70 backdrop-blur-sm
                focus:border-teal-500 focus:ring-teal-500/30
                shadow-sm transition-all
              `}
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
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Email *
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  error={errors.email?.message}
                  className={`
                w-full rounded-xl border-gray-300 
                bg-white/70 backdrop-blur-sm
                focus:border-teal-500 focus:ring-teal-500/30
                shadow-sm transition-all
              `}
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
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Phone Number *
                </label>
                <Input
                  id="contact"
                  type="tel"
                  placeholder="+254 xxx xxx-xxxx"
                  error={errors.contact?.message}
                  className={`
                w-full rounded-xl border-gray-300 
                bg-white/70 backdrop-blur-sm
                focus:border-teal-500 focus:ring-teal-500/30
                shadow-sm transition-all
              `}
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
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    How should we reach you?
                  </label>
                  <select
                    id="preferredContact"
                    defaultValue="whatsapp"
                    {...register("preferredContact")}
                    className="w-full rounded-full border-gray-300 bg-white/70 px-5 py-3 text-[14px] shadow-sm focus:border-teal-500 focus:ring-teal-500/30"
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
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Tell us about your space and requirements *
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Describe your project, dimensions, preferred style, budget range, etc."
                {...register("message", {
                  required: "Project details are required",
                })}
                className={`
              w-full rounded-xl px-5 py-4 
              border border-gray-300 
              bg-white/70 backdrop-blur-sm
              focus:border-teal-500 focus:ring-teal-500/30 
              shadow-sm transition-all resize-y min-h-[120px]
              ${errors.message ? "border-red-400 focus:border-red-400 ring-red-400/30" : ""}
            `}
              />
              {errors.message && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="pt-3">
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
                className={`
                  w-full sm:w-auto px-10 py-4 flex items-center justify-center
                  rounded-full font-medium text-base 
                  transition-all duration-300 ease-in-out
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500
                  ${
                    !isValid || isSubmitting
                      ? "bg-gray-400 text-white cursor-not-allowed"
                      : isSubmitting
                        ? "bg-teal-700 text-white opacity-70 cursor-wait"
                        : "bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white shadow-md hover:shadow-lg"
                  }
                `}
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="w-5 h-5 mr-2 text-white animate-spin"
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
                  title || "Submit"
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
        </div>
      </div>
    </section>
  );
};

export default Form;

/* Reusable Input Component */

import { forwardRef } from "react";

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
          className={`w-full text-[14px] rounded-full px-5 py-3 bg-white/60 focus:outline-none focus:ring-2 ${
            error ? "ring-red-500 border border-red-500" : "focus:ring-teal-600"
          }`}
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";
