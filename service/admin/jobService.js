import jobModel from "../../model/jobModel.js";
const ALLOWED_STATUSES = [
  "pending",
  "accepted",
  "in_progress",
  "awaiting_confirmation",
  "completed",
  "rejected",
  "cancelled",
  "disputed",
];
export const fetchAllJob = async (page = 1, limit = 6, status) => {
  page = Math.max(Number(page) || 1, 1);
  limit = Math.min(Math.max(Number(limit) || 6, 1), 100);

  const skip = (page - 1) * limit;
  const filter = {};

  if (status && ALLOWED_STATUSES.includes(status)) {
    filter.status = status;
  }
  const [jobs, total] = await Promise.all([
    jobModel
      .find(filter)
      .populate("artisanId", "fullName email phoneNumber")
      .populate("customerId", "fullName email phoneNumber")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    jobModel.countDocuments(filter),
  ]);

  return { jobs, total, totalPages: Math.ceil(total / limit) };
};
