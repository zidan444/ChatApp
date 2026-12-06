import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
    },
    content: { type: String, trim: true },
    attachments: [{ url: String, filename: String }],
    messageType: {
      type: String,
      enum: ["text", "game", "daily-question"],
      default: "text",
    },
    gameSession: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "GameSession",
      default: null,
    },
    meta: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);
export default Message;
