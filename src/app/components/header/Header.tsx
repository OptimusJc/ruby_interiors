import TopHeader from "./TopHeader";
import Navigation from "./Navigation";

const Header = () => {
    return (
        <div className="py-3">
            <header className="border-2">
                <TopHeader />
                <Navigation />
            </header>
        </div>
    )
}

export default Header;