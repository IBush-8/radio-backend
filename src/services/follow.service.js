const Follow = require("../models/Follow");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const {createNotification} = require("./notification.service")

const toggleFollow = async (followerId, followingId) => {
  if (followerId.toString() === followingId.toString()) {
    throw new ApiError(400, "You cannot follow yourself.");
  }

  const user = await User.findById(followingId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const isFollowing = await Follow.findOne({
    follower: followerId,
    following: followingId,
  });

  if (isFollowing) {
    await isFollowing.deleteOne();

    await User.findByIdAndUpdate(followerId, {
      $inc: {
        followingCount: -1,
      },
    });

    await User.findByIdAndUpdate(followingId, {
      $inc: {
        followersCount: -1,
      },
    });

    return {
      tunedIn: false,
    };
  }

  await Follow.create({
    follower: followerId,
    following: followingId,
  });

  await User.findByIdAndUpdate(followerId, {
    $inc: {
      followingCount: 1,
    },
  });

  await User.findByIdAndUpdate(followingId, {
    $inc: {
      followersCount: 1,
    },
  });
    await notificationService.createNotification({
    recipient: targetUserId,
    sender: userId,
    type: "TUNE_IN",
  });

  return {
    tunedIn: true,
  };
};
const getListeners = async (userId, page = 1, limit = 20) => {
  page = Math.max(Number(page) || 1, 1);
  limit = Math.min(Math.max(Number(limit) || 20, 1), 50);

  const skip = (page - 1) * limit;
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const listeners = await Follow.find({
    following: userId,
  })
    .populate("follower", "username displayName avatar")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalListeners = await Follow.countDocuments({
    following: userId,
  });

  return {
    listeners,
    page,
    limit,
    totalListeners,
    totalPages: Math.ceil(totalListeners / limit),
    hasNextPage: page * limit < totalListeners,
  };
};
const getListening = async (userId, page = 1, limit = 20) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  page = Math.max(Number(page) || 1, 1);
  limit = Math.min(Math.max(Number(limit) || 20, 1), 50);

  const skip = (page - 1) * limit;

  const listening = await Follow.find({
    follower: userId,
  })
    .populate("following", "username displayName avatar")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalListening = await Follow.countDocuments({
    follower: userId,
  });


  return {
    listening,
    page,
    limit,
    totalListening,
    totalPages: Math.ceil(totalListening / limit),
    hasNextPage: page * limit < totalListening,
  };
};

module.exports = {
  toggleFollow,
  getListeners,
  getListening,
};
