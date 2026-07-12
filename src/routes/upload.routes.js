const express = require("express");

const upload = require("../middleware/upload.middleware");
const authMiddleware = require("../middleware/auth.middleware");
const asyncHandler = require("../middleware/asyncHandler");
const uploadController = require("../controllers/upload.controller");

const router = express.Router();

router.post(
  "/:type",
  authMiddleware,
  upload.single("file"),
  asyncHandler(uploadController.uploadFile),
);

module.exports = router;
