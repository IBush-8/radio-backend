const { body } = require("express-validator");

const createVoiceReplyValidator = [
  body("audio.url")
    .notEmpty()
    .withMessage("Audio URL is required.")
    .isString()
    .withMessage("Audio URL must be a string."),

  body("audio.duration")
    .notEmpty()
    .withMessage("Audio duration is required.")
    .isNumeric()
    .withMessage("Audio duration must be a number.")
    .isFloat({ min: 1, max: 30 })
    .withMessage("Voice reply must be between 1 and 30 seconds."),

  body("audio.size")
    .notEmpty()
    .withMessage("Audio size is required.")
    .isNumeric()
    .withMessage("Audio size must be a number.")
    .isFloat({ min: 1 }),

];

module.exports = {
  createVoiceReplyValidator,
};