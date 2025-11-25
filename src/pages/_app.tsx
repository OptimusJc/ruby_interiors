import "@/styles/globals.css";

import type { AppProps } from "next/app";
import ErrorBoundary from "@/components/errorBoundary/ErrorBoundary";
import Layout from "@/components/Layout";
import { FirebaseClientProvider } from "@/firebase/client-provider";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <Layout>
        <FirebaseClientProvider>
          <Component {...pageProps} />
        </FirebaseClientProvider>
      </Layout>
    </ErrorBoundary>
  );
}
