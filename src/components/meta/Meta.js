import Head from "next/head";

const Meta = ({ keywords, description, title }) => {
	return (
		<Head>
			<meta
				httpEquiv="Content-Security-Policy"
				content="upgrade-insecure-requests"
			/>
			<meta viewport="" content="width=device-width, initial-scale=1" />
			<meta name="keywords" content={keywords} />
			<meta name="description" content={description} />
			<meta
				name="google-site-verification"
				content="paGZTv1-0qOlg-HhEBxDDpxkTGeHBpfJj9AMLX2MnJw"
			/>
			<meta charSet="utf-8" />
			<title>{title}</title>
		</Head>
	);
};

Meta.defaultProps = {
	title:
		"Transform your space with high-quality window blinds window films, wall murals, wallpapers and Carpets | Ruby Interiors",
	keywords:
		"wallpapers, Wall murals, Contact Papers, Window Blinds, Window Films, Carpets",
	description:
		"Transform your space with high-quality window blinds, window films, wall murals, wallpapers and Carpets | Ruby Interiors",
};

export default Meta;
