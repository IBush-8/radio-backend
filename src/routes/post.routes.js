const express = require('express');
const asyncHandler = require("../middleware/asyncHandler");
const validate = require("../middleware/validate");
const authMiddleware = require("../middleware/auth.middleware");
const postController =require("../controllers/post.controller")
const {createPostValidator} = require("../validators/post.validator")
const router = express.Router()

router.post(
  "/",
  authMiddleware,
  createPostValidator,
  validate,
  asyncHandler(postController.createPost)
);
module.exports =router