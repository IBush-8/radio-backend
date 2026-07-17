const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const asyncHandler = require("../middleware/asyncHandler");

const savedPostController = require("../controllers/savedPost.controller");

router.post(
  "/:postId",
  authMiddleware,
  asyncHandler(savedPostController.toggleSavedPost)
);

router.get(
  "/",
  authMiddleware,
  asyncHandler(savedPostController.getSavedPosts)
);

module.exports = router;