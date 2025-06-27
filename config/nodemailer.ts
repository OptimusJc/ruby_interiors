import nodemailer from "nodemailer";
import { FormData } from "@/utils/PropTypes";

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST, //'smtp.yourwebmail.com' or 'smtp.gmail.com'
  port: parseInt(process.env.SMTP_PORT || "587"), // common for TLS, 465 for SSL
  secure: process.env.SMTP_SECURE === "true", // true for 465, false for 587
  auth: {
    user: process.env.SMTP_USER, //webmail email
    pass: process.env.SMTP_PASS, // webmail pass
  },
});

// Compose the email
export const generateMailOptions = (data: FormData) => ({
  from: `"Contact Form" <${process.env.SMTP_USER}>`, // Sender (your webmail email)
  to: process.env.RECEIVER_EMAIL, // Your webmail email or another recipient
  replyTo: data.email, // Allows replying to the user's email
  subject: `New Contact Form Submission from ${data.firstName} ${data.lastName}`,
  text: `
        Name: ${data.firstName} ${data.lastName}
        Contact: ${data.contact}
        Email: ${data.email}
        Message: ${data.message}
      `,
  html: `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, sans-serif; background-color: #f8f9fa; padding: 20px;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" border="0" style="background: #ffffff; border-radius: 8px; padding: 30px;">
            <tr>
              <td>
                <h2 style="color: #333333; margin-bottom: 20px;">📬 New Email Response</h2>

                <p><strong>Full Name:</strong> ${data.firstName} ${data.lastName}</p>
                <p><strong>Contact:</strong> ${data.contact}</p>
                <p><strong>Email:</strong> ${data.email}</p>

                <hr style="margin: 20px 0;" />

                <p style="white-space: pre-line;"><strong>Message:</strong><br/>${data.message}</p>

                <hr style="margin: 20px 0;" />
                <p style="font-size: 12px; color: #999999;">This message was submitted via your email response form.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `,
});
