import "@/styles/globals.css";

import type { AppProps } from "next/app";
import ErrorBoundary from "@/components/errorBoundary/ErrorBoundary";
import Layout from "@/components/Layout";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import Script from "next/script";
import { SWRConfig } from "swr";
import { onErrorRetry } from "@/utils/strapi";

/**
 * Global SWR defaults – applied to every useSWR call in the app.
 *
 * dedupingInterval: 300_000  (5 min) – if the same key was fetched less than
 *   5 minutes ago the cached result is returned immediately, so navigating
 *   back to a page does NOT fire a new network request.
 *
 * revalidateOnFocus: false   – switching browser tabs won't re-fetch data.
 * revalidateOnReconnect: false – reconnecting to the network won't re-fetch.
 * refreshInterval: 0         – no background polling.
 * onErrorRetry               – failed requests are retried at most twice (with
 *   backoff) and never for 4xx; the SWR default retries forever, which kept
 *   hammering the backend whenever it was down.
 */
const SWR_GLOBAL_CONFIG = {
  dedupingInterval: 300_000,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  refreshInterval: 0,
  onErrorRetry,
};

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SWRConfig value={SWR_GLOBAL_CONFIG}>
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
    </SWRConfig>
  );
}

