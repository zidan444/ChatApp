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
    <div className="profile-root crt-scanlines">
      <div className="profile-card hud-card">
        {/* Top Control Header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1.5px solid var(--cyan)",
          paddingBottom: "14px",
          marginBottom: "24px"
        }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              playBeepSound(800);
              navigate("/chats");
            }}
          >
            ← BACK TO TERMINAL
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
            DISCONNECT [LOGOUT]
          </button>
        </div>

        {/* Cyber Agent Header */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
          marginBottom: "28px"
        }}>
          <div style={{ position: "relative" }}>
            <div
              className="avatar-hex"
              style={{
                width: "84px",
                height: "84px",
                border: "2px solid var(--cyan)",
                boxShadow: "0 0 20px var(--cyan-glow)",
                background: "#04050a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontFamily: "var(--font-mono)",
                color: "var(--cyan)",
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
                background: "var(--cyan)",
                color: "#000",
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                fontWeight: 700,
                padding: "2px 6px",
                cursor: "pointer",
                boxShadow: "0 0 8px var(--cyan)"
              }}
            >
              📷 EDIT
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
            <h2 className="auth-title crt-glow" style={{ fontSize: "22px" }}>
              {form.name || "AGENT DOSSIER"}
            </h2>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--cyan)" }}>
              ID: {user?._id || "OPERATOR_01"} // SECURITY CLEARANCE: LEVEL 5
            </p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
              NEURAL SYNC: 99.8% // RSA-4096 CANAL SECURED
            </p>
          </div>
        </div>

        {/* Status Alerts */}
        {error && (
          <div style={{
            background: "rgba(255, 0, 85, 0.15)",
            border: "1px solid var(--magenta)",
            color: "var(--magenta)",
            padding: "10px 14px",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            marginBottom: "16px"
          }}>
            ⚠ DOSSIER ERROR: {error}
          </div>
        )}

        {successMsg && (
          <div style={{
            background: "rgba(57, 255, 20, 0.15)",
            border: "1px solid var(--green)",
            color: "var(--green)",
            padding: "10px 14px",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            marginBottom: "16px"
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
  );
};

export default ProfilePage;
