import "@/styles/globals.css";

import type { AppProps } from "next/app";
import ErrorBoundary from "@/components/errorBoundary/ErrorBoundary";
import Layout from "@/components/Layout";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import Script from "next/script";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <Layout>
        <FirebaseClientProvider>
          {/* Google tag (gtag.js)  */}
          <Script
            strategy="afterInteractive"
            src="https://www.googletagmanager.com/gtag/js?id=AW-10846874269"
          ></Script>
          <Script strategy="afterInteractive" id="google-ads-global">
            {" "}
            {`
                    window.dataLayer = window.dataLayer || []; 
                    function gtag(){dataLayer.push(arguments);} 
                    gtag('js', new Date()); 
                    gtag('config', 'AW-10846874269'); 
                  `}
          </Script>

          <Component {...pageProps} />
        </FirebaseClientProvider>
      </Layout>
    </ErrorBoundary>
  );
}
