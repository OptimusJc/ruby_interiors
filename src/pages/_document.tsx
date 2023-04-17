import { Html, Head, Main, NextScript } from "next/document";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import RootLayout from "@/components/layouts/Layout";

export const metadata = {
	applicationName: "Ruby Interiors Ltd",
	title: "Ruby Interiors",
	keywords: [], // seo keywords
	description:
		"Ruby Interiors offers high-quality, beautiful, and affordable decor options for your home.",
};

export default function Document() {
	return (
		<Html lang="en">
			<Head>
				<meta
					httpEquiv="Content-Security-Policy"
					content="upgrade-insecure-requests"
				></meta>
			</Head>
			<body>
				<RootLayout>
					<Header />

					<Main />
					<NextScript />
					<Footer />
				</RootLayout>
			</body>
		</Html>
	);
}
