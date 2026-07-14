const apiResponse = require("../utils/apiResponse");
const followService = require("../services/follow.service");

const toggleFollow = async (req, res) => {
  const followerId = req.user._id;
  const { userId } = req.params;

  const result = await followService.toggleFollow(
    followerId,
    userId
  );

  return apiResponse({
    res,
    statusCode: 200,
    message: result.tunedIn
      ? "User tuned in successfully."
      : "User tuned out successfully.",
    data: result,
  });
};
const getListeners = async (req, res) => {
  const { userId } = req.params;
  const { page, limit } = req.query;

  const result = await followService.getListeners(
    userId,
    page,
    limit
  );

  return apiResponse({
    res,
    statusCode: 200,
    message: "Listeners fetched successfully.",
    data: result,
  });
};
const getListening = async (req, res) => {
  const { userId } = req.params;
  const { page, limit } = req.query;

  const result = await followService.getListening(
    userId,
    page,
    limit
  );

  return apiResponse({
    res,
    statusCode: 200,
    message: "Listening fetched successfully.",
    data: result,
  });
};
module.exports = {
  toggleFollow,
  getListeners,
  getListening
};