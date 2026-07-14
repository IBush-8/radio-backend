const { body } = require("express-validator");

const updateProfileValidator = [
  body("displayName")
    .optional()
    .isString()
    .withMessage("Display name must be a string.")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Display name must be between 2 and 50 characters."),

  body("username")
    .optional()
    .isString()
    .withMessage("Username must be a string.")
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage("Username must be between 3 and 30 characters.")
    .matches(/^[a-zA-Z0-9_.]+$/)
    .withMessage(
      "Username can only contain letters, numbers, underscores, and dots."
    ),

  body("avatarUrl")
    .optional()
    .isString()
    .withMessage("Avatar must be a string."),

  body("bio")
    .optional()
    .isString()
    .withMessage("Bio must be a string.")
    .trim()
    .isLength({ max: 160 })
    .withMessage("Bio cannot exceed 160 characters."),
];

module.exports = {
  updateProfileValidator,
};