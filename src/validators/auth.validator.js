const { body } = require("express-validator");

const registerValidator = [
    body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required.")
        .isLength({ min: 3, max: 30 })
        .withMessage("Username must be between 3 and 30 characters.")
        .matches(/^[a-zA-Z0-9_.]+$/)
        .withMessage("Username can only contain letters, numbers, underscores and dots."),

    body("displayName")
        .trim()
        .notEmpty()
        .withMessage("Display name is required.")
        .isLength({ min: 2, max: 50 })
        .withMessage("Display name must be between 2 and 50 characters."),

    body("email")
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage("Invalid email address."),

    body("password")
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters."),
];
const loginValidator = [
    body("email")
        .trim()
        .normalizeEmail()
        .notEmpty()
        .withMessage("Email is required.")
        .isEmail()
        .withMessage("Invalid email address."),

    body("password")
        .notEmpty()
        .withMessage("Password is required.")
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters."),
];

module.exports = {
    registerValidator,
    loginValidator
};