const apiResponse = require("../utils/apiResponse");
const postServices = require("../services/post.service");
const createPost = async (req, res) => {
  const userId = req.user._id;
  const postData = req.body;
  const result = await postServices.createPost(userId, postData);

  return apiResponse({
    res,
    statusCode: 201,
    message: "Post created successfully",
    data: result,
  });
};
const getFeed = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  const result = await postServices.getFeed(page, limit);

  return apiResponse({
    res,
    statusCode: 200,
    message: "Feed fetched successfully.",
    data: result,
  });
};
const updatePost = async (req, res) => {
  const post = await postService.updatePost(
    req.params.id,
    req.user._id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "Post updated successfully.",
    data: post,
  });
};
const deletePost = async (req, res) => {
  await postServices.deletePost(
    req.params.id,
    req.user._id
  );

  res.status(200).json({
    success: true,
    message: "Post deleted successfully.",
  });
};
module.exports = {
  createPost,
  getFeed,
  updatePost,
  deletePost
};
