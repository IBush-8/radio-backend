const Post = require("../models/Post");
const VoiceReply = require("../models/VoiceReply");
const ApiError = require("../utils/ApiError");
const {createNotification} = require("./notification.service")

const createVoiceReply = async (userId, postId, replyData) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new ApiError(404, "Post not found.");
  }

  const voiceReply = await VoiceReply.create({
    post: postId,
    author: userId,
    audio: replyData.audio,
  });

  await Post.findByIdAndUpdate(postId, {
    $inc: {
      voiceRepliesCount: 1,
    },
  });

  return voiceReply;
};
const getVoiceReplies = async (postId, page = 1, limit = 20) => {
  page = Math.max(Number(page) || 1, 1);
  limit = Math.min(Math.max(Number(limit) || 20, 1), 50);

  const skip = (page - 1) * limit;
  const post = await Post.findById(postId);

  if (!post) {
    throw new ApiError(404, "Post not found.");
  }

  const voiceReplies = await VoiceReply.find({
    post: postId,
  })
    .populate("author", "displayName username avatar")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
  const totalReplies = await VoiceReply.countDocuments({
    post: postId,
  });
  await notificationService.createNotification({
    recipient: post.author,
    sender: userId,
    type: "VOICE_REPLY",
    post: post._id,
    voiceReply: voiceReply._id,
  });

  return {
    voiceReplies,
    page,
    limit,
    totalReplies,
    totalPages: Math.ceil(totalReplies / limit),
    hasNextPage: page * limit < totalReplies,
  };
};

module.exports = {
  createVoiceReply,
  getVoiceReplies,
};
