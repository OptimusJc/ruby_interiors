import { Html, Head, Main, NextScript } from "next/document";
// import favicon from "../../public/favicon.ico";

export default function Document() {
	return (
		<Html lang="en">
			<Head>
				<meta
					httpEquiv="Content-Security-Policy"
					content="upgrade-insecure-requests"
				></meta>
				<link rel="icon" href="../../public/favicon.ico" />
			</Head>
			<body>
				<Main />
				<NextScript />
				<div id="modal-root"></div>
			</body>
		</Html>
	);
}
