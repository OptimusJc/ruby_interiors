import Link from "next/link";
import Image from "next/image";
// icon imports
import whatsapp from "../../public/whatsapp.svg";
import facebook from "../../public/facebook.svg";
import linkedin from "../../public/linkedin.svg";
import youtube from "../../public/youtube.svg";
import instagram from "../../public/instagram.svg";

export default function Socials() {
  return (
    <>
      <Link href="https://wa.me/+254797982789" target="_blank">
        <Image src={whatsapp} className="w-8 lg:w-10" alt="whatsapp icon" />
      </Link>
      <Link
        href="https://web.facebook.com/RubyInteriorsLtd/?_rdc=1&_rdr"
        target="_blank"
      >
        <Image src={facebook} className="w-8 lg:w-10" alt="facebook icon" />
      </Link>
      <Link
        href="https://www.linkedin.com/in/ruby-interiors-ke-2420a7211/?originalSubdomain=ke"
        target="_blank"
      >
        <Image src={linkedin} className="w-8 lg:w-10" alt="linkedin icon" />
      </Link>
      <Link
        href="https://www.instagram.com/rubyinteriors.co.ke/"
        target="_blank"
      >
        <Image src={instagram} className="w-8 lg:w-10" alt="instagram icon" />
      </Link>

      <Link
        href="https://www.youtube.com/channel/UC3K-gsjRBt0aJlcSjhWVZzw"
        target="_blank"
      >
        <Image src={youtube} className="w-8 lg:w-10" alt="youtube icon" />
      </Link>
    </>
  );
}
