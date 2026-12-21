import { sendAdminLink } from "../../utliz/sendEmail";
import User from "../../model/auth.js";
import { normalizeEmail, normalizeText } from "../../utliz/normalize.js";
import crypto from "crypto";
import { hashPassword, comparePassword } from "../../utliz/hash.js";
export const createAdmin = async ({
  email,
  fullName,
  phoneNumber,
  state,
  lga,
}) => {
  email = normalizeEmail(email);

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const err = new Error("Admin already exist");
    err.statusCode = 409;
    throw err;
  }

  const placeholder = crypto.randomBytes(32).toString("hex");
  const passwordHashed = hashPassword(placeholder);
  // Invite token: raw goes in the email, hash goes in the database
  const rawToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  const user = await User.create({
    fullName,
    role: "admin",
    state,
    lga,
    phoneNumber,
    email,
    password: passwordHashed,
    isVerified: false,
    forgotPasswordToken: hashedToken,
    forgotPasswordExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
  });

  const link = `${process.env.FRONTEND_URL}/set-password?token=${rawToken}`;
  try {
    await sendAdminLink(user.email, link, user.fullName);
  } catch (err) {
    return {
      message: "Admin created, but the invite email failed. Use resend invite.",
      emailSent: false,
      userId: user._id,
    };
  }

  return { message: "Invite sent", emailSent: true, userId: user._id };
};

export const resetPassordFirstTime = async ({ password, token }) => {
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({
    forgotPasswordToken: hashedToken,
    forgotPasswordExpiry: { $gt: new Date() },
  });

  if (!user) {
    const err = new Error("This link is invalid or has expired");
    err.statusCode = 404;
    throw err;
  }

  user.password = await hashPassword(password);
  user.isVerified = true;
  user.forgotPasswordToken = null;
  user.forgotPasswordExpiry = null;

  await user.save();

  return { message: "Password set successfully. You can now log in." };
};


