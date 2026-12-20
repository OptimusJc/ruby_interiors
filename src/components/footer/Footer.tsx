import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faWhatsapp,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { ExternalLink, MapPin } from "lucide-react";

import logo from "../../../public/ruby_logo.webp";
import { useProductTypes } from "../header/ProductTypesNav";
import { categoryHref } from "@/utils/categories";
import { buttonVariants } from "@/components/ui/button";

const FloatingWhatsApp = dynamic(
  () =>
    import("react-floating-whatsapp").then((module) => module.FloatingWhatsApp),
  { ssr: false },
);

const MAP_URL = "https://maps.google.com?q=-1.27707,36.82164";
const SHOWROOM = "Paramount Plaza";

/** Pages that already are the quote/contact flow, so the visit banner is left off. */
const NO_VISIT_BANNER = ["/quotes", "/contact"];

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://web.facebook.com/RubyInteriorsLtd/",
    icon: faFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rubyinteriors.co.ke/",
    icon: faInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ruby-interiors-ke-2420a7211/",
    icon: faLinkedinIn,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UC3K-gsjRBt0aJlcSjhWVZzw",
    icon: faYoutube,
  },
  { label: "WhatsApp", href: "https://wa.me/254797982789", icon: faWhatsapp },
];

const PHONES = [
  { display: "0791 333 689", href: "tel:+254791333689" },
  { display: "0797 982 789", href: "tel:+254797982789" },
];

// On brand-700: white headings, brand-100 body text (both well above 4.5:1).
const heading = "text-sm font-semibold uppercase tracking-wider text-white";
const link =
  "text-sm text-brand-100 underline-offset-4 transition-colors hover:text-white hover:underline";

const Footer = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const productTypes = useProductTypes();
  const { pathname } = useRouter();
  const showVisitBanner = !NO_VISIT_BANNER.includes(pathname);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsHydrated(true), 100);
    return () => window.clearTimeout(timeout);
  }, []);

  const siteLinks = [
    { name: "Home", href: "/" },
    ...productTypes.map((t) => ({ name: t.name, href: categoryHref(t.slug) })),
    { name: "Portfolio", href: "/portfolio" },
    { name: "Our Blog", href: "/blogs" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="mt-12">
      {isHydrated && (
        <FloatingWhatsApp
          phoneNumber="+254791333689"
          accountName="Ruby Interiors"
        />
      )}

      {showVisitBanner && (
        <div className="container pb-12">
          <section
            aria-labelledby="visit-banner"
            className="card flex flex-col gap-5 p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10"
          >
            <div className="flex max-w-2xl flex-col gap-2">
              <h2
                id="visit-banner"
                className="text-balance text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl"
              >
                Visit {SHOWROOM} or book a site visit with samples
              </h2>
              <p className="text-pretty text-sm text-gray-600">
                Touch and compare film opacities, blind fabrics and wallpaper
                textures in person, or have our technicians measure your windows
                on site.
              </p>
            </div>
            <Link
              href="/quotes"
              className={buttonVariants({
                size: "lg",
                className: "shrink-0 self-start md:self-auto",
              })}
            >
              Book Site Visit
            </Link>
          </section>
        </div>
      )}

      <div className="bg-brand-700 text-brand-100">
        <div className="container flex flex-col gap-10 py-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand */}
            <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-4">
              <Link href="/" className="w-fit rounded-md bg-white px-3 py-2">
                <Image
                  src={logo}
                  width={112}
                  height={150}
                  alt="Ruby Interiors"
                  className="h-auto w-28"
                />
              </Link>
              <p className="max-w-sm text-pretty text-sm text-brand-100">
                Incorporated in 2015, Ruby Interiors partners with Kenyan
                homeowners, interior designers and architects to supply and
                install functional, tailored finishes.
              </p>
              <ul
                className="flex flex-wrap items-center gap-2"
                aria-label="Social media"
              >
                {SOCIALS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ruby Interiors on ${social.label}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/30 bg-white/10 text-white transition-colors hover:border-white hover:bg-white hover:text-brand-700 focus-visible:ring-white focus-visible:ring-offset-brand-700"
                    >
                      <FontAwesomeIcon icon={social.icon} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Site links */}
            <nav
              aria-labelledby="footer-links"
              className="flex flex-col gap-3 lg:col-span-3"
            >
              <h2 id="footer-links" className={heading}>
                Site Links
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {siteLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={link}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="flex flex-col gap-3 lg:col-span-3">
              <h2 className={heading}>Contact Us</h2>
              <p className="text-pretty text-sm text-brand-100">
                Visit our shop to touch and feel our products. We also do site
                visits with samples.
              </p>
              <p className="flex flex-wrap items-center gap-x-2 text-sm font-medium tabular-nums text-white">
                {PHONES.map((phone, i) => (
                  <span
                    key={phone.href}
                    className="inline-flex items-center gap-2"
                  >
                    {i > 0 && (
                      <span aria-hidden className="text-brand-300">
                        ·
                      </span>
                    )}
                    <a
                      href={phone.href}
                      className="underline-offset-4 hover:underline"
                    >
                      {phone.display}
                    </a>
                  </span>
                ))}
              </p>
              <a
                href="mailto:info@rubyinteriors.co.ke"
                className={`${link} w-fit`}
              >
                info@rubyinteriors.co.ke
              </a>
            </div>

            {/* Showroom */}
            <div className="flex flex-col gap-3 lg:col-span-2">
              <h2 className={heading}>Showroom</h2>
              <div className="flex flex-col gap-2 rounded-md border border-white/20 bg-white/10 p-3">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-white">
                  <MapPin className="h-4 w-4 shrink-0 text-white" aria-hidden />
                  {SHOWROOM}
                </p>
                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 text-xs font-semibold text-white underline-offset-4 hover:underline"
                >
                  View larger map
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/20 pt-6 text-sm text-brand-100 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy;{" "}
              <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
              rubyinteriors.co.ke. All rights reserved.
            </p>
            <p>Nairobi, Kenya</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
