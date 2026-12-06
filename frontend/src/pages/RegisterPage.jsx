// src/pages/RegisterPage.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import {
  playKeyPressSound,
  playDialupSound,
  playBeepSound,
} from "../utils/retroAudio";
import RetroAuthLayout from "../components/auth/RetroAuthLayout";
import PixelAvatar from "../components/avatar/PixelAvatar";
import AvatarCreatorStudio from "../components/avatar/AvatarCreatorStudio";
import { randomizeAvatarConfig } from "../utils/avatarConfig";

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [slowServer, setSlowServer] = useState(false);
  const [showAvatarStudio, setShowAvatarStudio] = useState(false);
  const [avatarConfig, setAvatarConfig] = useState(() => randomizeAvatarConfig());
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (!loading) {
      setSlowServer(false);
      return;
    }
    const timer = setTimeout(() => setSlowServer(true), 3000);
    return () => clearTimeout(timer);
  }, [loading]);

  const handleChange = (e) => {
    playKeyPressSound();
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    playDialupSound();
    const result = await dispatch(registerUser({ ...form, avatarConfig }));
    if (registerUser.fulfilled.match(result)) {
      navigate("/chats");
    }
  };

  return (
    <RetroAuthLayout windowTitle="DreamChat // Register.exe" mode="register">
      <div className="y2k-brand-row">
        <div className="y2k-brand-badge" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 5H20V16H9L4 20V5Z"
              fill="#FFF0D6"
              stroke="#29233A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="10.5" r="1.4" fill="#29233A" />
            <circle cx="12.5" cy="10.5" r="1.4" fill="#29233A" />
            <circle cx="16" cy="10.5" r="1.4" fill="#29233A" />
          </svg>
        </div>
        <div className="y2k-brand-meta">
          <span className="y2k-brand-name">DREAMCHAT</span>
          <span className="y2k-brand-tag">OS v3.84 // New Account</span>
        </div>
      </div>

      <h1 className="y2k-heading">Create Account</h1>
      <p className="y2k-subheading">
        Customize your pixel character and join the conversation.
      </p>

      {/* Starter Pixel Avatar Preview + Studio Trigger */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "10px 12px",
          marginBottom: "16px",
          background: "#FFF0D6",
          border: "2px solid #29233A",
          borderRadius: "10px",
        }}
      >
        <PixelAvatar config={avatarConfig} size={54} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#29233A" }}>
            Your Pixel Avatar
          </div>
          <div style={{ fontSize: "10.5px", color: "#5C4F6E" }}>
            Build your custom character
          </div>
        </div>
        <button
          type="button"
          className="y2k-pw-toggle"
          style={{ position: "static", padding: "6px 10px" }}
          onClick={() => {
            playBeepSound(1050);
            setShowAvatarStudio(true);
          }}
        >
          Customize
        </button>
      </div>

      <form className="y2k-form" onSubmit={handleSubmit}>
        <div className="y2k-field">
          <label htmlFor="name">Display Name</label>
          <div className="y2k-input-wrap">
            <span className="y2k-input-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" stroke="#29233A" strokeWidth="2" />
                <path
                  d="M4 20C4 16.7 7.6 14 12 14C16.4 14 20 16.7 20 20"
                  stroke="#29233A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <input
              id="name"
              className="y2k-input"
              type="text"
              name="name"
              placeholder="CyberAgent_07"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="y2k-field">
          <label htmlFor="email">Email Address</label>
          <div className="y2k-input-wrap">
            <span className="y2k-input-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="#29233A"
                  strokeWidth="2"
                />
                <path
                  d="M4 7L12 13L20 7"
                  stroke="#29233A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <input
              id="email"
              className="y2k-input"
              type="email"
              name="email"
              placeholder="operator@retro.net"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="y2k-field">
          <label htmlFor="password">Password</label>
          <div className="y2k-input-wrap">
            <span className="y2k-input-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect
                  x="5"
                  y="11"
                  width="14"
                  height="10"
                  rx="2"
                  stroke="#29233A"
                  strokeWidth="2"
                />
                <path
                  d="M8 11V7C8 4.8 9.8 3 12 3C14.2 3 16 4.8 16 7V11"
                  stroke="#29233A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <input
              id="password"
              className="y2k-input y2k-input-password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="y2k-pw-toggle"
              onClick={() => {
                playBeepSound();
                setShowPassword(!showPassword);
              }}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "HIDE" : "SHOW"}
            </button>
          </div>
        </div>

        {error && (
          <div className="y2k-error-box" role="alert">
            REGISTRATION ALERT: {error}
          </div>
        )}

        {slowServer && loading && (
          <div
            style={{
              background: "#FFF0D6",
              border: "2px solid #29233A",
              borderRadius: "6px",
              padding: "8px 12px",
              fontSize: "11.5px",
              color: "#30283B",
            }}
          >
            Waking up server... first request can take ~30s on Render.
          </div>
        )}

        <button
          type="submit"
          className="y2k-submit-btn"
          disabled={loading}
          onClick={() => playBeepSound(1200)}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      <p className="y2k-switch-row">
        Already have an account?
        <Link
          to="/login"
          className="y2k-switch-link"
          onClick={() => playBeepSound(1000)}
        >
          Sign in here
        </Link>
      </p>

      {showAvatarStudio && (
        <AvatarCreatorStudio
          initialConfig={avatarConfig}
          onSave={({ avatarConfig: nextConfig }) => {
            setAvatarConfig(nextConfig);
            setShowAvatarStudio(false);
          }}
          onClose={() => setShowAvatarStudio(false)}
        />
      )}
    </RetroAuthLayout>
  );
};

export default RegisterPage;
