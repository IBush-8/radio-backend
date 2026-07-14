const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const asyncHandler = require("../middleware/asyncHandler");
const validate = require("../middleware/validate");
const {updateProfileValidator} = require("../validators/user.validator")
const followController = require("../controllers/follow.controller");
const userController = require("../controllers/user.controller")
const router = express.Router();

router.post(
  "/:userId/tune-in",
  authMiddleware,
  asyncHandler(followController.toggleFollow),
);
router.get(
  "/:userId/listeners",
  authMiddleware,
  asyncHandler(followController.getListeners),
);
router.get(
  "/:userId/listening",
  authMiddleware,
  asyncHandler(followController.getListening),
);
router.get(
  "/me",
  authMiddleware,
  asyncHandler(userController.getMe)
);
router.get(
  "/:userId",
  authMiddleware,
  asyncHandler(userController.getProfile)
);
router.get(
  "/:userId/posts",
  authMiddleware,
  asyncHandler(userController.getUserPosts)
);
router.patch(
  "/me",
  authMiddleware,
  validate,
  updateProfileValidator,
  asyncHandler(userController.updateProfile)
);
module.exports = router;
