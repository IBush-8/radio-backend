const mongoose = require("mongoose");
const CATEGORIES = require("../constants/categories");
const Schema = mongoose.Schema;

const PostSchema = new Schema(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    audio: {
      url: {
        type: String,
        required: true,
      },
      duration: {
        type: Number,
        required: true,
      },
      size: {
        type: Number,
        required: true,
      },
    },

    image: {
      url: {
        type: String,
        default: null,
      },
    },

    caption: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },

    hashtags: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],

    category: {
      type: String,
      enum: CATEGORIES,
      index: true,
      required: true,
    },

    likesCount: {
      type: Number,
      default: 0,
    },

    voiceRepliesCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Post", PostSchema);
