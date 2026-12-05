import React from "react";
import RetroScene from "./RetroScene";
import "../../styles/y2kAuth.css";

/**
 * Shared Y2K pastel grid desktop layout for LoginPage and RegisterPage.
 */
const RetroAuthLayout = ({ windowTitle, mode = "login", children }) => {
  return (
    <div className="y2k-auth-page">
      <div className="y2k-auth-container">
        {/* LEFT COLUMN: Retro Desktop Auth Window */}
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

        {/* RIGHT COLUMN: Classical Statue & Y2K Desktop Widgets */}
        <RetroScene mode={mode} />
      </div>
    </div>
  );
};

export default RetroAuthLayout;
