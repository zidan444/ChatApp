// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProfile, updateProfile, logout } from "../store/authSlice";
import { useNavigate } from "react-router-dom";
import { playBeepSound, playKeyPressSound } from "../utils/retroAudio";
import { useY2KTheme } from "../utils/useY2KTheme";
import PixelAvatar from "../components/avatar/PixelAvatar";
import AvatarCreatorStudio from "../components/avatar/AvatarCreatorStudio";
import {
  DEFAULT_AVATAR_CONFIG,
  PROFILE_BADGES,
  getDeterministicAvatarConfig,
} from "../utils/avatarConfig";
import { STATUS_PRESETS, PIXEL_STATUS_ICONS } from "../utils/socialData";
import PixelStatusIcon from "../components/social/PixelStatusIcon";
import "../styles/avatarStudio.css";

const PROFILE_BG_OPTIONS = [
  { id: "lavender-sky", label: "Lavender Sky" },
  { id: "pink-dream", label: "Pink Dream" },
  { id: "midnight-galaxy", label: "Midnight Galaxy" },
  { id: "sakura-garden", label: "Sakura Garden" },
  { id: "retro-grid", label: "Retro Grid" },
];

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useY2KTheme();
  const { user, loading, error, token } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    name: "",
    email: "",
    statusMessage: "Available for nonsense.",
    statusIcon: "sparkles",
    currentPassword: "",
    newPassword: "",
    avatarConfig: DEFAULT_AVATAR_CONFIG,
    avatarBorder: "classic",
    nameplate: "classic",
    profileBackground: "lavender-sky",
    badges: ["early-user", "convo-starter"],
    showFriendshipScore: true,
  });

  const [successMsg, setSuccessMsg] = useState("");
  const [showStudio, setShowStudio] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    if (!user) {
      dispatch(fetchProfile());
    } else {
      setForm((f) => ({
        ...f,
        name: user.name || "",
        email: user.email || "",
        statusMessage: user.statusMessage || "Available for nonsense.",
        statusIcon: user.statusIcon || "sparkles",
        avatarConfig:
          user.avatarConfig || getDeterministicAvatarConfig(user._id || user.name),
        avatarBorder: user.avatarBorder || "classic",
        nameplate: user.nameplate || "classic",
        profileBackground: user.profileBackground || "lavender-sky",
        badges:
          Array.isArray(user.badges) && user.badges.length > 0
            ? user.badges
            : ["early-user", "convo-starter"],
        showFriendshipScore: user.showFriendshipScore !== false,
      }));
    }
  }, [token, user, dispatch, navigate]);

  const handleChange = (e) => {
    playKeyPressSound();
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveAvatarStudio = async ({
    avatarConfig,
    avatarBorder,
    nameplate,
    badges,
  }) => {
    setSuccessMsg("");
    const updatedBadges = badges.includes("game-champion")
      ? badges
      : [...badges.slice(0, 2), "game-champion"];

    const payload = {
      name: form.name,
      email: form.email,
      statusMessage: form.statusMessage,
      statusIcon: form.statusIcon,
      avatarConfig,
      avatarBorder,
      nameplate,
      profileBackground: form.profileBackground,
      badges: updatedBadges,
      showFriendshipScore: form.showFriendshipScore,
    };

    const result = await dispatch(updateProfile(payload));
    if (updateProfile.fulfilled.match(result)) {
      setForm((f) => ({
        ...f,
        avatarConfig,
        avatarBorder,
        nameplate,
        badges: updatedBadges,
      }));
      setShowStudio(false);
      setSuccessMsg("Pixel avatar & decorations saved!");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    playBeepSound(1200);
    setSuccessMsg("");

    const payload = {
      name: form.name,
      email: form.email,
      statusMessage: form.statusMessage,
      statusIcon: form.statusIcon,
      avatarConfig: form.avatarConfig,
      avatarBorder: form.avatarBorder,
      nameplate: form.nameplate,
      profileBackground: form.profileBackground,
      badges: form.badges,
      showFriendshipScore: form.showFriendshipScore,
    };

    if (form.currentPassword && form.newPassword) {
      payload.currentPassword = form.currentPassword;
      payload.newPassword = form.newPassword;
    }

    const result = await dispatch(updateProfile(payload));

    if (updateProfile.fulfilled.match(result)) {
      setSuccessMsg("Profile updated successfully!");
      setForm((f) => ({
        ...f,
        currentPassword: "",
        newPassword: "",
      }));
    }
  };

  const nameplateClass =
    form.nameplate && form.nameplate !== "classic"
      ? `ym-nameplate-${form.nameplate}`
      : "";

  return (
    <div className={`profile-root ${isDark ? "profile-dark" : ""}`}>
      <div className="profile-card">
        {/* Y2K Window Title Bar */}
        <div className="profile-titlebar">
          <span className="profile-titlebar-text">
            DreamChat // Profile.exe
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              type="button"
              className="btn-secondary"
              style={{ padding: "3px 10px", fontSize: "11px" }}
              onClick={() => {
                playBeepSound(1050);
                toggleTheme();
              }}
            >
              {isDark ? "🌙 Night" : "☀️ Day"}
            </button>
            <div style={{ display: "flex", gap: "5px" }} aria-hidden="true">
              <span className="y2k-win-btn">_</span>
              <span className="y2k-win-btn">□</span>
              <span className="y2k-win-btn">×</span>
            </div>
          </div>
        </div>

        <div style={{ padding: "24px" }}>
          {/* Top Control Header */}
          <div className="profile-top-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                playBeepSound(800);
                navigate("/chats");
              }}
            >
              ← BACK TO CHATS
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={() => {
                playBeepSound(500);
                dispatch(logout());
                navigate("/login");
              }}
            >
              SIGN OUT
            </button>
          </div>

          {/* Rich Profile Showcase Header */}
          <div
            className="profile-hero-row"
            style={{
              padding: "16px",
              borderRadius: "12px",
              border: "2px solid currentColor",
              background:
                form.profileBackground === "pink-dream"
                  ? "linear-gradient(135deg, rgba(248,209,228,0.45), rgba(248,193,141,0.35))"
                  : form.profileBackground === "midnight-galaxy"
                  ? "linear-gradient(135deg, rgba(39,57,112,0.5), rgba(81,40,92,0.5))"
                  : form.profileBackground === "sakura-garden"
                  ? "linear-gradient(135deg, rgba(255,224,240,0.5), rgba(255,243,229,0.4))"
                  : "linear-gradient(135deg, rgba(213,201,250,0.4), rgba(245,197,226,0.35))",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
              <PixelAvatar
                config={form.avatarConfig}
                seed={user?._id || form.name}
                borderStyle={form.avatarBorder}
                size={96}
              />
              <button
                type="button"
                className="btn-primary"
                style={{ fontSize: "11px", padding: "6px 12px" }}
                onClick={() => {
                  playBeepSound(1100);
                  setShowStudio(true);
                }}
              >
                Customize Avatar
              </button>
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <h2
                  className={`profile-display-name ${nameplateClass}`}
                  style={{ display: "inline-block" }}
                >
                  {form.name || "User Profile"}
                </h2>
              </div>

              <p
                className="profile-id-line"
                style={{
                  marginTop: "6px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  flexWrap: "wrap",
                }}
              >
                <PixelStatusIcon icon={form.statusIcon} size={15} />
                <span>{form.statusMessage || "Available for nonsense."}</span>
              </p>

              <p className="profile-sub-line">
                DREAMCHAT ID: {user?._id || "USER_01"}
              </p>

              {/* Earned Badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "10px" }}>
                {(form.badges || []).map((bId) => {
                  const badge = PROFILE_BADGES.find((b) => b.id === bId);
                  if (!badge) return null;
                  return (
                    <span
                      key={badge.id}
                      style={{
                        fontSize: "10.5px",
                        fontWeight: 700,
                        padding: "3px 8px",
                        borderRadius: "999px",
                        border: "1.5px solid currentColor",
                        background: "rgba(255,255,255,0.28)",
                      }}
                    >
                      {badge.icon} {badge.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Status Alerts */}
          {error && (
            <div
              style={{
                background: "#FFE4EE",
                border: "2px solid #29233A",
                borderRadius: "6px",
                color: "#8E1A4A",
                padding: "10px 14px",
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                marginBottom: "16px",
                boxShadow: "3px 3px 0 #29233A",
              }}
            >
              ALERT: {error}
            </div>
          )}

          {successMsg && (
            <div
              style={{
                background: "#DDFBE8",
                border: "2px solid #29233A",
                borderRadius: "6px",
                color: "#15683D",
                padding: "10px 14px",
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                marginBottom: "16px",
                boxShadow: "3px 3px 0 #29233A",
              }}
            >
              ✓ {successMsg}
            </div>
          )}

          {/* Update Form */}
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="name">Display Name</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon">👤</span>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="statusMessage">Custom Status Message</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon" style={{ display: "inline-flex", alignItems: "center" }}>
                  <PixelStatusIcon icon={form.statusIcon} size={16} />
                </span>
                <input
                  id="statusMessage"
                  type="text"
                  name="statusMessage"
                  placeholder="Available for nonsense..."
                  maxLength={120}
                  value={form.statusMessage}
                  onChange={handleChange}
                />
              </div>

              {/* Quick Funny Status Presets */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "8px" }}>
                {STATUS_PRESETS.map((preset) => (
                  <button
                    key={preset.text}
                    type="button"
                    className={`btn-secondary ${
                      form.statusMessage === preset.text ? "btn-primary" : ""
                    }`}
                    style={{
                      padding: "4px 9px",
                      fontSize: "10.5px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                    }}
                    onClick={() => {
                      playBeepSound(980);
                      setForm((f) => ({
                        ...f,
                        statusMessage: preset.text,
                        statusIcon: preset.icon,
                      }));
                    }}
                  >
                    <PixelStatusIcon icon={preset.icon} size={12} />
                    <span>{preset.text}</span>
                  </button>
                ))}
              </div>

              {/* Pixel Status Icon Selector */}
              <div style={{ marginTop: "10px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, display: "block", marginBottom: "6px" }}>
                  Pixel Status Icon
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {PIXEL_STATUS_ICONS.map((ic) => (
                    <button
                      key={ic.id}
                      type="button"
                      title={ic.label}
                      className={`btn-secondary ${
                        form.statusIcon === ic.id ? "btn-primary" : ""
                      }`}
                      style={{
                        padding: "5px 9px",
                        fontSize: "10.5px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                      onClick={() => {
                        playBeepSound(1050);
                        setForm((f) => ({ ...f, statusIcon: ic.id }));
                      }}
                    >
                      <PixelStatusIcon icon={ic.id} size={14} />
                      <span>{ic.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="auth-field">
              <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={form.showFriendshipScore}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      showFriendshipScore: e.target.checked,
                    }))
                  }
                />
                <span>Show optional Friendship Levels &amp; progress bars in chats</span>
              </label>
            </div>

            <div className="auth-field">
              <label htmlFor="email">Email Address</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon">✉</span>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label>Profile Background</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {PROFILE_BG_OPTIONS.map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    className={`btn-secondary ${
                      form.profileBackground === bg.id ? "btn-primary" : ""
                    }`}
                    style={{ padding: "6px 11px", fontSize: "11px" }}
                    onClick={() => {
                      playBeepSound(980);
                      setForm((f) => ({ ...f, profileBackground: bg.id }));
                    }}
                  >
                    {bg.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                borderTop: "1px dashed var(--panel-border)",
                paddingTop: "16px",
                marginTop: "10px",
              }}
            >
              <p className="profile-section-label">
                Change Password (Optional)
              </p>

              <div className="profile-password-grid">
                <div className="auth-field">
                  <label htmlFor="currentPassword">Current Password</label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-icon">🔑</span>
                    <input
                      id="currentPassword"
                      type="password"
                      name="currentPassword"
                      placeholder="••••••••"
                      value={form.currentPassword}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="newPassword">New Password</label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-icon">🔒</span>
                    <input
                      id="newPassword"
                      type="password"
                      name="newPassword"
                      placeholder="••••••••"
                      value={form.newPassword}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: "24px", textAlign: "right" }}>
              <button
                type="submit"
                className="auth-primary-btn"
                disabled={loading}
                style={{ width: "auto", padding: "12px 28px" }}
              >
                {loading ? "Saving Profile..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Interactive Pixel Avatar Studio Modal */}
      {showStudio && (
        <AvatarCreatorStudio
          initialConfig={form.avatarConfig}
          initialBorder={form.avatarBorder}
          initialNameplate={form.nameplate}
          initialBadges={form.badges}
          saving={loading}
          onSave={handleSaveAvatarStudio}
          onClose={() => setShowStudio(false)}
        />
      )}
    </div>
  );
};

export default ProfilePage;
