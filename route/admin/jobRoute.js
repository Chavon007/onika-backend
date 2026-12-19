import express from "express";
import { fetchAllJobController } from "../../controller/admin/jobController.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { requireAdmin } from "../../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/jobs", authMiddleware, requireAdmin, fetchAllJobController);

export default router;
