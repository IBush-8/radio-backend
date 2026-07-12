const express = require("express");

const authController = require("../controllers/auth.controller");

const asyncHandler = require("../middleware/asyncHandler");
const validate = require("../middleware/validate");
const authMiddleware = require("../middleware/auth.middleware");

const {
  registerValidator,
  loginValidator,
} = require("../validators/auth.validator");

const router = express.Router();

router.post(
  "/register",
  registerValidator,
  validate,
  asyncHandler(authController.register),
);

router.post(
  "/login",
  loginValidator,
  validate,
  asyncHandler(authController.login),
);

router.get("/me", authMiddleware, asyncHandler(authController.getMe));

module.exports = router;
