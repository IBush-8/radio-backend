const apiResponse = require("../utils/apiResponse");
const voiceReplyService = require("../services/voiceReply.service");

const createVoiceReply = async (req, res) => {
  const userId = req.user._id;
  const { postId } = req.params;
  const { page, limit } = req.query;

  const result = await voiceReplyService.createVoiceReply(
    userId,
    postId,
    req.body,
  );

  return apiResponse({
    res,
    statusCode: 201,
    message: "Voice reply created successfully.",
    data: result,
  });
};
const getVoiceReplies = async (req, res) => {
  const { postId } = req.params;
  const { page, limit } = req.query;

  const result = await voiceReplyService.getVoiceReplies(postId, page, limit);
  return apiResponse({
    res,
    statusCode: 200,
    message: "Voice replies fetched successfully.",
    data: result,
  });
};

module.exports = {
  createVoiceReply,
  getVoiceReplies,
};
