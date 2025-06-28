import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import Form from "../../components/forms/Form";

const SITEKEY = "6LcVGGsrAAAAAAowmNw3jtymjxP6_oKtlhIrAME_";

const Quotes = () => {
  return (
    <div className="container">
      <div className="mx-auto lg:px-4">
        <div className="max-w-2xl mx-auto py-12 lg:max-w-5xl">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Request Quote
            </h1>
          </div>

          {/* forms  */}
          <GoogleReCaptchaProvider reCaptchaKey={SITEKEY}>
            <Form title="Request Quote" />
          </GoogleReCaptchaProvider>
        </div>
      </div>
    </div>
  );
};

export default Quotes;
