import Link from "next/link";
import Image from "next/image";
import image from "../../../public/desktop_hero.jpg";
import Button from "../components/button/Button";

const WindowBlinds = () => {
	return (
		<div>
			<div className="container">
				<div>
					<ul className="flex">
						<li>
							<Link href="#">Frosted Films</Link>
						</li>
						<li>
							<Link href="#">Partial Privacy</Link>
						</li>
						<li>
							<Link href="#">Solar Protection</Link>
						</li>
						<li>
							<Link href="#">Blackout Protection</Link>
						</li>
					</ul>

					<div>
						<Image src={image} alt="image" />

						<div>
							<p>
								These are peel and stick PVC vinyl which you stick on the glass.
								They have sandblasted of frosted surface. Once stuck on the
								glass they blur visibility. Depending on the opacity of the
								frosting, you may see a silhouette and on others you may not.
							</p>

							<h3>Functions of Frosted Films</h3>
							<p>
								The main function of the frosted film is to block visibility
								while letting through the desired amount of light. The are ideal
								for office partitions where your want to shield the employees
								from distractions . You as well get privacy in your premise and
								protection from prying eyes.At home they are ideal for areas
								where you don’t want to use curtains. For example kitchen or
								bathroom windows. You can choose plain frosted film if you like
								to keep your space design simple. We also have a collection of
								patterned designs for that vibrant and engaging outcome. For
								glass doors, you can install a stripe of window film to clearly
								mark it. This helps you avoid injuries which would be caused if
								people missed to see the clear glass door and end up hitting it
								head first. We also do customized patterns by either printing of
								cutting out. Such unique design helps in brand recognition. You
								can engage a graphic designer to create a unique design to be
								associated with your brand. All these window films act as
								anti-shatter. When a glass breaks, the films holds the glass
								pieces together. This helps prevents injuries from the scattered
								glass pieces. We also have clear anti-shatter films which comes
								in different thickness.
							</p>
						</div>
					</div>

					{/* gallery section */}

					<div>
						<div>
							<Image src="" alt="image" />
						</div>
						<div>
							{/* amount */}
							<div>
								<p>Amount/Meter</p>
								<p>
									<span>ksh</span>1000.00
								</p>
							</div>
							{/* counter and button */}
							<div>
								<p>
									<span>-</span>
									<span>1</span>
									<span>+</span>
								</p>
								<Button url="#" className="" title="Buy Now" />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default WindowBlinds;
