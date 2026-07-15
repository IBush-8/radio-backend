const notificationService = require("../services/notification.service");

const getNotifications = async (req, res) => {
  const { page, limit } = req.query;

  const data = await notificationService.getNotifications(
    req.user._id,
    page,
    limit,
  );

  res.status(200).json({
    success: true,
    data,
  });
};
const markAsRead = async (req, res) => {
  const notification = await notificationService.markAsRead(
    req.params.id,
    req.user._id,
  );

  if (!notification) {
    return res.status(404).json({
      success: false,
      message: "Notification not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Notification marked as read.",
    data: notification,
  });
};
const markAllAsRead = async (req, res) => {
  const result = await notificationService.markAllAsRead(req.user._id);

  res.status(200).json({
    success: true,
    message: "All notifications marked as read.",
    modifiedCount: result.modifiedCount,
  });
};
module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead
};
