import { GetStaticProps } from "next";
import { ContactType } from "@/utils/PropTypes";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import Form from "../../components/forms/Form";

const SITEKEY = "6LcVGGsrAAAAAAowmNw3jtymjxP6_oKtlhIrAME_";

const Contact: React.FC = ({ contactInfo }: any) => {
  const lat = -1.27707;
  const long = 36.82164;
  const showInMapClicked = () => {
    window.open("https://maps.google.com?q=" + lat + "," + long);
  };

  return (
    <div className="bg-gray-50/50 py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto lg:max-w-7xl">
          {/* Header */}
          <div className="text-center mb-12 md:mb-10">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-4xl">
              Contact Us
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Our friendly team would love to hear from you.
            </p>
          </div>

          {/* Contact Info Cards */}
          <div
            className="
              flex flex-col items-center gap-6 
              mb-10
              sm:flex-row sm:justify-center sm:gap-10 lg:gap-16
            "
          >
            {/* Location */}
            <a
              href="#map" // Replace with real Google Maps link if available
              target="_blank"
              rel="noopener noreferrer"
              onClick={showInMapClicked}
              aria-label="View our location on map"
              className="
            group flex flex-col items-center text-center 
            transition-all duration-300 
            hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2
            p-6 rounded-2xl hover:bg-red-50/80 shadow-sm hover:shadow
          "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-8 h-8 sm:w-8 sm:h-8 text-red-600 mb-4 transition-transform duration-300 group-hover:scale-110"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              <span className="text-base font-medium text-gray-800 group-hover:text-red-700">
                {contactInfo.location}
              </span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${contactInfo.email}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Send email to ${contactInfo.email}`}
              className="
                group flex flex-col items-center text-center 
                transition-all duration-300 
                hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2
                p-6 rounded-2xl hover:bg-red-50/80 shadow-sm hover:shadow
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-8 h-8 sm:w-8 sm:h-8 text-red-600 mb-4 transition-transform duration-300 group-hover:scale-110"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              <span className="text-base font-medium text-gray-800 group-hover:text-red-700 break-all sm:break-normal max-w-[220px] sm:max-w-none">
                {contactInfo.email}
              </span>
            </a>

            {/* Phone */}
            <div
              className="
                flex flex-col items-center text-center 
                p-6 rounded-2xl shadow-sm
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-8 h-8 sm:w-8 sm:h-8 text-red-600 mb-4"
              >
                <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              <div className="flex flex-col gap-2 text-base font-medium text-gray-800">
                <a
                  href={`tel:${contactInfo.contact1.replace(/\s+/g, "")}`}
                  className="hover:text-red-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                >
                  {contactInfo.contact1}
                </a>
                <a
                  href={`tel:${contactInfo.contact2.replace(/\s+/g, "")}`}
                  className="hover:text-red-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                >
                  {contactInfo.contact2}
                </a>
              </div>
            </div>
          </div>

          {/* Hours of Operation */}
          <div className="text-center mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
              Hours of Operation
            </h2>
            <div
              className="
                flex gap-6 
                sm:flex-row justify-center sm:gap-6 lg:gap-12 
                text-gray-700
              "
            >
              <div className="flex flex-col items-center sm:border-r sm:border-gray-300 sm:pr-8 lg:pr-12">
                <span className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-1">
                  Weekdays
                </span>
                <span className="text-base font-medium">
                  {contactInfo.operatingHours.weekdays}
                </span>
              </div>
              <div className="flex flex-col items-center sm:border-r sm:border-gray-300 sm:pr-8 lg:pr-12">
                <span className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-1">
                  Saturday
                </span>
                <span className="text-base font-medium">
                  {contactInfo.operatingHours.saturdays}
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-1">
                  Sunday
                </span>
                <span className="text-base font-medium">
                  {contactInfo.operatingHours.sundays}
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-7xl mx-auto">
            <GoogleReCaptchaProvider reCaptchaKey={SITEKEY}>
              <Form title="Send Message" />
            </GoogleReCaptchaProvider>
          </div>
        </div>
      </div>
    </div>
  );
};

export const getStaticProps: GetStaticProps<{
  contactInfo: ContactType;
}> = async () => {
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not set");
  }

  try {
    const res = await fetch(`${apiUrl}/api/contact?populate=*`);
    if (!res.ok) {
      throw new Error(`Strapi responded with HTTP ${res.status}`);
    }

    const data = await res.json();
    // Strapi 5 returns flat entries; Strapi 4 nested them under `attributes`.
    const contactInfo = data?.data?.attributes ?? data?.data;
    if (!contactInfo) {
      throw new Error("Contact info is missing from the response");
    }

    return {
      props: { contactInfo },
      revalidate: 600,
    };
  } catch (error) {
    console.error("[contact] failed to load contact info", error);
    return { notFound: true, revalidate: 60 };
  }
};

export default Contact;
