import mongoose from "mongoose";
import { normalizeText } from "../utliz/normalize.js";
const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },
    otp: {
      type: String,
      default: null,
      select: false,
    },
    otpExpiresAt: {
      type: Date,
      default: null,
      select: false,
    },
    role: {
      type: String,
      enum: ["customer", "artisan", "admin", "super_admin"],
      default: "customer",
    },
    mustChangePassword: {
      type: Boolean,
      default: false,
    },
    state: {
      type: String,
      required: true,
      set: normalizeText,
    },

    lga: {
      type: String,
      required: true,
      set: normalizeText,
    },

    password: {
      type: String,
      required: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    forgotPasswordToken: {
      type: String,
    },

    forgotPasswordExpiry: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// User model
userSchema.virtual("artisanProfile", {
  ref: "ArtisanProfile",
  localField: "_id",
  foreignField: "User",
  justOne: true,
});

// Needed so virtuals show up in JSON responses
userSchema.set("toJSON", { virtuals: true });
userSchema.set("toObject", { virtuals: true });
export default mongoose.model("User", userSchema);
