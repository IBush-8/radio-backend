const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const voiceReplySchema = new Schema(
  {
    post: {
      type: Schema.Types.ObjectId,
      ref: "Post",
      required: true,
      index: true,
    },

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
  },
  {
    timestamps: true,
  },
);

voiceReplySchema.index({ post: 1, createdAt: -1 });

module.exports = mongoose.model("VoiceReply", voiceReplySchema);
