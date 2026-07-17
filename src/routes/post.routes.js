const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const validate = require("../middleware/validate");
const authMiddleware = require("../middleware/auth.middleware");
const likeController = require("../controllers/like.controller");
const postController = require("../controllers/post.controller");
const voiceReplyController = require("../controllers/voiceReply.controller");
const { createPostValidator ,updatePostValidator} = require("../validators/post.validator");
const {
  createVoiceReplyValidator,
} = require("../validators/voiceReply.validator");
const router = express.Router();

router.post(
  "/",
  authMiddleware,
  createPostValidator,
  validate,
  asyncHandler(postController.createPost),
);
router.get("/feed", authMiddleware, asyncHandler(postController.getFeed));
router.post(
  "/:postId/like",
  authMiddleware,
  asyncHandler(likeController.toggleLike),
);
router.post(
  "/:postId/voice-replies",
  authMiddleware,
  createVoiceReplyValidator,
  validate,
  asyncHandler(voiceReplyController.createVoiceReply),
);
router.get(
  "/:postId/voice-replies",authMiddleware,
  asyncHandler(voiceReplyController.getVoiceReplies)
);
router.patch(
  "/:id",
  authMiddleware,
  updatePostValidator,
  validate,
  asyncHandler(postController.updatePost)
);
router.delete(
  "/:id",
  authMiddleware,
  asyncHandler(postController.deletePost)
);
module.exports = router;
