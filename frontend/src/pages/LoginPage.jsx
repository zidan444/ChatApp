// src/pages/LoginPage.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import {
  playKeyPressSound,
  playDialupSound,
  playBeepSound,
} from "../utils/retroAudio";
import RetroAuthLayout from "../components/auth/RetroAuthLayout";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [slowServer, setSlowServer] = useState(false);
  const [form, setForm] = useState({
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
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      navigate("/chats");
    }
  };

  return (
    <RetroAuthLayout windowTitle="DreamChat // Login.exe" mode="login">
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
          <span className="y2k-brand-tag">OS v3.84 // Pastel Edition</span>
        </div>
      </div>

      <h1 className="y2k-heading">Welcome Back!</h1>
      <p className="y2k-subheading">
        Sign in with your account to connect and start chatting.
      </p>

      <form className="y2k-form" onSubmit={handleSubmit}>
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
              placeholder="••••••••••••"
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
            SYSTEM ALERT: {error}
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
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <p className="y2k-switch-row">
        New to DreamChat?
        <Link
          to="/register"
          className="y2k-switch-link"
          onClick={() => playBeepSound(1000)}
        >
          Create an account
        </Link>
      </p>
    </RetroAuthLayout>
  );
};

export default LoginPage;
