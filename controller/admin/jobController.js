import User from "../../model/auth.js";
import { fetchAllJob } from "../../service/admin/jobService.js";

export const fetchAllJobController = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User does not exist" });
    }

    const { page, limit, status } = req.query;
    const { jobs, total, totalPages } = await fetchAllJob(page, limit, status);

    res
      .status(200)
      .json({
        success: true,
        data: jobs,
        total,
        totalPages,
        page: Number(limit) || 1,
      });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
