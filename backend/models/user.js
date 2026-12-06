import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatar: { type: String, default: "" },
    avatarConfig: { type: mongoose.Schema.Types.Mixed, default: null },
    statusMessage: { type: String, default: "Vibing on DreamChat", maxlength: 120 },
    avatarBorder: { type: String, default: "classic" },
    nameplate: { type: String, default: "classic" },
    profileBackground: { type: String, default: "lavender-sky" },
    badges: { type: [String], default: ["early-user", "convo-starter"] },
    lastSeen: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
