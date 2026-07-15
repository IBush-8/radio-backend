const Notification = require("../models/Notification");

const createNotification = async ({
  recipient,
  sender = null,
  type,
  post = null,
  voiceReply = null,
  data = {},
}) => {
  // جلوگیری از ارسال اعلان برای خود کاربر
  if (sender && sender.toString() === recipient.toString()) {
    return null;
  }

  const notification = await Notification.create({
    recipient,
    sender,
    type,
    post,
    voiceReply,
    data,
  });

  return notification;
};
const getNotifications = async (userId, page = 1, limit = 20) => {
  page = Math.max(Number(page) || 1, 1);
  limit = Math.min(Math.max(Number(limit) || 20, 1), 50);

  const skip = (page - 1) * limit;

  const notifications = await Notification.find({
    recipient: userId,
  })
    .populate("sender", "username displayName avatarUrl")
    .populate("post", "caption audio")
    .populate("voiceReply", "audio createdAt")
    .sort({
      createdAt: -1,
    })
    .skip(skip)
    .limit(limit);

  const [totalNotifications, unreadCount] = await Promise.all([
    Notification.countDocuments({
      recipient: userId,
    }),

    Notification.countDocuments({
      recipient: userId,
      isRead: false,
    }),
  ]);

  return {
    notifications,
    page,
    limit,
    totalNotifications,
    totalPages: Math.ceil(totalNotifications / limit),
    hasNextPage: page * limit < totalNotifications,
    unreadCount,
  };
};
const markAsRead = async (notificationId, userId) => {
  const notification = await Notification.findOneAndUpdate(
    {
      _id: notificationId,
      recipient: userId,
    },
    {
      isRead: true,
    },
    {
      new: true,
    },
  );

  return notification;
};
const markAllAsRead = async (userId) => {
  const result = await Notification.updateMany(
    {
      recipient: userId,
      isRead: false,
    },
    {
      $set: {
        isRead: true,
      },
    },
  );

  return result;
};

module.exports = {
  createNotification,
  getNotifications,
  markAsRead,
  markAllAsRead,
};
