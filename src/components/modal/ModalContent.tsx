import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { X, Mail, Send } from "lucide-react";

// Validation schema
const schema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address"),
  contact: yup
    .string()
    .required("Contact is required")
    .matches(/^\+?[1-9]\d{8,14}$/, "Please enter a valid contact number"),
  message: yup
    .string()
    .required("Message is required")
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message must be less than 500 characters"),
});

type FormData = yup.InferType<typeof schema>;

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: FormData) => void | Promise<void>;
  itemCode?: string;
  productTitle?: string;
  quantity?: number;
  totalPrice?: number;
}

const ModalContent: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  itemCode,
  productTitle,
  quantity,
  totalPrice,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
    watch,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      contact: "",
      message: "",
    },
  });

  const messageValue = watch("message");
  const messageLength = messageValue?.length || 0;

  // Set default message with order details when modal opens
  useEffect(() => {
    if (isOpen && itemCode && productTitle) {
      const orderMessage = `Hi, I would like to place an order for:

Product: ${productTitle}
Item Code: ${itemCode}
Quantity: ${quantity || 1} meter(s)
Total Price: KSh ${totalPrice?.toLocaleString() || 0}

Please confirm availability and delivery details.`;

      setValue("message", orderMessage);
    }
  }, [isOpen, itemCode, productTitle, quantity, totalPrice, setValue]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  // Handle form submission
  const handleFormSubmit = async (data: FormData) => {
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Default behavior - create WhatsApp link or email
        const whatsappMessage = encodeURIComponent(
          `Name: ${data.name}\nEmail: ${data.email}\nContact: ${data.contact}\n\nMessage:\n${data.message}`,
        );
        const whatsappUrl = `https://wa.me/254712345678?text=${whatsappMessage}`; // Replace with actual WhatsApp number
        window.open(whatsappUrl, "_blank");

        alert("Redirecting to WhatsApp to send your order!");
      }
      onClose();
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  // Handle clear all
  const handleClearAll = () => {
    reset();
  };

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-red-200 rounded-2xl shadow-xl w-full max-w-lg transform transition-all">
          {/* Header */}
          <div className="flex items-center justify-between p-6 pb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-full">
                <Mail className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Place Your Order
                </h2>
                <p className="text-sm text-gray-500">Send us your details</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Order Summary */}
          {itemCode && (
            <div className="mx-6 mb-4 p-4 bg-red-50 rounded-lg border border-red-200">
              <h3 className="font-semibold text-gray-900 mb-2">
                Order Summary
              </h3>
              <div className="text-sm text-gray-700 space-y-1">
                <p>
                  <span className="font-medium">Product:</span> {productTitle}
                </p>
                <p>
                  <span className="font-medium">Item Code:</span> {itemCode}
                </p>
                <p>
                  <span className="font-medium">Quantity:</span> {quantity}{" "}
                  meter(s)
                </p>
                <p>
                  <span className="font-medium">Total:</span> KSh{" "}
                  {totalPrice?.toLocaleString()}
                </p>
              </div>
            </div>
          )}

          {/* Form */}
          <div className="px-6 pb-6">
            <div className="space-y-4">
              {/* Name and Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Your name *
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors ${
                      errors.name
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 bg-white hover:border-gray-400"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Your Email *
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    id="email"
                    placeholder="john@example.com"
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors ${
                      errors.email
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 bg-white hover:border-gray-400"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Contact Field */}
              <div>
                <label
                  htmlFor="contact"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Contact Number *
                </label>
                <input
                  {...register("contact")}
                  type="tel"
                  id="contact"
                  placeholder="+254 712 345 678"
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors ${
                    errors.contact
                      ? "border-red-400 bg-red-50"
                      : "border-gray-300 bg-white hover:border-gray-400"
                  }`}
                />
                {errors.contact && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.contact.message}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Message *
                </label>
                <div className="relative">
                  <textarea
                    {...register("message")}
                    id="message"
                    rows={6}
                    placeholder="Add any special instructions or questions..."
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors resize-none ${
                      errors.message
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 bg-white hover:border-gray-400"
                    }`}
                  />
                  <div className="absolute bottom-2 right-2 text-xs text-gray-400">
                    {messageLength}/500
                  </div>
                </div>
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={handleClearAll}
                className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                <span>🗑️</span>
                <span>Clear all</span>
              </button>

              <button
                onClick={handleSubmit(handleFormSubmit)}
                disabled={isSubmitting || !isValid}
                className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-all ${
                  isSubmitting || !isValid
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-teal-500 text-white hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Order</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalContent;
