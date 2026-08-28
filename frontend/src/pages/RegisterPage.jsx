// src/pages/RegisterPage.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import { playKeyPressSound, playDialupSound, playBeepSound } from "../utils/retroAudio";

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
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
    const result = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(result)) {
      navigate("/chats");
    }
  };

  return (
    <div className="auth-page crt-scanlines">
      <div className="auth-card">
        {/* LEFT: Operator Dossier Form */}
        <div className="auth-left">
          <div className="auth-logo-row">
            <div className="auth-logo-bubble">
              <span className="text-cyan font-pixel">⚙</span>
            </div>
            <span className="auth-logo-text">RETRO-CHAT // REGISTER</span>
          </div>

          <h1 className="auth-title crt-glow">NEW OPERATOR DOSSIER</h1>
          <p className="auth-subtitle">Initialize your identity on the network</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="name">Operator Alias (Name)</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon">🏷️</span>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="CyberAgent_07"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="email">Comms Address (Email)</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon">✉️</span>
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
                <span className="auth-input-icon">🔒</span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create strong cipher"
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
                ⚠ REGISTRATION FAILURE: {error}
              </div>
            )}

            <button
              type="submit"
              className="auth-primary-btn"
              disabled={loading}
              onClick={() => playBeepSound(1200)}
            >
              {loading ? "[ GENERATING KEYS... ]" : "[ REGISTER IDENTITY ➤ ]"}
            </button>
          </form>

          <p className="auth-switch-text">
            EXISTING OPERATOR?{" "}
            <Link to="/login" onClick={() => playBeepSound(1000)}>
              SIGN IN TO TERMINAL
            </Link>
          </p>
        </div>

        {/* RIGHT: Terminal Protocol Stats */}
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
              <span>REGISTRATION PROTOCOL</span>
              <span className="text-amber">[CLEARANCE LEVEL: 01]</span>
            </div>

            <div className="terminal-logs crt-flicker">
              <p>{`> ENCRYPTED KEYGEN ENGINE: ONLINE`}</p>
              <p>{`> ASSIGNING NEURAL ADAPTER...`}</p>
              <p>{`> ALLOCATING CHAT STORAGE MEMORY...`}</p>
              <br/>
              <p className="text-cyan">{`[OPERATOR PRIVILEGES]`}</p>
              <p>{`✔ P2P Instant Messaging`}</p>
              <p>{`✔ Group Direct Calls & Audio`}</p>
              <p>{`✔ Encrypted File Transfers`}</p>
              <p>{`✔ Retro CRT Display Customization`}</p>
              <br/>
              <p className="text-green">{`> WAITING FOR REGISTRATION DATA... ▌`}</p>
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
            <span>ENCRYPTION: SH-512</span>
            <span className="text-cyan">NODE 0x9F</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
