import Head from "next/head";

type MetaProps = {
  keywords?: string;
  description?: string;
  title?: string;
};

const Meta = ({
  keywords = "Interior decor Kenya, window blinds, window films, wall murals, wallpapers, carpets, contact paper, Ruby Interiors",
  description = "Elevate your home or office with Ruby Interiors – your trusted experts in premium window blinds, window films, wallpapers, wall murals, carpets, and contact paper. Stylish, durable, and custom solutions across Kenya.",
  title = "Ruby Interiors | Premium Window Blinds, Window Films, Wallpapers, Wall Murals & Carpets in Kenya",
}: MetaProps) => {
  return (
    <Head>
      <meta
        httpEquiv="Content-Security-Policy"
        content="upgrade-insecure-requests"
      />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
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

export default Meta;
