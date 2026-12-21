import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendOtpEmail = async (to, otp) => {
  const html = `<div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
      <h2 style="color: #0F6E5E;">Verify your email</h2>
      <p>Use the code below to verify your account. It expires in 5 minutes.</p>
      <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; margin: 24px 0;">
        ${otp}
      </div>
      <p style="color: #888; font-size: 12px;">If you didn't request this, you can ignore this email.</p>
    </div>`;

  await transporter.sendMail({
    from: `Onika <${process.env.SMTP_FROM}>`,
    to,
    subject: "Your verification code",
    html,
  });
};

export const sendAdminLink = async (to, link, fullName) => {
  const html = ` <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px;">
    <h2>Hi ${fullName},</h2>
    <p>You've been added as an admin on Onika by the Super Admin. To activate your account, you need to set your password.</p>

    <p style="margin: 24px 0;">
      <a href="${link}" target="_blank" rel="noopener noreferrer"
         style="background-color: #f26a1b; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
        Set your password
      </a>
    </p>

    <p>If the button doesn't work, copy and paste this link into your browser:</p>
    <p style="word-break: break-all;">${link}</p>

    <p>This link is valid for 24 hours and can only be used once. After that, you'll need to ask the Super Admin to send you a new invite.</p>
    <p>If you weren't expecting this email, you can safely ignore it. No account access will be granted until a password is set.</p>

    <p>Thanks,<br />The Onika Team</p>
  </div>`;


  await transporter.sendMail({
    from: `Onika <${process.env.SMTP_FROM}`,
    to,
    subject:"You've been invited to join ArtisanHub as an Admin",
    html,
  })
};
export default sendOtpEmail;
