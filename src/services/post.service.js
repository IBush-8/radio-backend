const Post = require("../models/Post");
const createPost = async (userId, postData) => {
  const post = await Post.create({
    author: userId,
    ...postData,
  });

  return post;
};
const getFeed = async (page = 1, limit = 10) => {
  page = Math.max(Number(page) || 1, 1);
  limit = Math.min(Math.max(Number(limit) || 10, 1), 50);

  const skip = (page - 1) * limit;

  const posts = await Post.find()
    .populate("author", "displayName username avatar")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalPosts = await Post.countDocuments();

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
  createPost,
  getFeed,
};
