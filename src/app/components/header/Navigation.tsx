import Image from "next/image";
import Link from "next/link";
import styles from "./header.module.css";
import whatsapp from "../../../../public/whatsapp.svg";
import facebook from "../../../../public/facebook.svg";
import linkedin from "../../../../public/linkedin.svg";
import youtube from "../../../../public/youtube.svg";
import instagram from "../../../../public/instagram.svg";

const Navigation = () => {
    return (
        <nav className="h-screen bg-white-200 flex flex-col justify-between">
            <ul className="py-7 px-2">
                <li className="py-1">
                    <Link href="/" className="text-sm active:text-maroon-500">Home</Link>
                </li>
                <li className="py-1">
                    <Link href="wallpapers" className="text-sm active:text-maroon-500">Wallpapers</Link>
                </li>
                <li className="py-1">
                    <Link href="window-blinds" className="text-sm active:text-maroon-500">Window Blinds</Link>
                </li>
                <li className="py-1">
                    <Link href="window-films" className="text-sm active:text-maroon-500">Window Films</Link>
                </li>
                <li className="py-1">
                    <Link href="wall-murals" className="text-sm active:text-maroon-500">Wall Murals</Link>
                </li>
                <li className="py-1">
                    <Link href="contact-paper" className="text-sm active:text-maroon-500">Contact Paper</Link>
                </li>
            </ul>

            <div className="flex flex-col justify-center items-center pb-7">
                <p className="text-sm"><span className={styles.span}>call us: </span>0791 333689 | 0797 982789 <br/>
                <span className={styles.span}>email us: </span>info@rubyinteriors.co.ke
                </p>

                <div className="flex flex-row pt-4">
                    <Image src={whatsapp} className="w-8" alt="whatsapp icon" />
                    <Image src={facebook} className="w-8" alt="facebook icon" />
                    <Image src={linkedin} className="w-8" alt="linkedin icon" />
                    <Image src={instagram} className="w-8" alt="instagram icon" />
                    <Image src={youtube} className="w-8" alt="youtubeicon" />
                </div>   
            </div>
        </nav>
    )
}

export default Navigation;