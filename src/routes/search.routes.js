const router = require("express").Router();

const searchController = require("../controllers/search.controller");
const asyncHandler = require("../middleware/asyncHandler");
const authMiddleware = require("../middleware/auth.middleware");

router.get(
  "/users",
  authMiddleware,
  asyncHandler(searchController.searchUsers)
);

router.get(
  "/posts",
  authMiddleware,
  asyncHandler(searchController.searchPosts)
);

module.exports = router;