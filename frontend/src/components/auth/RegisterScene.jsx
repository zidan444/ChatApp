import React from "react";
import registerHeroImg from "../../assets/register-hero.jpg";

/**
 * Distinct Y2K desktop scene for the Sign Up (Register) page.
 * Features the pixel-art pastel CRT computer on a cloud + Welcome_Pack.txt window.
 */
const RegisterScene = () => {
  return (
    <div className="y2k-register-scene" aria-label="DreamChat Y2K Setup Illustration">
      {/* Main Framed Pixel Art Window */}
      <div className="y2k-window y2k-reg-art-window">
        <div className="y2k-window-titlebar y2k-reg-titlebar">
          <span className="y2k-window-title">DreamChat_Setup.bmp</span>
          <div className="y2k-window-controls" aria-hidden="true">
            <span className="y2k-win-btn">_</span>
            <span className="y2k-win-btn">□</span>
            <span className="y2k-win-btn">×</span>
          </div>
        </div>
        <div className="y2k-reg-art-frame">
          <img
            src={registerHeroImg}
            alt="Retro pastel Y2K computer on a cloud with floating floppy disks and pixel heart"
            className="y2k-reg-art-img"
          />
        </div>
      </div>

      {/* Floating Welcome Pack Notepad Window */}
      <div className="y2k-window y2k-perks-window y2k-float-slow">
        <div className="y2k-window-titlebar y2k-reg-titlebar">
          <span className="y2k-window-title">Welcome_Pack.txt</span>
          <div className="y2k-window-controls" aria-hidden="true">
            <span className="y2k-win-btn">×</span>
          </div>
        </div>
        <div className="y2k-perks-body">
          <div className="y2k-perk-row">
            <span className="y2k-perk-star">✦</span>
            <span>Chat with all registered users</span>
          </div>
          <div className="y2k-perk-row">
            <span className="y2k-perk-star">✦</span>
            <span>Switch Day &amp; Midnight themes</span>
          </div>
          <div className="y2k-perk-row">
            <span className="y2k-perk-star">✦</span>
            <span>Share images, files &amp; groups</span>
          </div>
        </div>
      </div>

      {/* Bottom Status Pill Widget */}
      <div className="y2k-reg-badge-pill y2k-float-medium">
        <span className="y2k-reg-dot" aria-hidden="true" />
        <span>New Account • Instant Access</span>
      </div>
    </div>
  );
};

export default RegisterScene;
