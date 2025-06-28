import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";

import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { FormData } from "@/utils/PropTypes";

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

const Form = ({ title }: { title: string }) => {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: yupResolver(schema) });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      if (!executeRecaptcha) {
        alert("Recaptcha not yet available!!");
        return;
      }

      // Get token
      const token = await executeRecaptcha("contact_form");

      const response = await fetch("/api/contact", {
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
        }
      );
    }
  };

  return (
    <form
      className="mt-9 md:flex md:flex-col md:justify-center px-2 shadow-md shadow-white-200 py-4"
      method="POST"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col md:flex-row md:justify-evenly lg:justify-around">
        <div className="md:w-6/12 md:mr-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium">
              First Name
            </label>
            <div className="my-3 md:my-2">
              <input
                type="text"
                id="firstName"
                placeholder="First Name"
                autoComplete="name"
                className="shadow-sm focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-4 bg-maroon-200 md:p-3"
                {...register("firstName")}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="block text-sm font-medium text-gray-700"
            >
              Last Name
            </label>
            <div className="my-3 md:my-2">
              <input
                type="text"
                id="lastName"
                placeholder="Last Name"
                autoComplete="name"
                className="shadow-sm focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-4 bg-maroon-200 md:p-3"
                {...register("lastName")}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <div className="my-3 md:my-2">
              <input
                id="email"
                type="email"
                placeholder="Email Address"
                autoComplete="email"
                className="shadow-sm focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-4 bg-maroon-200 md:p-3"
                {...register("email")}
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="contact"
              className="block text-sm font-medium text-gray-700"
            >
              Phone
            </label>
            <div className="my-3 md:my-2">
              <input
                type="tel"
                id="contact"
                placeholder="Phone Number"
                className="shadow-sm focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-4 bg-maroon-200 md:p-3"
                {...register("contact")}
              />
            </div>
          </div>
        </div>

        <div className="sm:col-span-2 md:w-6/12">
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-700"
          >
            Message
          </label>
          <div className="my-3 ">
            <textarea
              id="message"
              rows={4}
              placeholder="Enter message"
              className="shadow-sm focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-4 mb-8 bg-maroon-200 md:h-72"
              {...register("message")}
            />
          </div>
        </div>
      </div>

      <div className="md:text-center">
        <button
          type="submit"
          className={`inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm  font-medium rounded-md shadow-sm text-white-100 bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-800 w-full md:w-72 ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : "hover:bg-red-900"
          }`}
          aria-disabled={isSubmitting}
          aria-label={isSubmitting ? "Submitting form" : "Submit form"}
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin h-5 w-5 mr-2 text-white"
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
    </form>
  );
};

export default Form;
