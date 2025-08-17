// lib/email.ts
import nodemailer from "nodemailer";

export async function sendSummaryEmail({
  to,
  subject,
  body,
}: { to: string[]; subject: string; body: string }) {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    throw new Error("Missing EMAIL_USER or EMAIL_PASS");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      pass,
    },
  });

  const mailOptions = {
    from: user,
    to: to.join(","), // convert array to comma-separated
    subject,
    text: body,
  };

  const info = await transporter.sendMail(mailOptions);
  return info;
}
