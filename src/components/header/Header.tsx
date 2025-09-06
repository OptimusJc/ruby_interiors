import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
// style imports
import styles from "./header.module.css";
import logo from "../../../public/ruby_logo.webp";
import Button from "../button/Button";
import Socials from "../Socials";

const Header = () => {
  const [active, setActive] = useState(false);

  const links = [
    { path: "home", label: "home" },
    { path: "wallpapers", label: "wallpapers" },
    { path: "window-blinds", label: "window blinds" },
    { path: "fluted-panels", label: "fluted-panels" },
    { path: "window-films", label: "window films" },
    { path: "wall-murals", label: "wall murals" },
    { path: "contact-paper", label: "contact paper" },
    { path: "carpets", label: "carpets" },
    { path: "contact", label: "contact us" },
    { path: "quotes", label: "request quotes", highlight: true },
  ];

  return (
    <div className="py-3">
      <div className="container border border-red-100">
        <div className="flex flex-row justify-between md:items-center">
          {/* top header contacts */}
          <div className="hidden lg:block lg:w-auto">
            <p className="text-xs capitalize lg:text-sm">
              <span>call us: </span>
              <Link href="tel:+254791333689">+254791333689</Link> |{" "}
              <Link href="tel:+254791333689">+254797982789</Link>
              <br />
              <span>email us: </span>
              <Link
                href="mailto:info@rubyinteriors.co.ke"
                className="lowercase"
              >
                info@rubyinteriors.co.ke
              </Link>
            </p>
          </div>
          {/* logo */}
          <div>
            <Link href="/">
              <Image
                src={logo}
                className="w-28 lg:w-40"
                width="112"
                height="150"
                alt="Logo Image"
                placeholder="blur"
              />
            </Link>
          </div>

          <div className="flex flex-row justify-between items-center">
            <Button
              url="quotes"
              title="request quote"
              className="border-maroon-500 border-2 text-xs text-maroon-500 md:mr-5 lg:hidden"
              onClick={() => console.log("clicked")}
            />

            <div>
              <input
                type="checkbox"
                className="hidden"
                id="checkInput"
                placeholder="checkbox"
                onClick={() => setActive(!active)}
              />
              <label htmlFor="checkInput">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-8 h-8 ml-3 lg:hidden"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 9h16.5m-16.5 6.75h16.5"
                  />
                </svg>
              </label>
            </div>

            <div className="hidden w-40 justify-around lg:flex lg:w-44">
              <Socials
                classname="flex gap-x-2"
                size="w-6 h-6 hover:scale-110 transition-transform"
              />
            </div>
          </div>
        </div>

        {/* TODO: work on the menu state  */}
        <nav
          className={`${active ? "" : "hidden"}
					lg:block h-fit flex flex-col gap-y-2 justify-between md:h-auto md:flex-row md:justify-start`}
        >
          <ul className="py-4 px-2 w-full md:px-0 lg:flex md:justify-between md:py-1 lg:py-3">
            {links.map(({ path, label, highlight }) => (
              <li key={path}>
                <Link
                  href={path === "home" ? "/" : `/${path}`}
                  className={`inline-block text-base capitalize px-2 py-3 md:p-2 md:my-1 md:text-sm md:cursor-pointer hover:bg-red-700 hover:text-white-100 md:focus:bg-red-700 md:focus:text-white-100 ${
                    highlight
                      ? "w-fit border-b-2 border-b-red-800 text-red-800 font-bold"
                      : ""
                  }`}
                  onClick={() => setActive(!active)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col justify-center items-center pb-7 md:hidden">
            <p className="text-sm capitalize">
              <span>call us: </span>
              <Link href="tel:+254791333689">+254791333689</Link> |{" "}
              <Link href="tel:+254791333689">+2547797982789</Link>
              <br />
              <span>email us: </span>
              <Link
                href="mailto:info@rubyinteriors.co.ke"
                className="lowercase"
              >
                info@rubyinteriors.co.ke
              </Link>
            </p>
            <div className="flex flex-row pt-4 w-48 justify-around">
              <Socials classname="flex gap-2" size="w-7 h-7" />
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Header;
