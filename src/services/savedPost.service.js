const SavedPost = require("../models/SavedPost");
const Post = require("../models/Post");
const ApiError = require("../utils/ApiError");


const toggleSavedPost = async (userId, postId) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new ApiError(404, "Post not found.");
  }

  const savedPost = await SavedPost.findOne({
    user: userId,
    post: postId,
  });

  if (savedPost) {
    await savedPost.deleteOne();

    return {
      saved: false,
    };
  }

  await SavedPost.create({
    user: userId,
    post: postId,
  });

  return {
    saved: true,
  };
};
const getSavedPosts = async (
  userId,
  page = 1,
  limit = 20
) => {
  page = Number(page);
  limit = Number(limit);

  const skip = (page - 1) * limit;

  const [savedPosts, totalSavedPosts] =
    await Promise.all([
      SavedPost.find({
        user: userId,
      })
        .populate({
          path: "post",
          populate: {
            path: "author",
            select:
              "username displayName avatarUrl",
          },
        })
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit),

      SavedPost.countDocuments({
        user: userId,
      }),
    ]);

  return {
    savedPosts,
    page,
    limit,
    totalSavedPosts,
    totalPages: Math.ceil(
      totalSavedPosts / limit
    ),
    hasNextPage:
      page * limit < totalSavedPosts,
  };
};

module.exports = {
  toggleSavedPost,
  getSavedPosts,
};