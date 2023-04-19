import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
// style imports
import styles from "./header.module.css";
import logo from "../../../public/ruby_logo.webp";
import Button from "../button/Button";
// icon imports
import whatsapp from "../../../public/whatsapp.svg";
import facebook from "../../../public/facebook.svg";
import linkedin from "../../../public/linkedin.svg";
import youtube from "../../../public/youtube.svg";
import instagram from "../../../public/instagram.svg";

const Header = () => {
	const [active, setActive] = useState(false);

	return (
		<div className="py-3">
			<div className="container">
				<div className="flex flex-row justify-between md:items-center">
					{/* top header contacts */}
					<div className="hidden md:block md:w-52 lg:w-auto">
						<p className="text-xs capitalize lg:text-sm">
							<span>call us: </span>
							<a href="tel:+254791333689">+254791333689</a> |{" "}
							<a href="tel:+254791333689">+254797982789</a>
							<br />
							<span>email us: </span>
							<a href="mailto:info@rubyinteriors.co.ke">
								info@rubyinteriors.co.ke
							</a>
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

						<div className={styles.checkDiv}>
							<input
								type="checkbox"
								className={styles.checkbox}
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
									className="w-8 h-8 ml-3 md:hidden"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										d="M3.75 9h16.5m-16.5 6.75h16.5"
									/>
								</svg>
							</label>
						</div>

						<div className="hidden w-40 justify-around md:flex lg:w-44">
							<Link href="https://wa.me/+254791333689" target="_blank">
								<Image
									src={whatsapp}
									className="w-8 md:w-7 lg:w-8 lg:cursor-pointer py-3"
									alt="whatsapp icon"
								/>
							</Link>
							<Link
								href="https://web.facebook.com/RubyInteriorsLtd/?_rdc=1&_rdr"
								target="_blank"
							>
								<Image
									src={facebook}
									className="w-8 md:w-7 lg:w-8 lg:cursor-pointer py-3"
									alt="facebook icon"
								/>
							</Link>
							<Link
								href="https://www.linkedin.com/in/ruby-interiors-ke-2420a7211/?originalSubdomain=ke"
								target="_blank"
							>
								<Image
									src={linkedin}
									className="w-8 md:w-7 lg:w-8 lg:cursor-pointer py-3"
									alt="linkedin icon"
								/>
							</Link>
							<Link
								href="https://www.instagram.com/rubyinteriors.co.ke/"
								target="_blank"
							>
								<Image
									src={instagram}
									className="w-8 md:w-7 lg:w-8 lg:cursor-pointer py-3"
									alt="instagram icon"
								/>
							</Link>
							<Link
								href="https://www.youtube.com/channel/UC3K-gsjRBt0aJlcSjhWVZzw"
								target="_blank"
							>
								<Image
									src={youtube}
									className="w-8 md:w-7 lg:w-8 lg:cursor-pointer py-3"
									alt="youtube icon"
								/>
							</Link>
						</div>
					</div>
				</div>

				{/* TODO: work on the menu state  */}
				<nav
					className={`${active ? "" : "hidden"}
					md:block h-screen flex flex-col justify-between md:h-auto md:flex-row md:justify-start`}
				>
					<ul className="py-7 px-2 w-full md:px-0 md:flex md:justify-between md:py-1 lg:py-3">
						<li className="py-2">
							<Button
								url="/"
								title="Home"
								className="md:cursor-pointer md:focus:bg-maroon-500 md:focus:text-white-100"
								onClick={() => setActive(!active)}
							/>
						</li>
						<li className="py-2">
							<Button
								url="/wallpapers"
								title="Wallpapers"
								className="md:focus:bg-maroon-500 md:focus:text-white-100"
								onClick={() => setActive(!active)}
							/>
						</li>
						<li className="py-2">
							<Button
								url="/window-blinds"
								title="Window Blinds"
								className="md:focus:bg-maroon-500 md:focus:text-white-100"
								onClick={() => setActive(!active)}
							/>
						</li>
						<li className="py-2">
							<Button
								url="/window-films"
								title="Window Films"
								className="md:focus:bg-maroon-500 md:focus:text-white-100"
								onClick={() => setActive(!active)}
							/>
						</li>
						<li className="py-2">
							<Button
								url="/wall-murals"
								title="wall-murals"
								className="md:focus:bg-maroon-500 md:focus:text-white-100"
								onClick={() => setActive(!active)}
							/>
						</li>
						<li className="py-2">
							<Button
								url="/contact-paper"
								title="Contact Paper"
								className="md:focus:bg-maroon-500 md:focus:text-white-100"
								onClick={() => setActive(!active)}
							/>
						</li>
						<li className="py-2">
							<Button
								url="/carpets"
								title="Carpets"
								className="md:focus:bg-maroon-500 md:focus:text-white-100"
								onClick={() => setActive(!active)}
							/>
						</li>
						<li className="py-2 md:hidden lg:block">
							<Button
								url="/contact"
								title="Contact Us"
								className=" md:focus:bg-maroon-500 md:focus:text-white-100"
								onClick={() => setActive(!active)}
							/>
						</li>
						<li className="py-2 md:hidden lg:block">
							<Button
								url="/quotes"
								title="Request Quotes"
								className="text-maroon-500 border-b-2 border-maroon-500 md:focus:bg-maroon-500 md:focus:text-white-100"
								onClick={() => setActive(!active)}
							/>
						</li>
					</ul>

					<div className="flex flex-col justify-center items-center pb-7 md:hidden">
						<p className="text-sm capitalize">
							<span>call us: </span>
							<a href="tel:+254791333689">+254791333689</a> |{" "}
							<a href="tel:+254791333689">+2547797982789</a>
							<br />
							<span>email us: </span>
							<a href="mailto:info@rubyinteriors.co.ke" className="lowercase">
								info@rubyinteriors.co.ke
							</a>
						</p>

						<div className="flex flex-row pt-4 w-48 justify-around">
							<Link
								href="https://www.youtube.com/channel/UC3K-gsjRBt0aJlcSjhWVZzw"
								target="_blank"
							>
								<Image
									src={whatsapp}
									className="w-8 lg:w-10"
									alt="whatsapp icon"
								/>
							</Link>
							<Link
								href="https://web.facebook.com/RubyInteriorsLtd/?_rdc=1&_rdr"
								target="_blank"
							>
								<Image
									src={facebook}
									className="w-8 lg:w-10"
									alt="facebook icon"
								/>
							</Link>
							<Link
								href="https://www.linkedin.com/in/ruby-interiors-ke-2420a7211/?originalSubdomain=ke"
								target="_blank"
							>
								<Image
									src={linkedin}
									className="w-8 lg:w-10"
									alt="linkedin icon"
								/>
							</Link>
							<Link
								href="https://www.instagram.com/rubyinteriors.co.ke/"
								target="_blank"
							>
								<Image
									src={instagram}
									className="w-8 lg:w-10"
									alt="instagram icon"
								/>
							</Link>

							<Link
								href="https://www.youtube.com/channel/UC3K-gsjRBt0aJlcSjhWVZzw"
								target="_blank"
							>
								<Image
									src={youtube}
									className="w-8 lg:w-10"
									alt="youtube icon"
								/>
							</Link>
						</div>
					</div>
				</nav>
			</div>
		</div>
	);
};

export default Header;
