import Head from "next/head";

interface MetaProps {
  title?: string;
  keywords?: string;
  description?: string;
}

const Meta: React.FC<MetaProps> = ({
  title = "Transform your space with high-quality window blinds window films, wall murals, wallpapers and Carpets | Ruby Interiors",
  keywords = "wallpapers, Wall murals, Contact Papers, Window Blinds, Window Films, Carpets",
  description = "Transform your space with high-quality window blinds, window films, wall murals, wallpapers and Carpets | Ruby Interiors",
}) => {
  return (
    <Head>
      <meta
        httpEquiv="Content-Security-Policy"
        content="upgrade-insecure-requests"
      />
      <meta name="viewport=" content="width=device-width, initial-scale=1" />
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
