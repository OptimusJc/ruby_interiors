"use client";

const Contact = () => {
	const lat = -1.27707;
	const long = 36.82164;
	const showInMapClicked = () => {
		window.open("https://maps.google.com?q=" + lat + "," + long);
	};

	return (
		<div className="container">
			<div className="mx-auto  lg:px-4">
				<div className="max-w-2xl mx-auto py-12 lg:max-w-5xl">
					<div className="text-center">
						<h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
							Contact Us
						</h1>
						<p className="mt-4 text-gray-500">
							Our friendly team would love to hear from you.
						</p>
					</div>

					<div className="flex justify-between items-center my-10 md:justify-around lg:justify-center">
						<a
							target="_blank"
							href=""
							className="text-xs capitalize w-24 break-words text-center mt-2   md:text-sm md:w-auto md:mt-4 lg:p-6 hover:bg-maroon-200 lg:mr-10"
							onClick={showInMapClicked}
						>
							<div className="inline-flex flex-col justify-center items-center ">
								<div className="location pb-4">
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
								<p>Paramount Plaza</p>
							</div>
						</a>

						<a
							href="mailto:info@rubyinteriors.co.ke"
							target="_blank"
							className="text-xs capitalize mt-2 md:text-sm  md:mt-4"
						>
							<div className="inline-flex flex-col justify-center items-center lg:p-4 hover:bg-maroon-200 lg:mr-10">
								<div className="mail pb-4">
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
								<p className="w-24 break-words text-center md:w-auto">
									info@rubyinteriors.co.ke
								</p>
							</div>
						</a>

						<div className="inline-flex flex-col justify-center items-center lg:p-4 hover:bg-maroon-200 lg:mr-10">
							<div className="contact">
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

							<a
								href="tel:+2547791333689"
								className="text-xs capitalize w-24 break-words text-center mt-2 md:text-sm md:w-auto md:mt-4"
							>
								0791333689
							</a>
							<a
								href="tel:+254797982789"
								className="text-xs capitalize w-24 break-words text-center md:text-sm md:w-auto"
							>
								0797982789
							</a>
						</div>
					</div>

					<div className="flex flex-col justify-center items-center ">
						<h6 className="font-bold lg:text-2xl">Hours of Operation</h6>
						<div className="flex justify-between mt-3">
							<p className="text-xs w-28  break-words text-center md:w-auto md:border-r-2 md:px-4 lg:text-sm">
								Monday - Friday: 9AM - 9PM
							</p>
							<p className="text-xs w-28 break-words text-center  md:w-auto md:border-r-2 md:px-4 lg:text-sm">
								Saturday: 9AM - 5PM
							</p>
							<p className="text-xs w-28 break-words text-center  md:w-auto md:px-4 lg:text-sm">
								Sunday: Closed
							</p>
						</div>
					</div>

					{/* forms  */}
					<form
						className="mt-9 md:flex md:flex-col md:justify-center shadow-md shadow-white-200 py-4"
						action="#"
						method="POST"
					>
						<div className="flex flex-col md:flex-row md:justify-evenly lg:justify-around">
							<div className="md:w-5/12">
								<div>
									<label htmlFor="fName" className="block text-sm font-medium">
										First Name
									</label>
									<div className="my-3 md:my-2">
										<input
											type="text"
											name="fName"
											id="fName"
											placeholder="First Name"
											autoComplete="name"
											className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3"
											required
										/>
									</div>
								</div>

								<div>
									<label
										htmlFor="lName"
										className="block text-sm font-medium text-gray-700"
									>
										Last Name
									</label>
									<div className="my-3 md:my-2">
										<input
											type="text"
											name="lName"
											id="lName"
											placeholder="Last Name"
											autoComplete="name"
											className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3"
											required
										/>
									</div>
								</div>

								<div>
									<label
										htmlFor="email"
										className="block text-sm font-medium text-gray-700"
									>
										Email
									</label>
									<div className="my-3 md:my-2">
										<input
											id="email"
											name="email"
											type="email"
											placeholder="Email Address"
											autoComplete="email"
											className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3"
											required
										/>
									</div>
								</div>

								<div className="sm:col-span-2">
									<label
										htmlFor="contact"
										className="block text-sm font-medium text-gray-700"
									>
										Phone
									</label>
									<div className="my-3 md:my-2">
										<input
											type="tel"
											name="contact"
											id="contact"
											placeholder="Phone Number"
											className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3"
											required
										/>
									</div>
								</div>
							</div>

							<div className="sm:col-span-2 md:w-5/12">
								<label
									htmlFor="message"
									className="block text-sm font-medium text-gray-700"
								>
									Message
								</label>
								<div className="my-3 ">
									<textarea
										id="message"
										name="message"
										rows={4}
										placeholder="Enter message"
										className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 mb-8 bg-maroon-200 md:h-72"
										required
									/>
								</div>
							</div>
						</div>

						<div className="md:text-center">
							<button
								type="submit"
								className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm  font-medium rounded-md shadow-sm text-white-100 bg-maroon-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-maroon-500 w-full md:w-72"
							>
								Send Message
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};

export default Contact;
