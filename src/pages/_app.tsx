import "@/styles/globals.css";

import type { AppProps } from "next/app";
import { Poppins } from "next/font/google";
import ErrorBoundary from "@/components/errorBoundary/ErrorBoundary";
import Layout from "@/components/layout/Layout";
import { swap } from "formik";

const poppins = Poppins({
	weight: ["400", "700"],
	subsets: ["latin"],
	display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
	return (
		<ErrorBoundary>
			<>
				<style jsx global>
					{`
						html {
							font-family: ${poppins.style.fontFamily};
						}
					`}
				</style>
				<div>
					<Layout>
						<Component {...pageProps} />
					</Layout>
				</div>
			</>
		</ErrorBoundary>
	);
}
