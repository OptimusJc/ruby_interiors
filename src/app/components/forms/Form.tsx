"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useState } from "react";

type BasicFormProps = {
	title: string;
};

type Email = {
	message: string;
	contact: string;
	email: string;
	firstName: string;
	lastName: string;
};

const BasicForm: React.FC<BasicFormProps> = (props) => {
	const { title } = props;

	const [responseMessage, setResponseMessage] = useState({
		isSuccessful: false,
		message: "",
	});

	const formik = useFormik({
		initialValues: {
			firstName: "",
			lastName: "",
			email: "",
			contact: "",
			message: "",
		},
		validationSchema: Yup.object({
			firstName: Yup.string()
				.max(10, "Must be 10 characters or less!")
				.required("Required"),
			lastName: Yup.string().max(10, "Must be 10 characters or less!"),
			email: Yup.string().email("Invalid email address").required("Required"),
			contact: Yup.string()
				.max(13, "Max characters is 13")
				.required("Required"),
			message: Yup.string().required("Message cannot be empty"),
		}),
		onSubmit: async (values) => {
			console.log(JSON.stringify(values, null, 2));

			try {
				const req = await sendEmail(
					values.email,
					values.firstName,
					values.lastName,
					values.contact,
					values.message
				);
				if (req.status === 250) {
					setResponseMessage({
						isSuccessful: true,
						message: "Thank you for your message.",
					});
				}
			} catch (e) {
				console.log(e);
				setResponseMessage({
					isSuccessful: false,
					message: "Oops something went wrong. Please try again.",
				});
			}
		},
	});

	console.log(responseMessage);

	const sendEmail = async (
		email: string,
		firstName: string,
		lastName: string,
		message: string,
		contact: string
	) => {
		return axios({
			method: "post",
			url: "/api/hello",
			data: {
				email: email,
				firstName: firstName,
				lastName: lastName,
				message: message,
				contact: contact,
			},
		});
	};

	return (
		<form
			className="mt-9 md:flex md:flex-col md:justify-center shadow-md shadow-white-200 py-4"
			action="https://formsubmit.co/otienoj.cruz@gmail.com"
			method="POST"
			onSubmit={formik.handleSubmit}
		>
			<div className="flex flex-col md:flex-row md:justify-evenly lg:justify-around">
				<div className="md:w-5/12">
					<div>
						<label htmlFor="firstName" className="block text-sm font-medium">
							First Name
						</label>
						<div className="my-3 md:my-2">
							<input
								type="text"
								name="firstName"
								id="firstName"
								placeholder="First Name"
								autoComplete="name"
								className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3"
								onChange={formik.handleChange}
								value={formik.values.firstName}
								onBlur={formik.handleBlur}
							/>

							{formik.touched.firstName && formik.errors.firstName ? (
								<span className="text-maroon-500">
									{formik.errors.firstName}
								</span>
							) : null}
						</div>
					</div>

					<div>
						<label
							htmlFor="lastName"
							className="block text-sm font-medium text-gray-700"
						>
							Last Name
						</label>
						<div className="my-3 md:my-2">
							<input
								type="text"
								name="lastName"
								id="lastName"
								placeholder="Last Name"
								autoComplete="name"
								className="shadow-sm focus:ring-maroon-500 focus:border-maroon-500 block w-full text-sm border-maroon-500 rounded-md p-4 bg-maroon-200 md:p-3"
								onChange={formik.handleChange}
								value={formik.values.lastName}
								onBlur={formik.handleBlur}
							/>
							{formik.touched.lastName && formik.errors.lastName ? (
								<span className="text-maroon-500">
									{formik.errors.lastName}
								</span>
							) : null}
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
								onChange={formik.handleChange}
								value={formik.values.email}
								onBlur={formik.handleBlur}
							/>

							{formik.touched.email && formik.errors.email ? (
								<span className="text-maroon-500">{formik.errors.email}</span>
							) : null}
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
								onChange={formik.handleChange}
								value={formik.values.contact}
								onBlur={formik.handleBlur}
							/>

							{formik.touched.contact && formik.errors.contact ? (
								<span className="text-maroon-500">{formik.errors.contact}</span>
							) : null}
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
							onChange={formik.handleChange}
							value={formik.values.message}
							onBlur={formik.handleBlur}
						/>

						{formik.touched.message && formik.errors.message ? (
							<span className="text-maroon-500">{formik.errors.message}</span>
						) : null}
					</div>
				</div>
			</div>

			<div className="md:text-center">
				<button
					type="submit"
					className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm  font-medium rounded-md shadow-sm text-white-100 bg-maroon-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-maroon-500 w-full md:w-72"
				>
					{title}
				</button>
			</div>
		</form>
	);
};

export default BasicForm;
