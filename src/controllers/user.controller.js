const apiResponse = require("../utils/apiResponse");
const userService = require("../services/user.service");

const getMe = async (req, res) => {
  const result = await userService.getMe(req.user._id);

  return apiResponse({
    res,
    statusCode: 200,
    message: "Profile fetched successfully.",
    data: result,
  });
};
const getProfile = async (req, res) => {
  const { userId } = req.params;

  const result = await userService.getProfile(
    req.user._id,
    userId
  );

  return apiResponse({
    res,
    statusCode: 200,
    message: "Profile fetched successfully.",
    data: result,
  });
};
const getUserPosts = async (req, res) => {
  const { userId } = req.params;
  const { page, limit } = req.query;

  const result = await userService.getUserPosts(
    userId,
    page,
    limit
  );

  return apiResponse({
    res,
    statusCode: 200,
    message: "User posts fetched successfully.",
    data: result,
  });
};
const updateProfile = async (req, res) => {
  const result = await userService.updateProfile(
    req.user._id,
    req.body
  );

  return apiResponse({
    res,
    statusCode: 200,
    message: "Profile updated successfully.",
    data: result,
  });
};

module.exports = {
  getMe,
  getProfile,
  getUserPosts,
  updateProfile
};