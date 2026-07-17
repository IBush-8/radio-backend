const savedPostService = require("../services/savedPost.service");

const toggleSavedPost = async (req, res) => {
  const result = await savedPostService.toggleSavedPost(
    req.user._id,
    req.params.postId
  );

  res.status(200).json({
    success: true,
    data: result,
  });
};
const getSavedPosts = async (req, res) => {
  const result =
    await savedPostService.getSavedPosts(
      req.user._id,
      req.query.page,
      req.query.limit
    );

  res.status(200).json({
    success: true,
    data: result,
  });
};
module.exports = {
  toggleSavedPost,
  getSavedPosts,
};