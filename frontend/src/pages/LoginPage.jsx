// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import { playKeyPressSound, playDialupSound, playBeepSound } from "../utils/retroAudio";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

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
    <div className="auth-page crt-scanlines">
      <div className="auth-card">
        {/* LEFT: Cyber Access Form */}
        <div className="auth-left">
          <div className="auth-logo-row">
            <div className="auth-logo-bubble">
              <span className="text-cyan font-pixel">⚙</span>
            </div>
            <span className="auth-logo-text">RETRO-CHAT // v3.84</span>
          </div>

          <h1 className="auth-title crt-glow">ACCESS TERMINAL</h1>
          <p className="auth-subtitle">Enter operator credentials to verify handshake</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="email">Operator ID (Email)</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon">👤</span>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="operator@retro.net"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="password">Security Cipher (Password)</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon">🔑</span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => {
                    playBeepSound();
                    setShowPassword(!showPassword);
                  }}
                  style={{
                    position: "absolute",
                    right: "12px",
                    background: "none",
                    border: "none",
                    color: "var(--cyan)",
                    cursor: "pointer",
                    fontFamily: "var(--font-mono)",
                    fontSize: "12px"
                  }}
                >
                  {showPassword ? "[HIDE]" : "[SHOW]"}
                </button>
              </div>
            </div>

            {error && (
              <div style={{
                background: "rgba(255, 0, 85, 0.15)",
                border: "1px solid var(--magenta)",
                color: "var(--magenta)",
                padding: "10px",
                fontFamily: "var(--font-mono)",
                fontSize: "12px"
              }}>
                ⚠ SYSTEM ALERT: {error}
              </div>
            )}

            <button
              type="submit"
              className="auth-primary-btn"
              disabled={loading}
              onClick={() => playBeepSound(1200)}
            >
              {loading ? "[ AUTHENTICATING... ]" : "[ INITIALIZE HANDSHAKE ➤ ]"}
            </button>
          </form>

          <p className="auth-switch-text">
            UNREGISTERED NODE?{" "}
            <Link to="/register" onClick={() => playBeepSound(1000)}>
              CREATE OPERATOR ACCOUNT
            </Link>
          </p>
        </div>

        {/* RIGHT: Live Cyber Terminal Console */}
        <div className="auth-right">
          <div>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "14px",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--cyan)"
            }}>
              <span>SYS_MONITOR // PORT:8080</span>
              <span className="text-green">[ONLINE]</span>
            </div>

            <div className="terminal-logs crt-flicker">
              <p>{`> RETRO-CHAT KERNEL v3.84 BOOTED`}</p>
              <p>{`> RSA-4096 ENCRYPTION LAYER: ACTIVE`}</p>
              <p>{`> SOCKET CLUSTER: SECURE LINK`}</p>
              <p>{`> WAITING FOR USER INPUT...`}</p>
              <br/>
              <p className="text-amber">{`[DIAGNOSTICS]`}</p>
              <p>{`• LATENCY: 12ms`}</p>
              <p>{`• PROTOCOL: WSS://TLS-1.3`}</p>
              <p>{`• BUFFER: 56 KB/S OK`}</p>
              <br/>
              <p className="text-green">{`> STATUS: READY FOR OPERATOR LOGIN ▌`}</p>
            </div>
          </div>

          <div style={{
            marginTop: "20px",
            padding: "12px",
            border: "1px solid var(--panel-border)",
            background: "rgba(0, 243, 255, 0.04)",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "var(--text-muted)",
            display: "flex",
            justifyContent: "space-between"
          }}>
            <span>SECURITY LEVEL: 04</span>
            <span className="text-cyan">CYBER-CHAT INC.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
