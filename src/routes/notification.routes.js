const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const asyncHandler = require("../middleware/asyncHandler");
const validate = require("../middleware/validate");
const notificationController = require("../controllers/notification.controller");
const router = express.Router();

router.get(
  "/",
  authMiddleware,
  asyncHandler(notificationController.getNotifications),
);
router.patch(
  "/:id/read",
  authMiddleware,
  asyncHandler(notificationController.markAsRead),
);
router.patch(
  "/read-all",
  authMiddleware,
  asyncHandler(notificationController.markAllAsRead),
);
module.exports = router;
