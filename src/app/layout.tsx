import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import { Poppins } from "next/font/google";

export const metadata = {
	applicationName: "Ruby Interiors Ltd",
	title: "Ruby Interiors",
	keywords: [], // seo keywords
	description:
		"Ruby Interiors offers high-quality, beautiful, and affordable decor options for your home.",
	// http-equiv: {
	// 	"Content-Security-Policy",
	// 	content: "upgrade-insecure-requests"
	// }
};

const poppins = Poppins({
	weight: ["400", "700"],
	subsets: ["latin"],
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className={poppins.className}>
			<head>
				<meta
					httpEquiv="Content-Security-Policy"
					content="upgrade-insecure-requests"
				></meta>
			</head>
			<body className="bg-white-100">
				<Header />
				{children}
				<Footer />
			</body>
		</html>
	);
}
