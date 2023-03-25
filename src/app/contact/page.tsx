const Contact = () => {
	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div className="max-w-3xl mx-auto py-12">
				<h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
					Contact Us
				</h1>
				<p className="mt-4 text-gray-500">
					Our friendly team would love to hear from you.
				</p>

				<form className="mt-9 flex flex-col">
					<div>
						<div>
							<label htmlFor="fName" className="block text-sm font-medium">
								First Name
							</label>
							<div className="my-3">
								<input
									type="text"
									name="fName"
									id="fName"
									placeholder="First Name"
									autoComplete="name"
									className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200"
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
							<div className="my-3">
								<input
									type="text"
									name="lName"
									id="lName"
									placeholder="Last Name"
									autoComplete="name"
									className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200"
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
							<div className="my-3">
								<input
									id="email"
									name="email"
									type="email"
									placeholder="Email Address"
									autoComplete="email"
									className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200"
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
							<div className="my-3">
								<input
									type="tel"
									name="contact"
									id="contact"
									placeholder="Contact"
									className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200"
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
								className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 mb-8 bg-maroon-200"
							/>
						</div>
					</div>

					<div className="sm:col-span-2">
						<button
							type="submit"
							className="inline-flex items-center justify-center w-full px-6 py-3 border border-transparent text-base text-sm font-medium rounded-md shadow-sm text-white-100 bg-maroon-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-maroon-500 sm:w-auto"
						>
							Send Message
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default Contact;
