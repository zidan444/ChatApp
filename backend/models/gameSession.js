import mongoose from "mongoose";

const gameSessionSchema = new mongoose.Schema(
  {
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
      index: true,
    },
    gameType: {
      type: String,
      enum: [
        "tic-tac-toe",
        "rock-paper-scissors",
        "truth-or-dare",
        "would-you-rather",
        "guess-the-emoji",
        "word-battle",
        "quick-quiz",
      ],
      required: true,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    opponent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    status: {
      type: String,
      enum: ["waiting", "active", "finished"],
      default: "active",
    },
    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    isDraw: {
      type: Boolean,
      default: false,
    },
    currentTurn: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    state: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  { timestamps: true }
);

const GameSession = mongoose.model("GameSession", gameSessionSchema);
export default GameSession;
