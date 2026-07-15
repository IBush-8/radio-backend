const Post = require("../models/Post");
const Like = require("../models/Like");
const ApiError = require("../utils/ApiError");
const notificationService = require("./notification.service");

const toggleLike = async (userId, postId) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new ApiError(404, "Post not found.");
  }

  const isLike = await Like.findOne({
    user: userId,
    post: postId,
  });

  if (isLike) {
    await isLike.deleteOne();

    await Post.findByIdAndUpdate(postId, {
      $inc: {
        likesCount: -1,
      },
    });

    return {
      liked: false,
    };
  }

  await Like.create({
    user: userId,
    post: postId,
  });

  await Post.findByIdAndUpdate(postId, {
    $inc: {
      likesCount: 1,
    },
  });

await notificationService.createNotification({
  recipient: post.author,
  sender: userId,
  type: "LIKE",
  post: post._id,
});


  return {
    liked: true,
  };
};

module.exports = {
  toggleLike,
};
