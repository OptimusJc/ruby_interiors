import Head from "next/head";

const Meta = ({ keywords, description, title }) => {
	return (
		<Head>
			<meta viewport="" content="width=device-width, initial-scale=1" />
			<meta name="keywords" content={keywords} />
			<meta name="description" content={description} />
			<meta charSet="utf-8" />
			<title>{title}</title>
		</Head>
	);
};

Meta.defaultProps = {
	title:
		"Transform your space with high-quality window blinds window films, wall murals, and wallpapers | Ruby Interiors",
	keywords:
		"wallpapers, Frosted window films,Window Tint, Decorative window films, Window films Nairobi, Oneway glass films for windows, House window tint, Window film price in Kenya, 3m tint Kenya, Privacy window film Kenya, Glass tint, Translucent window films,Window Blinds in Kenya, Blinders, Office blinds, Office vertical blinds, Prices for window blinds, Zebra blinds, Roller blinds, Sunscreen window blinds, Curtain blinds, Vertical Blind for Windows,	Wallpapers for walls, 3d Wallpapers, Cheap wallpapers, Wallpapers for homes, Kamukunji wallpapers, Eastliegh wallpapers, Wallpaper Designs, Modern wallpapers, Wall murals, Customized wallpapers, Grass carpet in Kenya, Grass carpet prices, Artificial grass, Balcony carpets, Wall to wall carpets, Carpet tiles, Office carpets, Tiles and carpets nairobi, House carpets, Carpets in Eastliegh",
	description:
		"Transform your space with high-quality window blinds window films, wall murals, and wallpapers | Ruby Interiors",
};

export default Meta;
