import { useRouter } from "next/router";
import Footer from "./footer/Footer";
import Header from "./header/Header";
import Meta from "./Meta";
import { Poppins } from "next/font/google";
import { useEffect } from "react";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const Layout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      if (typeof window.gtag === "function") {
        window.gtag("config", "AW-10846874269", {
          page_path: url,
        });
      }
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <div>
      <style jsx-global>
        {`          html {
            font-family: ${poppins.style.fontFamily};
          }`}
      </style>
      <Meta />
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
