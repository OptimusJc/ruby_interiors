import { FormData } from "@/utils/PropTypes";
import { transporter, generateMailOptions } from "../../../config/nodemailer";
import { NextApiRequest, NextApiResponse } from "next";

const secret = process.env.RECAPTCHA_SECRET_KEY;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    // Parse JSON directly
    const data: FormData = req.body;

    // Validate required fields
    if (
      !data.firstName ||
      !data.lastName ||
      !data.contact ||
      !data.email ||
      !data.message
    ) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const verifyRes = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `secret=${secret}&response=${data.token}`,
      },
    );
    const dataRes = await verifyRes.json();
    if (!dataRes.success || dataRes.score < 0.5) {
      return res.status(400).json({ error: "reCAPTCHA verfication failed!" });
    }

    const mailOptions = generateMailOptions(data);
    // Send the email
    await transporter.sendMail(mailOptions);

    return res.status(200).json({ message: "Form submitted successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    return res.status(500).json({ error: "Failed to send email" });
  }
}
