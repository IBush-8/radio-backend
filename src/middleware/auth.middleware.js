const User = require("../models/User");

const asyncHandler = require("./asyncHandler");

const ApiError = require("../utils/ApiError");

const { verifyToken } = require("../services/jwt.service");

const authMiddleware = asyncHandler(async (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new ApiError(401, "Unauthorized.");
  }

  const token = authHeader.split(" ")[1];

  const decoded = verifyToken(token);

  const user = await User.findById(decoded.userId).select("-password");
  if (!user || !user.isActive) {
    throw new ApiError(401, "Unauthorized.");
  }

  req.user = user;

  next();
});

module.exports = authMiddleware;
