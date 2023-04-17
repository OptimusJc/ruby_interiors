// import "@/styles/globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
	weight: ["400", "700"],
	subsets: ["latin"],
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <div className={poppins.className}>{children}</div>;
}
