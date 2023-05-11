import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { sendContactForm } from "../../../lib/api";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
("react-dom");

const ModalContent = ({ show, onClose, itemCode }) => {
  const [isBrowser, setIsBrowser] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsBrowser(true);
  }, []);

  const handleCloseClick = (e) => {
    // e.preventDefault();
    onClose();
  };

  const notify = () =>
    toast.success("Successfully Sent!", {
      position: toast.POSITION.TOP_CENTER,
    });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      firstName: "",
      lastName: "lastname",
      email: "",
      contact: "",
      subject: "",
      message: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string()
        .max(10, "Must be 10 characters or less!")
        .required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      contact: Yup.string()
        .max(13, "Max characters is 13")
        .required("Required"),
      message: Yup.string().required("Message cannot be empty"),
    }),
    onSubmit: async (values, { resetForm }) => {
      values.message = `${itemCode}: \n ${values.message}`;
      console.log(values.message);

      try {
        console.log(values);
        setIsSubmitting(true);
        await sendContactForm(values);
        notify();
        resetForm({
          values: {
            firstName: "",
            lastName: "",
            email: "",
            contact: "",
            message: "",
            subject: "",
          },
        });
        setIsSubmitting(false);
      } catch (error) {
        console.log(error);
      }
    },
  });

  const modalContent = show ? (
    <div>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none ">
        <div className="relative my-6 mx-auto bg-maroon-500 text-white-100 w-80 max-w-2xl md:w-full md:max-w-xl lg:max-w-2xl rounded-md border-2 border-black-100">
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
                action="https://formsubmit.co/otienoj.cruz@gmail.com"
                method="POST"
                onSubmit={formik.handleSubmit}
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
                          name="firstName"
                          id="firstName"
                          placeholder="First Name"
                          autoComplete="name"
                          className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-3 bg-maroon-200 md:p-3 text-black-100"
                          onChange={formik.handleChange}
                          value={formik.values.firstName}
                          onBlur={formik.handleBlur}
                        />

                        {formik.touched.firstName && formik.errors.firstName ? (
                          <span className="text-white-100">
                            {formik.errors.firstName}
                          </span>
                        ) : null}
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
                          name="lastName"
                          id="lastName"
                          placeholder="Last Name"
                          autoComplete="name"
                          className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-3 bg-maroon-200 md:p-3 text-black-100"
                          onChange={formik.handleChange}
                          value={formik.values.lastName}
                          onBlur={formik.handleBlur}
                        />

                        {formik.touched.lastName && formik.errors.lastName ? (
                          <span className="text-white-100">
                            {formik.errors.lastName}
                          </span>
                        ) : null}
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
                          name="email"
                          type="email"
                          placeholder="Email Address"
                          autoComplete="email"
                          className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-3 bg-maroon-200 md:p-3 text-black-100"
                          onChange={formik.handleChange}
                          value={formik.values.email}
                          onBlur={formik.handleBlur}
                        />

                        {formik.touched.email && formik.errors.email ? (
                          <span className="text-white-100">
                            {formik.errors.email}
                          </span>
                        ) : null}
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
                          name="contact"
                          id="contact"
                          placeholder="Phone Number"
                          className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-3 bg-maroon-200 md:p-3 text-black-100"
                          onChange={formik.handleChange}
                          value={formik.values.contact}
                          onBlur={formik.handleBlur}
                        />

                        {formik.touched.contact && formik.errors.contact ? (
                          <span className="text-white-100">
                            {formik.errors.contact}
                          </span>
                        ) : null}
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
                        name="message"
                        rows={4}
                        placeholder="Enter message"
                        className="shadow-sm text-black-100 focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 md:mb-8 bg-maroon-200 md:h-72"
                        onChange={formik.handleChange}
                        value={`${formik.values.message}`}
                        onBlur={formik.handleBlur}
                      />

                      {formik.touched.message && formik.errors.message ? (
                        <span className="text-white-100">
                          {formik.errors.message}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
                <div className="md:text-center">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm  font-medium rounded-md shadow-sm text-white-100 bg-maroon-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-maroon-500 w-full md:w-72"
                  >
                    {isSubmitting ? "submitting..." : "Place Order"}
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
