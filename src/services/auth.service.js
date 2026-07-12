const bcrypt = require("bcrypt");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const { generateToken } = require("./jwt.service");
const { check } = require("express-validator");

const register = async ({ username, displayName, email, password }) => {
  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    if (existingUser.email === email) {
      throw new ApiError(409, "Email already exists.");
    }

    throw new ApiError(409, "Username already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    username,
    displayName,
    email,
    password: hashedPassword,
  });

  const token = generateToken({
    userId: user._id,
  });

  const userObject = user.toObject();

  delete userObject.password;

  return {
    user: userObject,
    token,
  };
};
const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new ApiError(401, "Invalid email or password.");
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password.");
  }
  const payload = {
    userId: user._id,
  };

  const token = generateToken(payload);

  const userObject = user.toObject();

  delete userObject.password;

  return {
    user: userObject,
    token,
  };
};

module.exports = {
  register,
  login,
 
};
