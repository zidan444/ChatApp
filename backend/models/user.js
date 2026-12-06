import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatar: { type: String, default: "" },
    avatarConfig: { type: mongoose.Schema.Types.Mixed, default: null },
    statusMessage: { type: String, default: "Available for nonsense.", maxlength: 120 },
    statusIcon: { type: String, default: "sparkles" },
    avatarBorder: { type: String, default: "classic" },
    nameplate: { type: String, default: "classic" },
    profileBackground: { type: String, default: "lavender-sky" },
    badges: { type: [String], default: ["early-user", "convo-starter"] },
    showFriendshipScore: { type: Boolean, default: true },
    gameStats: {
      wins: { type: Number, default: 0 },
      gamesPlayed: { type: Number, default: 0 },
      winStreak: { type: Number, default: 0 },
      bestStreak: { type: Number, default: 0 },
      dailyWins: { type: Number, default: 0 },
      dailyDate: { type: String, default: "" },
      weeklyWins: { type: Number, default: 0 },
      weeklyKey: { type: String, default: "" },
      achievements: { type: [String], default: [] },
    },
    lastSeen: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
