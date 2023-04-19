import Footer from "../footer/Footer";
import Header from "../header/Header";

const Layout = ({ children }: { children: any }) => {
	return (
		<div>
			<Header />
			{children}
			<Footer />
		</div>
	);
};

export default Layout;
