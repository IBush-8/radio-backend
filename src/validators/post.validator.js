const { body } = require("express-validator");
const CATEGORIES = require("../constants/categories");


const createPostValidator = [
  body("audio.url")
    .notEmpty()
    .withMessage("Audio URL is required.")
    .isString()
    .withMessage("Audio URL must be a string."),

  body("audio.duration")
    .notEmpty()
    .withMessage("Audio duration is required.")
    .isFloat({ gt: 0 })
    .withMessage("Audio duration must be greater than 0."),

  body("audio.size")
    .notEmpty()
    .withMessage("Audio size is required.")
    .isInt({ gt: 0 })
    .withMessage("Audio size must be greater than 0."),

  body("image.url")
    .optional()
    .isString()
    .withMessage("Image URL must be a string."),

  body("caption")
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage("Caption cannot exceed 300 characters."),

  body("hashtags")
    .optional()
    .isArray({ max: 2 })
    .withMessage("Maximum 2 hashtags are allowed."),

  body("hashtags.*")
    .optional()
    .isString()
    .withMessage("Each hashtag must be a string.")
    .trim()
    .isLength({ min: 1, max: 30 })
    .withMessage("Each hashtag must be between 1 and 30 characters."),

  body("category")
    .notEmpty()
    .withMessage("Category is required.")
    .isIn(CATEGORIES)
    .withMessage("Invalid category."),
];
const updatePostValidator = [
  body("caption")
    .optional()
    .isString()
    .trim()
    .isLength({ max: 300 })
    .withMessage("Caption must not exceed 300 characters."),

  body("imageUrl")
    .optional()
    .isString()
    .trim()
    .withMessage("Image URL must be a string."),
];

module.exports = {
  createPostValidator,
  updatePostValidator
};