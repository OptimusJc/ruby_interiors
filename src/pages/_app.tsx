// import ErrorBoundary from "@/components/errorBoundary/ErrorBoundary";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Poppins } from "next/font/google";
import { FloatingWhatsApp } from "react-floating-whatsapp";

const poppins = Poppins({
	weight: ["400", "700"],
	subsets: ["latin"],
});

export default function App({ Component, pageProps }: AppProps) {
	return (
		// <ErrorBoundary>
		<>
			<style jsx global>
				{`
					html {
						font-family: ${poppins.style.fontFamily};
					}
				`}
			</style>
			<div>
				<Component {...pageProps} />;
				<div>
					<FloatingWhatsApp
						phoneNumber="+254 722 855 529"
						accountName="Ruby Interiors"
					/>
				</div>
			</div>
		</>
		// </ErrorBoundary>
	);
}
