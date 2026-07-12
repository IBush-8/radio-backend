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

module.exports = {
  createPost,
  getFeed
};
