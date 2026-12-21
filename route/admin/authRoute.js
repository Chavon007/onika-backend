import express from "express";
import {
  createAdminController,
  resetPaawordfirstTimeController,
} from "../../controller/admin/authController";
import { authMiddleware } from "../../middleware/authMiddleware";
import { validate } from "../../middleware/validation";
import {
  createAdminValidator,
  resetPasswotrdValidator,
} from "../../validation/admin/authValidation";
import { authLimiter } from "../../utliz/rateLimiter";
const router = express.Router();

router.post(
  "/create/admin",
  authMiddleware,
  createAdminValidator,
  validate,
  createAdminController,
);
router.patch(
  "/set-password",
  authLimiter,
  resetPasswotrdValidator,
  validate,
  resetPaawordfirstTimeController,
);

export default router;
