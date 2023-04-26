import Head from "next/head";

const Meta = ({ keywords, description, title }) => {
	return (
		<Head>
			<meta viewport="" content="width=device-width, initial-scale=1" />
			<meta name="keywords" content={keywords} />
			<meta name="description" content={description} />
			<meta charSet="utf-8" />
			<link rel="icon" href="../../../public/favicon.ico" />
			<title>{title}</title>
		</Head>
	);
};

Meta.defaultProps = {
	title:
		"Transform your space with high-quality window blinds window films, wall murals, and wallpapers | Ruby Interiors",
	keywords:
		"window-blinds, window-films, wallpapers, wall-murals, contact-paper",
	description:
		"Transform your space with high-quality window blinds window films, wall murals, and wallpapers | Ruby Interiors",
};

export default Meta;
