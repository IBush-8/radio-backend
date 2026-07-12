const Post = require("../models/Post");

const createPost = async (userId, postData) => {
  const post = await Post.create({
    author: userId,
    ...postData,
  });

  return post;
};

module.exports = {
  createPost,
};

