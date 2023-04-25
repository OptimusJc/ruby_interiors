import { Html, Head, Main, NextScript } from "next/document";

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
				<Main />
				<NextScript />
				<div id="modal-root"></div>
			</body>
		</Html>
	);
}
