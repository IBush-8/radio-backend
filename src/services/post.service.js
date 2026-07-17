const Post = require("../models/Post");
const Like = require("../models/Like");
const VoiceReply = require("../models/VoiceReply");
const Notification = require("../models/Notification");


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
const updatePost = async (postId, userId, body) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new ApiError(404, "Post not found.");
  }

  if (post.author.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "You are not allowed to edit this post."
    );
  }

  const updateData = {};

  if (body.caption !== undefined) {
    updateData.caption = body.caption;
  }

  if (body.imageUrl !== undefined) {
    updateData.imageUrl = body.imageUrl;
  }

  const updatedPost = await Post.findByIdAndUpdate(
    postId,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("author", "username displayName avatarUrl");

  return updatedPost;
};
const deletePost = async (postId, userId) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new ApiError(404, "Post not found.");
  }

  if (post.author.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "You are not allowed to delete this post."
    );
  }

  await Promise.all([
    Like.deleteMany({ post: postId }),

    VoiceReply.deleteMany({ post: postId }),

    Notification.deleteMany({ post: postId }),

    SavedPost.deleteMany({ post: postId }),
]);


  await post.deleteOne();

  return;
};
module.exports = {
  createPost,
  getFeed,
  updatePost,
  deletePost
};
