import Image from "next/image";
import Link from "next/link";
import { FloatingWhatsApp } from "react-floating-whatsapp";

import facebook from "../../../public/facebook.svg";
import instagram from "../../../public/instagram.svg";
import linkedin from "../../../public/linkedin.svg";
import logo from "../../../public/ruby_logo.webp";
import whatsapp from "../../../public/whatsapp.svg";
import youtube from "../../../public/youtube.svg";

const Footer = () => {
  const LAT = -1.27707;
  const LONG = 36.82164;
  const currentDate = new Date();

  const showInMapClicked = () => {
    window.open("https://maps.google.com?q=" + LAT + "," + LONG);
  };

  return (
    <div>
      <div className="container">
        <div>
          <FloatingWhatsApp
            phoneNumber="+254791333689"
            accountName="Ruby Interiors"
          />
        </div>
        <div className="md:flex md:justify-between">
          <div className="basis-1/4 mb-4">
            <Image
              src={logo}
              width={112}
              height={150}
              alt="footer logo"
              className="w-40 h-auto"
            />
            <p className="text-sm py-4">
              Ruby Interiors Ltd, was incorporated in the year 2015 and we have
              been in operations since then. We team up with interior designers
              and architects in Kenya to make sure that these are deployed in a
              functional and aesthetically appealing manner
            </p>
          </div>

          <div className="basis-1/4 pb-4">
            <h6 className="font-bold uppercase">location</h6>
            <p className="text-base p-2 my-3 text-white-100 bg-maroon-500 text-center md:text-start md:font-medium">
              Click on view larger map to visit us
            </p>

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8271784604617!2d36.81925791528452!3d-1.2771384359777802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f172bbafc8b55%3A0xe5d9d1e3521c17a4!2sParamount%20Plaza!5e0!3m2!1sen!2ske!4v1681106101053!5m2!1sen!2ske"
              width="600"
              height="450"
              className="border-0 w-80 md:h-56 lg:w-96 lg:h-80"
              loading="lazy"
              title="google maps"
              // referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="basis-1/4 pb-4">
            <h6 className="font-bold uppercase mb-3">site links</h6>
            <ul className="text-sm mb-4">
              <li className="py-2 lg:py-1">
                <Link href="/">Home</Link>
              </li>
              <li className="py-2 lg:py-1">
                <Link href="/wallpapers">Wallpapers</Link>
              </li>
              <li className="py-2 lg:py-1">
                <Link href="/wall-murals">Wall Murals</Link>
              </li>
              <li className="py-2 lg:py-1">
                <Link href="/contact-paper">Contact Papers</Link>
              </li>
              <li className="py-2 lg:py-1">
                <Link href="/window-blinds">Window Blinds</Link>
              </li>
              <li className="py-2 lg:py-1">
                <Link href="/window-films">Window Films</Link>
              </li>
              <li className="py-2 lg:py-1">
                <Link href="/contact">Contact Us</Link>
              </li>
              <li className="py-2">
                <Link href="/blogs">Our Blog</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* footer section 2  */}
      <footer className="bg-maroon-500 h-full w-full text-white-100 text-sm lg:text-sm">
        <div className="container py-10">
          <div className="flex flex-col justify-center items-center md:mb-4">
            <h6 className="font-bold uppercase text-base">Contact Us</h6>
            <p className="text-center py-3 md:break-words md:w-64">
              Visit our shop to touch and feel our products. We also do site
              visits with samples.
            </p>
          </div>

          <div className="md:flex md:justify-between lg:justify-around">
            <a
              href="#"
              target="_blank"
              className="inline-flex justify-between items-center"
              onClick={showInMapClicked}
            >
              <div className="location bg-white-100 p-3 md:p-2 lg:p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="#872f30"
                  className="w-7 h-7 md:w-8 md:h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
              </div>
              <p className="text-sm capitalize pl-4 md:pl-3 md:w-32 break-words lg:w-auto">
                Paramount Plaza
              </p>
            </a>

            <a
              href="mailto:info@rubyinteriors.co.ke"
              className="inline-flex justify-between items-center md:justify-around"
            >
              <div className="location bg-white-100 p-3 md:p-2 lg:p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="#872f30"
                  className="w-7 h-7 md:w-8 md:h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
              </div>
              <p className="text-sm lowercase pl-4 md:pl-3 md:w-32 break-words lg:w-auto">
                info@rubyinteriors.co.ke
              </p>
            </a>

            <div className="inline-flex justify-between items-center">
              <div className="location bg-white-100 p-3 md:p-2 lg:p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="#872f30"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="#872f30"
                  className="w-7 h-7 md:w-8 md:h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
              </div>
              <span>
                <a
                  href="tel:+2547791333689"
                  className="text-sm capitalize pl-4 md:pl-3 md:w-32 break-words lg:w-auto"
                >
                  0791333689
                </a>
              </span>
              <span className="px-2">|</span>

              <span>
                <a
                  href="tel:+254797982789"
                  className="text-xs capitalize md:w-32 break-words lg:w-auto"
                >
                  0797982789
                </a>
              </span>
            </div>
          </div>

          <div className="p-8 mt-4 text-maroon-500 bg-white-100 flex flex-col items-center">
            <p className="font-medium text-center">
              <span className="pr-1">&copy;{currentDate.getFullYear()}</span>
              rubyinteriors.co.ke. All rights reserved
            </p>

            <div className="flex justify-around w-48 mt-4 md:flex lg:w-44">
              <Link href="https://wa.me/+254791333689" target="_blank">
                <Image
                  src={whatsapp}
                  className="w-8 md:w-7 lg:w-8 lg:cursor-pointer"
                  alt="whatsapp icon"
                />
              </Link>
              <Link
                href="https://www.facebook.com/RubyInteriorsLtd/?_rdc=2&_rdr"
                target="_blank"
              >
                <Image
                  src={facebook}
                  className="w-8 md:w-7 lg:w-8 lg:cursor-pointer"
                  alt="facebook icon"
                />
              </Link>
              <Link
                href="https://www.linkedin.com/in/ruby-interiors-ke-2420a7211/?originalSubdomain=ke"
                target="_blank"
              >
                <Image
                  src={linkedin}
                  className="w-8 md:w-7 lg:w-8 lg:cursor-pointer"
                  alt="linkedin icon"
                />
              </Link>
              <Link
                href="https://www.instagram.com/rubyinteriors.co.ke/"
                target="_blank"
              >
                <Image
                  src={instagram}
                  className="w-8 md:w-7 lg:w-8 lg:cursor-pointer"
                  alt="instagram icon"
                />
              </Link>
              <Link
                href="https://www.youtube.com/channel/UC3K-gsjRBt0aJlcSjhWVZzw"
                target="_blank"
              >
                <Image
                  src={youtube}
                  className="w-8 md:w-7 lg:w-8 lg:cursor-pointer"
                  alt="youtube icon"
                />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
