import "@/styles/globals.css";
import Head from "next/head";

import type { AppProps } from "next/app";
import ErrorBoundary from "@/components/errorBoundary/ErrorBoundary";
import Layout from "@/components/layout/Layout";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <Head>
        <style>
          @import
          url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap');
        </style>
      </Head>

      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ErrorBoundary>
  );
}
