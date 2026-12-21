import { body } from "express-validator";

export const createAdminValidator = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Full name is Required")
    .isLength({ min: 3 })
    .withMessage("Full name must be at least 3 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Use a valid email address"),
  body("phoneNumber")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required")
    .isLength({ min: 10 })
    .withMessage("Phone number can not be less than 10"),

  body("state").trim().notEmpty().withMessage("State is required"),
  body("lga").trim().notEmpty().withMessage("Local government areais required"),
];

export const resetPasswotrdValidator = [
  body("token").trim().notEmpty().withMessage("Token can't be empty"),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password can not be empty")
    .isLength({ min: 8 })
    .withMessage("PPassword can't be less than 8 characters"),
  body("confirmPassword")
    .custom((value, { req }) => value === req.body.password)
    .withMessage("Password does not match"),
];
