import Head from "next/head";
import Script from "next/script";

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
    <>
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
        {/* Google tag (gtag.js)  */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-10846874269"
        ></Script>
        <Script>
          {" "}
          {`
                    window.dataLayer = window.dataLayer || []; 
                    function gtag(){dataLayer.push(arguments);} 
                    gtag('js', new Date()); gtag('config', 'AW-10846874269'); 
                  `}
        </Script>
      </Head>
      {/* Google Tag Manager Script */}
      <Script id="gtm-script" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-KSJCC7C8');
        `}
      </Script>
    </>
  );
};

export default Meta;
