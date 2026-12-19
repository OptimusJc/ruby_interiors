import { useRouter } from "next/router";
import Footer from "./footer/Footer";
import Header from "./header/Header";
import Meta from "./Meta";
import { useEffect } from "react";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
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
    <div className={`${poppins.variable} ${poppins.className} font-sans`}>
      <Meta />
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
