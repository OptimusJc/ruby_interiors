import Footer from "../footer/Footer";
import Header from "../header/Header";
import Meta from "../meta/Meta";

const Layout = ({ children }: { children: any }) => {
	return (
		<div>
			<Meta />
			<Header />
			{children}
			<Footer />
		</div>
	);
};

export default Layout;
