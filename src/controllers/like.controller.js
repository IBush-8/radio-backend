const apiResponse = require("../utils/apiResponse");
const likeService = require("../services/like.service");

const toggleLike = async (req, res) => {
  const userId = req.user._id;
  const { postId } = req.params;

  const result = await likeService.toggleLike(userId, postId);

  return apiResponse({
    res,
    statusCode: 200,
    message: result.liked
      ? "Post liked successfully."
      : "Post unliked successfully.",
    data: result,
  });
};

module.exports = {
  toggleLike,
};