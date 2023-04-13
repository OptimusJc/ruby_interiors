import nodemailer from "nodemailer";

export default function handler(req: { body: { email: any; firstName: any; lastName: any; contact: any; message: any; }; method: string; }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { error?: string; success?: string; }): void; new(): any; }; }; }) {
	const message = {
		from: req.body.email,
		// to: process.env.GMAIL_EMAIL_ADDRESS,
		to: "otienoj.cruz@gmail.com",
		firstName: req.body.firstName,
		lastName: req.body?.lastName,
		contact: req.body.contact,
		text: req.body.message,
		html: `<p>${req.body.message}</p>`,
	};

	let transporter = nodemailer.createTransport({
		service: "Gmail",
		auth: {
			user: "otienoj.cruz@gmail.com",
			pass: "Ochiengbut2000",
		},
	});

	if (req.method === "POST") {
		transporter.sendMail(message, (err, info) => {
			if (err) {
				res.status(404).json({
					error: `Connection refused at ${err.message}`,
				});
			} else {
				res.status(250).json({
					success: `Message delivered to ${info.accepted}`,
				});
			}
		});
	}
}
