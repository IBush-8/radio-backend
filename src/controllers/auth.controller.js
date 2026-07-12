const authService = require("../services/auth.service");
const apiResponse = require("../utils/apiResponse");

const register = async (req, res) => {
  const result = await authService.register(req.body);

  return apiResponse({
    res,
    statusCode: 201,
    message: "User registered successfully.",
    data: result,
  });
};
const login = async (req, res) => {
  const result = await authService.login(req.body);

  return apiResponse({
    res,
    statusCode: 200,
    message: "Login successful.",
    data: result,
  });
};
const getMe = async (req, res) => {
  return apiResponse({
    res,
    statusCode: 200,
    message: "User fetched successfully.",
    data: {
      user: req.user,
    },
  });
};
module.exports = {
  register,
  login,
  getMe,
};
