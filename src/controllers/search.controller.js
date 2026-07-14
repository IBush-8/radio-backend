const searchService = require("../services/search.service");

const searchUsers = async (req, res) => {
  const { q, page, limit } = req.query;

  const users = await searchService.searchUsers(
    q,
    page,
    limit
  );

  res.status(200).json({
    success: true,
    data: users,
  });
};
const searchPosts = async (req, res) => {
  const { q, page, limit } = req.query;

  const posts = await searchService.searchPosts(q, page, limit);

  res.status(200).json({
    success: true,
    data: posts,
  });
};

module.exports = {
  searchUsers,
  searchPosts,
};
