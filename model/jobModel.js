import mongoose from "mongoose";
import { normalizeText } from "../utliz/normalize.js";
const requiredForPublic = function () {
  return this.type === "public";
};
const isWholeNumber = {
  validator: Number.isInteger,
  message: "{PATH} must be a whole number(kobo)",
};
const JobSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    artisanId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    category: {
      type: String,
      required: requiredForPublic,
      set: normalizeText,
    },
    type: {
      type: String,
      enum: ["public", "private"],
      default: "public",
    },
    rejectedBy: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "User",
      default: [],
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 1,
      validate: isWholeNumber,
    },
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "in_progress",
        "rejected",
        "awaiting_confirmation",
        "completed",
        "disputed",
        "cancelled",
      ],
      default: "pending",
    },
    video: {
      type: String,
      default: null,
    },
    previousStatus: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "in_progress",
        "rejected",
        "awaiting_confirmation",
        "completed",
        "disputed",
        "cancelled",
      ],
      default: null,
    },
    escrowStatus: {
      type: String,
      enum: [
        "held",
        "pending_release",
        "released",
        "refunded",
        "frozen",
        "none",
      ],
      default: "none",
    },
    completedAt: {
      type: Date,
      default: null,
    },
    releasedAt: { type: Date, default: null },
    city: {
      type: String,
      required: requiredForPublic,
      set: normalizeText,
    },
    confirmedAt: {
      type: Date,
      default: null,
    },
    autoReleaseAt: {
      type: Date,
      default: null,
    },
    disputeRaisedAt: {
      type: Date,
      default: null,
    },
    date: {
      type: Date,
      default: null,
    },
    cancelledAt: {
      type: Date,
      default: null,
    },
    disputeResolvedAt: {
      type: Date,
      default: null,
    },
    lga: {
      type: String,
      required: requiredForPublic,
      set: normalizeText,
    },
    address: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: requiredForPublic,
      set: normalizeText,
    },
    disputeReason: {
      type: String,
      default: null,
    },
    landmark: {
      type: String,
      required: requiredForPublic,
      set: normalizeText,
    },
    images: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) =>
          Array.isArray(arr) && arr.length >= 3 && arr.length <= 6,
        message: "You must upload between 3 and 6 job images",
      },
    },
    priority: {
      type: String,
      required: requiredForPublic,
      enum: ["ASAP", "Today", "This week", "Flexible"],
    },
  },
  {
    timestamps: true,
  },
);

JobSchema.index({ escrowStatus: 1, autoReleaseAt: 1 });
JobSchema.index({ customerId: 1, createdAt: -1 });
JobSchema.index({ artisanId: 1, type: 1, status: 1 });
export default mongoose.model("job", JobSchema);
