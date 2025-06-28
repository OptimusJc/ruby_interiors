import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ModalContentProps {
  show: boolean;
  onClose: () => void;
  itemCode: string;
}

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  subject: string;
  message: string;
}

const ModalContent: React.FC<ModalContentProps> = ({
  show,
  onClose,
  itemCode,
}) => {
  const [isBrowser, setIsBrowser] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Add your WhatsApp phone number here (include country code without + sign)
  const WHATSAPP_NUMBER: string = "+254791333689"; // Replace with your actual WhatsApp number

  // Validation schema
  const validationSchema = Yup.object({
    firstName: Yup.string()
      .max(10, "Must be 10 characters or less!")
      .required("Required"),
    email: Yup.string().email("Invalid email address").required("Required"),
    contact: Yup.string().max(13, "Max characters is 13").required("Required"),
    message: Yup.string().required("Message cannot be empty"),
  });

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      firstName: "",
      lastName: "lastname",
      email: "",
      contact: "",
      subject: "",
      message: "",
    },
  });

  useEffect(() => {
    setIsBrowser(true);
  }, []);

  const handleCloseClick = (e?: React.MouseEvent<HTMLButtonElement>): void => {
    onClose();
  };

  const notify = (): void => {
    toast.success("Successfully Sent!", {
      position: toast.POSITION.TOP_CENTER,
    });
  };

  const isMobileDevice = (): boolean => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
  };

  const sendToWhatsApp = (values: FormValues): void => {
    // Format the message for WhatsApp
    const message: string = `*Order Request*
    
*Product Code:* ${itemCode}

*Customer Details:*
Name: ${values.firstName}
Email: ${values.email}
Phone: ${values.contact}

*Message:*
${values.message}`;

    // Encode the message for URL
    const encodedMessage: string = encodeURIComponent(message);

    // Create WhatsApp URLs for different platforms
    const whatsappWebUrl: string = `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;
    const whatsappMobileUrl: string = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Try mobile app first, fallback to web if on desktop or if mobile app fails
    if (isMobileDevice()) {
      // On mobile, try to open the app first
      const mobileWindow = window.open(whatsappMobileUrl, "_blank");

      // Fallback to web WhatsApp if mobile app doesn't open
      setTimeout(() => {
        if (mobileWindow && mobileWindow.closed) {
          window.open(whatsappWebUrl, "_blank");
        }
      }, 1000);
    } else {
      // On desktop, open WhatsApp Web directly
      window.open(whatsappWebUrl, "_blank");
    }
  };

  const onSubmit = async (values: FormValues): Promise<void> => {
    try {
      console.log(values);
      setIsSubmitting(true);

      // Send to WhatsApp instead of email
      sendToWhatsApp(values);

      notify();
      reset({
        firstName: "",
        lastName: "",
        email: "",
        contact: "",
        message: "",
        subject: "",
      });
      setIsSubmitting(false);
    } catch (error) {
      console.log(error);
      setIsSubmitting(false);
    }
  };

  const modalContent = show ? (
    <div>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none ">
        <div className="relative my-6 mx-auto bg-red-800 text-white-100 w-80 max-w-2xl md:w-full md:max-w-xl lg:max-w-2xl rounded-md border-2 border-black-100">
          {/*content*/}
          <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none ">
            {/*header*/}
            <div className="flex items-start justify-between p-3 border-b border-solid border-slate-200 rounded-t">
              <h4 className="text-base font-semibold">Place Order:</h4>
              <button
                className="ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                onClick={handleCloseClick}
              >
                <span className="bg-transparent text-black opacity-5 h-6 w-6 text-2xl block outline-none focus:outline-none">
                  ×
                </span>
              </button>
            </div>
            {/*body*/}
            <div className="relative p-4 flex-auto text-sm">
              <form
                className="py-2 md:flex md:flex-col md:justify-center px-2 shadow-md shadow-maroon-200"
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className="flex flex-col md:flex-row md:justify-evenly lg:justify-around">
                  <div className="md:w-6/12 md:mr-4">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-sm text-white-200 font-medium"
                      >
                        Name
                      </label>
                      <div className="my-2 md:my-2">
                        <input
                          type="text"
                          id="firstName"
                          placeholder="First Name"
                          autoComplete="name"
                          className="shadow-sm focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-3 bg-maroon-200 md:p-3 text-black-100"
                          {...register("firstName")}
                        />

                        {errors.firstName && (
                          <span className="text-white-100">
                            {errors.firstName.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="hidden">
                      <label
                        htmlFor="lastName"
                        className="block text-sm text-white-200 font-medium"
                      >
                        Name
                      </label>
                      <div className="my-2 md:my-2">
                        <input
                          type="text"
                          id="lastName"
                          placeholder="Last Name"
                          autoComplete="name"
                          className="shadow-sm focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-3 bg-maroon-200 md:p-3 text-black-100"
                          {...register("lastName")}
                        />

                        {errors.lastName && (
                          <span className="text-white-100">
                            {errors.lastName.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm text-white-200 font-medium text-gray-700"
                      >
                        Email
                      </label>
                      <div className="my-2 md:my-2">
                        <input
                          id="email"
                          type="email"
                          placeholder="Email Address"
                          autoComplete="email"
                          className="shadow-sm focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-3 bg-maroon-200 md:p-3 text-black-100"
                          {...register("email")}
                        />

                        {errors.email && (
                          <span className="text-white-100">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact"
                        className="block text-sm text-white-200 font-medium text-gray-700"
                      >
                        Phone
                      </label>
                      <div className="my-2 md:my-2">
                        <input
                          type="tel"
                          id="contact"
                          placeholder="Phone Number"
                          className="shadow-sm focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-3 bg-maroon-200 md:p-3 text-black-100"
                          {...register("contact")}
                        />

                        {errors.contact && (
                          <span className="text-white-100">
                            {errors.contact.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-2 md:w-6/12">
                    <label
                      htmlFor="message"
                      className="block text-sm text-white-200 font-medium text-gray-700"
                    >
                      Message
                    </label>
                    <div className="my-2 ">
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Enter message"
                        className="shadow-sm text-black-100 focus:ring-red-800 focus:border-red-800 block w-full text-sm border-red-800 rounded-md p-4 md:mb-8 bg-maroon-200 md:h-72"
                        {...register("message")}
                      />

                      {errors.message && (
                        <span className="text-white-100">
                          {errors.message.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="md:text-center">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 border-2 border-white-200 border-transparent text-sm  font-medium rounded-md shadow-sm text-white-100 bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-800 w-full md:w-72"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Opening WhatsApp..." : "Send to WhatsApp"}
                  </button>
                  <ToastContainer />
                </div>
              </form>
            </div>

            {/*footer*/}
            <div className="flex items-center justify-center md:justify-end p-1 border-t border-solid border-slate-200 rounded-b">
              <button
                className={` background-transparent font-semibold uppercase px-6 py-3 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150`}
                type="button"
                onClick={handleCloseClick}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
    </div>
  ) : null;

  if (isBrowser) {
    return createPortal(modalContent, document.getElementById("modal-root"));
  } else {
    return null;
  }
};

export async function getServerSideProps() {
  const res = await fetch("http://localhost:3000/api/productCode");
  const data = await res.json();

  return {
    props: {
      data,
    },
  };
}

export default ModalContent;
