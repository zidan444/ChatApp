// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProfile, updateProfile, logout } from "../store/authSlice";
import { useNavigate } from "react-router-dom";
import { playBeepSound, playKeyPressSound } from "../utils/retroAudio";

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error, token } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    avatar: "",
  });

  const [successMsg, setSuccessMsg] = useState("");
  const [avatarPreview, setAvatarPreview] = useState(null);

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
        avatar: user.avatar || "",
      }));
      setAvatarPreview(user.avatar || null);
    }
  }, [token, user, dispatch, navigate]);

  const handleChange = (e) => {
    playKeyPressSound();
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    playBeepSound(1000);
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      setAvatarPreview(base64);
      setForm((f) => ({ ...f, avatar: base64 }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    playBeepSound(1200);
    setSuccessMsg("");

    const payload = {
      name: form.name,
      email: form.email,
      avatar: form.avatar,
    };

    if (form.currentPassword && form.newPassword) {
      payload.currentPassword = form.currentPassword;
      payload.newPassword = form.newPassword;
    }

    const result = await dispatch(updateProfile(payload));

    if (updateProfile.fulfilled.match(result)) {
      setSuccessMsg("OPERATOR DOSSIER UPDATED SUCCESSFULLY");
      setForm((f) => ({
        ...f,
        currentPassword: "",
        newPassword: "",
      }));
    }
  };

  const initials = (form.name || user?.name || "U")
    .trim()
    .split(" ")
    .map((n) => n[0]?.toUpperCase())
    .join("")
    .slice(0, 2);

  return (
    <div className="profile-root">
      <div className="profile-card">
        {/* Y2K Window Title Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 14px",
            background: "linear-gradient(90deg, #EBA5D5 0%, #C99BEF 55%, #A9CBF6 100%)",
            borderBottom: "2.5px solid #29233A",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-vt)",
              fontSize: "22px",
              fontWeight: 700,
              color: "#29233A",
            }}
          >
            DreamChat // Profile.exe
          </span>
          <div style={{ display: "flex", gap: "5px" }} aria-hidden="true">
            <span className="y2k-win-btn">_</span>
            <span className="y2k-win-btn">□</span>
            <span className="y2k-win-btn">×</span>
          </div>
        </div>

        <div style={{ padding: "24px" }}>
          {/* Top Control Header */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px dashed rgba(41, 35, 58, 0.25)",
            paddingBottom: "14px",
            marginBottom: "22px"
          }}>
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

          {/* Profile Header */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "22px",
            marginBottom: "24px"
          }}>
            <div style={{ position: "relative" }}>
              <div
                className="avatar-hex"
                style={{
                  width: "84px",
                  height: "84px",
                  border: "2.5px solid #29233A",
                  boxShadow: "3px 3px 0 #29233A",
                  background: "#FFF0D6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  color: "#29233A",
                  overflow: "hidden"
                }}
              >
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar Preview"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  initials
                )}
              </div>
              <label
                htmlFor="avatarUpload"
                style={{
                  position: "absolute",
                  bottom: "-6px",
                  right: "-6px",
                  background: "#F7C4DE",
                  border: "2px solid #29233A",
                  borderRadius: "6px",
                  color: "#29233A",
                  fontSize: "10px",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  padding: "2px 7px",
                  cursor: "pointer",
                  boxShadow: "2px 2px 0 #29233A"
                }}
              >
                EDIT
              </label>
              <input
                id="avatarUpload"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleAvatarChange}
              />
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-vt)", fontSize: "30px", color: "#29233A", margin: 0 }}>
                {form.name || "USER PROFILE"}
              </h2>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--cyan)", marginTop: "2px" }}>
                DREAMCHAT ID: {user?._id || "USER_01"}
              </p>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                PASTEL OS v3.84 // ACCOUNT SETTINGS
              </p>
            </div>
          </div>

          {/* Status Alerts */}
          {error && (
            <div style={{
              background: "#FFE4EE",
              border: "2px solid #29233A",
              borderRadius: "6px",
              color: "#8E1A4A",
              padding: "10px 14px",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              marginBottom: "16px",
              boxShadow: "3px 3px 0 #29233A"
            }}>
              ALERT: {error}
            </div>
          )}

          {successMsg && (
            <div style={{
              background: "#DDFBE8",
              border: "2px solid #29233A",
              borderRadius: "6px",
              color: "#15683D",
              padding: "10px 14px",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              marginBottom: "16px",
              boxShadow: "3px 3px 0 #29233A"
            }}>
              ✓ {successMsg}
            </div>
          )}

        {/* Update Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="name">OPERATOR ALIAS (NAME)</label>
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
            <label htmlFor="email">FREQUENCY ADDRESS (EMAIL)</label>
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

          <div style={{
            borderTop: "1px dashed var(--panel-border)",
            paddingTop: "16px",
            marginTop: "10px"
          }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--cyan)", marginBottom: "14px" }}>
              CHANGE SECURITY CIPHER (OPTIONAL)
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              <div className="auth-field">
                <label htmlFor="currentPassword">CURRENT CIPHER</label>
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
                <label htmlFor="newPassword">NEW CIPHER</label>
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
              {loading ? "SAVING DOSSIER..." : "SAVE DOSSIER DATA ➤"}
            </button>
          </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
