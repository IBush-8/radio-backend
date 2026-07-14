const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const asyncHandler = require("../middleware/asyncHandler");
const followController = require("../controllers/follow.controller");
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
module.exports = router;
