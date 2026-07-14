const User = require("../models/User");
const Post = require("../models/Post");

const searchUsers = async (query, page = 1, limit = 10) => {
  page = Math.max(Number(page) || 1, 1);
  limit = Math.min(Math.max(Number(limit) || 10, 1), 50);

  const skip = (page - 1) * limit;

  const filter = {
    $or: [
      {
        username: {
          $regex: query,
          $options: "i",
        },
      },
      {
        displayName: {
          $regex: query,
          $options: "i",
        },
      },
    ],
  };

  const users = await User.find(filter)
    .select(
      "username displayName avatarUrl bio"
    )
    .skip(skip)
    .limit(limit);


  const totalUsers = await User.countDocuments(filter);

  return {
    users,
    page,
    limit,
    totalUsers,
    totalPages: Math.ceil(totalUsers / limit),
    hasNextPage: page * limit < totalUsers,
  };
};
const searchPosts = async (query, page = 1, limit = 10) => {
  page = Math.max(Number(page) || 1, 1);
  limit = Math.min(Math.max(Number(limit) || 10, 1), 50);

  const skip = (page - 1) * limit;

  const filter = {
    $or: [
      {
        caption: {
          $regex: query,
          $options: "i",
        },
      },
      {
        hashtags: {
          $regex: query,
          $options: "i",
        },
      },
      {
        category: {
          $regex: query,
          $options: "i",
        },
      },
    ],
  };

  const posts = await Post.find(filter)
    .populate(
      "author",
      "username displayName avatarUrl"
    )
    .sort({
      createdAt: -1,
    })
    .skip(skip)
    .limit(limit);


  const totalPosts = await Post.countDocuments(filter);

  return {
    posts,
    page,
    limit,
    totalPosts,
    totalPages: Math.ceil(totalPosts / limit),
    hasNextPage: page * limit < totalPosts,
  };
};

module.exports = {
  searchUsers,
  searchPosts
};