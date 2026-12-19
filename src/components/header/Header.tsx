import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/ruby_logo.webp";
import Button from "../button/Button";
import Socials from "../Socials";
import HeaderSearch from "./HeaderSearch";
import { DesktopProductsMenu, MobileProductsMenu } from "./ProductsMenu";

const navLink =
  "text-gray-700 hover:text-red-700 font-medium transition-colors";
const mobileLink =
  "block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-md transition-colors";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Desktop (hover) and mobile (tap) menus have their own state so they can't
  // open each other.
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const closeAll = () => {
    setProductsDropdownOpen(false);
    setMobileProductsOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-300">
      {/* Top Contact Bar - Hidden on mobile */}
      <div className="hidden lg:block bg-red-700 border-b">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-xs text-gray-50">
            <p>
              <span>Call us: </span>
              <Link href="tel:+254791333689" className="hover:text-gray-200">
                +254791333689
              </Link>
              {" | "}
              <Link href="tel:+254797982789" className="hover:text-gray-200">
                +254797982789
              </Link>
            </p>
            <p>
              <span>Email us: </span>
              <Link
                href="mailto:info@rubyinteriors.co.ke"
                className="hover:text-gray-200"
              >
                info@rubyinteriors.co.ke
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/">
            <Image
              src={logo}
              className="w-28 lg:w-40"
              width={112}
              height={150}
              alt="Ruby Interiors Logo"
              placeholder="blur"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className={navLink}>
              Home
            </Link>

            {/* Products Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setProductsDropdownOpen(true)}
              onMouseLeave={() => setProductsDropdownOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={productsDropdownOpen}
                onClick={() => setProductsDropdownOpen((open) => !open)}
                className="flex items-center gap-1 text-gray-700 hover:text-red-700 font-medium transition-colors"
              >
                Products
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className={`w-4 h-4 transition-transform ${
                    productsDropdownOpen ? "rotate-180" : ""
                  }`}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>

              {productsDropdownOpen && (
                <DesktopProductsMenu
                  onNavigate={() => setProductsDropdownOpen(false)}
                />
              )}
            </div>

            <Link href="/catalogue" className={navLink}>
              Ruby Catalogue
            </Link>
            <Link href="/portfolio" className={navLink}>
              Portfolio
            </Link>
            <Link href="/blogs" className={navLink}>
              Blog
            </Link>
            <Link href="/contact" className={navLink}>
              Contact
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <HeaderSearch className="hidden xl:block w-48" />

            {/* Request Quote Button */}
            <Button
              url="/quotes"
              title="Request Quote"
              className="hidden lg:block border-2 lg:rounded-lg border-red-700 text-red-700 hover:bg-red-700 hover:text-gray-50 transition-colors"
            />

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 9h16.5m-16.5 6.75h16.5"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t pt-4">
            <HeaderSearch className="mb-3 px-4" onSubmit={closeAll} />
            <ul className="space-y-2">
              <li>
                <Link href="/" className={mobileLink} onClick={closeAll}>
                  Home
                </Link>
              </li>

              {/* Mobile Products Section */}
              <li>
                <button
                  type="button"
                  aria-expanded={mobileProductsOpen}
                  className="w-full text-left px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-md transition-colors flex justify-between items-center"
                  onClick={() => setMobileProductsOpen((open) => !open)}
                >
                  Products
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className={`w-4 h-4 transition-transform ${
                      mobileProductsOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </button>

                {mobileProductsOpen && <MobileProductsMenu onNavigate={closeAll} />}
              </li>
              <li>
                <Link href="/catalogue" className={mobileLink} onClick={closeAll}>
                  Catalogue
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className={mobileLink} onClick={closeAll}>
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blogs" className={mobileLink} onClick={closeAll}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className={mobileLink} onClick={closeAll}>
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/quotes" className={mobileLink} onClick={closeAll}>
                  Request Quote
                </Link>
              </li>
            </ul>

            {/* Mobile Contact Info */}
            <div className="mt-6 pt-6 border-t text-center">
              <p className="text-sm text-gray-600 mb-2">
                <span>Call us: </span>
                <Link href="tel:+254791333689" className="text-red-700">
                  +254791333689
                </Link>
              </p>
              <p className="text-sm text-gray-600 mb-4">
                <Link
                  href="mailto:info@rubyinteriors.co.ke"
                  className="text-red-700"
                >
                  info@rubyinteriors.co.ke
                </Link>
              </p>
              <Socials classname="flex gap-4 justify-center" size="w-7 h-7" />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
