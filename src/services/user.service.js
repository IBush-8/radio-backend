const User = require("../models/User");
const Follow = require("../models/Follow");
const Post = require("../models/Post");
const ApiError = require("../utils/ApiError");

const getMe = async (userId) => {
  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user;
};
const getProfile = async (viewerId, userId) => {
  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const postsCount = await Post.countDocuments({
    author: userId,
  });

  const isTunedIn = await Follow.exists({
    follower: viewerId,
    following: userId,
  });

  return {
    ...user.toObject(),
    postsCount,
    isTunedIn: !!isTunedIn,
  };
};
const getUserPosts = async (userId, page = 1, limit = 10) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  page = Math.max(Number(page) || 1, 1);
  limit = Math.min(Math.max(Number(limit) || 10, 1), 50);

  const skip = (page - 1) * limit;

  const posts = await Post.find({
    author: userId,
  })
    .populate("author", "username displayName avatar")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalPosts = await Post.countDocuments({
    author: userId,
  });

  return {
    posts,
    page,
    limit,
    totalPosts,
    totalPages: Math.ceil(totalPosts / limit),
    hasNextPage: page * limit < totalPosts,
  };
};
const updateProfile = async (userId, data) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  if (data.username && data.username !== user.username) {
    const exists = await User.findOne({
      username: data.username,
    });

    if (exists) {
      throw new ApiError(409, "Username already exists.");
    }

    user.username = data.username;
  }

  if (data.displayName !== undefined) {
    user.displayName = data.displayName;
  }

  if (data.avatarUrl !== undefined) {
    user.avatarUrl = data.avatarUrl;
  }

  if (data.bio !== undefined) {
    user.bio = data.bio;
  }

  await user.save();

  return user;
};

module.exports = {
  getMe,
  getProfile,
  getUserPosts,
  updateProfile
};