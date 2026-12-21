import User from "../../model/auth.js";
import {
  createAdmin,
  resetPassordFirstTime,
} from "../../service/admin/authService.js";

export const createAdminController = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User does not exist" });
    }

    if (user.role !== "super_admin") {
      return res.status(403).json({
        success: false,
        message: "Only a super admin can create admins",
      });
    }
    const { email, fullName, state, phoneNumber, lga } = req.body;

    const result = await createAdmin({
      email,
      fullName,
      state,
      phoneNumber,
      lga,
    });

    res.status(201).json({ success: true, ...result });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists",
      });
    }

    res
      .status(err.statusCode || 500)
      .json({ success: false, message: err.message });
  }
};

export const resetPaawordfirstTimeController = async (req, res) => {
  try {
    const { token, password } = req.body;

    const reset = await resetPassordFirstTime({ token, password });
    res.status(201).json({ success: true, ...reset });
  } catch (err) {
    res
      .status(err.statusCode || 500)
      .json({ success: false, message: err.message });
  }
};
