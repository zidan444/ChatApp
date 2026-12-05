import React from "react";
import RetroScene from "./RetroScene";
import RegisterScene from "./RegisterScene";
import "../../styles/y2kAuth.css";

/**
 * Shared Y2K pastel grid desktop layout for LoginPage and RegisterPage.
 * Login shows form on left + statue/music player on right.
 * Register mirrors the layout with its own CRT computer illustration & perk widgets on left.
 */
const RetroAuthLayout = ({ windowTitle, mode = "login", children }) => {
  const isRegister = mode === "register";

  return (
    <div className="y2k-auth-page">
      <div className={`y2k-auth-container ${isRegister ? "y2k-container-register" : ""}`}>
        {isRegister ? (
          <>
            <RegisterScene />

            <section
              className="y2k-window y2k-auth-window y2k-auth-window-register"
              aria-label={windowTitle}
            >
              <div className="y2k-window-titlebar y2k-reg-titlebar">
                <span className="y2k-window-title">{windowTitle}</span>
                <div className="y2k-window-controls" aria-hidden="true">
                  <span className="y2k-win-btn">_</span>
                  <span className="y2k-win-btn">□</span>
                  <span className="y2k-win-btn">×</span>
                </div>
              </div>

              <div className="y2k-auth-body">{children}</div>
            </section>
          </>
        ) : (
          <>
            <section className="y2k-window y2k-auth-window" aria-label={windowTitle}>
              <div className="y2k-window-titlebar">
                <span className="y2k-window-title">{windowTitle}</span>
                <div className="y2k-window-controls" aria-hidden="true">
                  <span className="y2k-win-btn">_</span>
                  <span className="y2k-win-btn">□</span>
                  <span className="y2k-win-btn">×</span>
                </div>
              </div>

              <div className="y2k-auth-body">{children}</div>
            </section>

            <RetroScene mode={mode} />
          </>
        )}
      </div>
    </div>
  );
};

export default RetroAuthLayout;
