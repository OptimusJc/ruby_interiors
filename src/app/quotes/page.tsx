const Quotes = () => {
	return (
		<div className="container">
			<div className="mx-auto px-4 sm:px-6 lg:px-8">
				<div className="max-w-3xl mx-auto py-12">
					<div className="text-center">
						<h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
							Request Quote
						</h1>
					</div>

					<form className="mt-9 md:flex md:flex-col md:justify-center">
						<div className="flex flex-col md:flex-row md:justify-between lg:justify-around">
							<div>
								<div>
									<label htmlFor="fName" className="block text-sm font-medium">
										First Name
									</label>
									<div className="my-3 md:my-3.5">
										<input
											type="text"
											name="fName"
											id="fName"
											placeholder="First Name"
											autoComplete="name"
											className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3 lg:w-80"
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
									<div className="my-3 md:my-3.5">
										<input
											type="text"
											name="lName"
											id="lName"
											placeholder="Last Name"
											autoComplete="name"
											className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3 lg:w-80"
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
									<div className="my-3 md:my-3.5">
										<input
											id="email"
											name="email"
											type="email"
											placeholder="Email Address"
											autoComplete="email"
											className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3 lg:w-80"
											required
										/>
									</div>
								</div>

								<div className="sm:col-span-2">
									<label
										htmlFor="contact"
										className="block text-sm font-medium text-gray-700"
									>
										Contact
									</label>
									<div className="my-3 md:my-3.5">
										<input
											type="tel"
											name="contact"
											id="contact"
											placeholder="Contact"
											className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3 lg:w-98"
											required
											pattern="[0-9]"
										/>
									</div>
								</div>
							</div>

							<div className="sm:col-span-2">
								<label
									htmlFor="message"
									className="block text-sm font-medium text-gray-700"
								>
									Message
								</label>
								<div className="my-3">
									<textarea
										id="message"
										name="message"
										rows={4}
										placeholder="Enter message"
										className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 mb-8 bg-maroon-200 md:w-96 md:h-80"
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

export default Quotes;
