import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/ruby_logo.webp";
import Button from "../button/Button";
import Socials from "../Socials";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);

  const productCategories = {
    wallCoverings: [
      { path: "/wallpapers", label: "Wallpapers" },
      { path: "/wall-murals", label: "Wall Murals" },
      { path: "/fluted-panels", label: "Fluted-Panels" },
      { path: "/contact-paper", label: "Contact Paper" },
      { path: "/flatboards", label: "Flatboards" },
    ],
    windowTreatment: [
      { path: "/window-blinds", label: "Window Blinds" },
      { path: "/window-films", label: "Window Films" },
    ],
    flooring: [{ path: "/carpets", label: "Carpets" }],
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
            <Link
              href="/"
              className="text-gray-700 hover:text-red-700 font-medium transition-colors"
            >
              Home
            </Link>

            {/* Products Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setProductsDropdownOpen(true)}
              onMouseLeave={() => setProductsDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 text-gray-700 hover:text-red-700 font-medium transition-colors">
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

              {/* Dropdown Menu */}
              {productsDropdownOpen && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-[650px] bg-gradient-to-br from-gray-50 to-orange-50 rounded-xl shadow-2xl border border-gray-200 p-8 z-50 before:content-[''] before:absolute before:-top-4 before:left-0 before:right-0 before:h-4">
                  <div className="grid grid-cols-2 gap-10">
                    {/* Wall Coverings */}
                    <div>
                      <h3 className="text-red-700 font-bold text-base mb-5 pb-2 border-b-2 border-red-100">
                        Wall Coverings
                      </h3>
                      <div className="space-y-1">
                        {productCategories.wallCoverings.map(
                          ({ path, label }) => (
                            <Link
                              key={path}
                              href={path}
                              className="flex items-center justify-between p-3 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200 group/item"
                            >
                              <span className="text-gray-700 group-hover/item:text-red-700 text-sm font-medium">
                                {label}
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5 text-gray-400 group-hover/item:text-red-700 group-hover/item:translate-x-1 transition-all"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                />
                              </svg>
                            </Link>
                          ),
                        )}
                      </div>
                    </div>

                    {/* Window Treatment */}
                    <div>
                      <h3 className="text-red-700 font-bold text-base mb-5 pb-2 border-b-2 border-red-100">
                        Window Treatment
                      </h3>
                      <div className="space-y-1">
                        {productCategories.windowTreatment.map(
                          ({ path, label }) => (
                            <Link
                              key={path}
                              href={path}
                              className="flex items-center justify-between p-3 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200 group/item"
                            >
                              <span className="text-gray-700 group-hover/item:text-red-700 text-sm font-medium">
                                {label}
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5 text-gray-400 group-hover/item:text-red-700 group-hover/item:translate-x-1 transition-all"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                />
                              </svg>
                            </Link>
                          ),
                        )}
                      </div>
                    </div>

                    {/* Floor Coverings */}
                    <div>
                      <h3 className="text-red-700 font-bold text-base mb-5 pb-2 border-b-2 border-red-100">
                        Flooring
                      </h3>
                      <div className="space-y-1">
                        {productCategories.flooring.map(({ path, label }) => (
                          <Link
                            key={path}
                            href={path}
                            className="flex items-center justify-between p-3 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200 group/item"
                          >
                            <span className="text-gray-700 group-hover/item:text-red-700 text-sm font-medium">
                              {label}
                            </span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                              stroke="currentColor"
                              className="w-5 h-5 text-gray-400 group-hover/item:text-red-700 group-hover/item:translate-x-1 transition-all"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M8.25 4.5l7.5 7.5-7.5 7.5"
                              />
                            </svg>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <Link
              href="/catalogue"
              className="text-gray-700 hover:text-red-700 font-medium transition-colors"
            >
              Ruby Catalogue
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-red-700 font-medium transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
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
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>

              {/* Mobile Products Section */}
              <li>
                <button
                  className="w-full text-left px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-md transition-colors flex justify-between items-center"
                  onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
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
                  <div className="mt-2 ml-4 space-y-1">
                    <p className="text-xs font-semibold text-red-700 px-4 py-2">
                      Wall Coverings
                    </p>
                    {productCategories.wallCoverings.map(({ path, label }) => (
                      <Link
                        key={path}
                        href={path}
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-md"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {label}
                      </Link>
                    ))}

                    <p className="text-xs font-semibold text-red-700 px-4 py-2 mt-3">
                      Window Treatment
                    </p>
                    {productCategories.windowTreatment.map(
                      ({ path, label }) => (
                        <Link
                          key={path}
                          href={path}
                          className="block px-4 py-2 text-sm text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-md"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {label}
                        </Link>
                      ),
                    )}
                    <p className="text-xs font-semibold text-red-700 px-4 py-2 mt-3">
                      Flooring
                    </p>
                    {productCategories.flooring.map(({ path, label }) => (
                      <Link
                        key={path}
                        href={path}
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-md"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
              <li>
                <Link
                  href="/catalogue"
                  className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Catalogue
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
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
