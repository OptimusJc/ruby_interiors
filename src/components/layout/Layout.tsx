import Footer from "../footer/Footer";
import Header from "../header/Header";
import Meta from "../meta/Meta";
import { Poppins } from "next/font/google";

const poppins = Poppins({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-poppins',
    weight: ['400', '500', '600', '700', '800', '900']
});

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className={poppins.className}>
            <Meta />
            <Header />
            {children}
            <Footer />
        </div>
    );
};

export default Layout;
