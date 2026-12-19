import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faWhatsapp,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

interface FooterProps {
  classname: string;
  size: string;
}

export default function Socials({ classname, size }: FooterProps) {
  return (
    <div className={classname}>
      <Link href="https://wa.me/+254797982789" target="_blank">
        <FontAwesomeIcon
          icon={faWhatsapp}
          className={`text-green-500 ${size}`}
        />
      </Link>
      <Link
        href="https://web.facebook.com/RubyInteriorsLtd/?_rdc=1&_rdr"
        target="_blank"
      >
        <FontAwesomeIcon
          icon={faFacebookF}
          className={`text-blue-500 ${size}`}
        />
      </Link>
      <Link
        href="https://www.linkedin.com/in/ruby-interiors-ke-2420a7211/?originalSubdomain=ke"
        target="_blank"
      >
        <FontAwesomeIcon
          icon={faLinkedinIn}
          className={`text-blue-800 ${size}`}
        />
      </Link>
      <Link
        href="https://www.instagram.com/rubyinteriors.co.ke/"
        target="_blank"
      >
        <FontAwesomeIcon
          icon={faInstagram}
          className={`text-pink-600 ${size}`}
        />
      </Link>
      <Link
        href="https://www.youtube.com/channel/UC3K-gsjRBt0aJlcSjhWVZzw"
        target="_blank"
      >
        <FontAwesomeIcon icon={faYoutube} className={`text-brand-600 ${size}`} />
      </Link>
    </div>
  );
}
