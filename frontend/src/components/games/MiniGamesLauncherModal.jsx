import React, { useState } from "react";
import { MINI_GAMES } from "../../utils/socialData";

const MiniGamesLauncherModal = ({
  isOpen,
  onClose,
  onStartGame,
  onOpenLeaderboard,
}) => {
  const [todSpice, setTodSpice] = useState("classic");
  const [launching, setLaunching] = useState(null);

  if (!isOpen) return null;

  const handleLaunch = async (gameId) => {
    setLaunching(gameId);
    await onStartGame(
      gameId,
      gameId === "truth-or-dare" ? { spice: todSpice } : {}
    );
    setLaunching(null);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card ym-arcade-modal"
        style={{ maxWidth: 620, maxHeight: "88vh", overflowY: "auto" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            marginBottom: 8,
          }}
        >
          <div>
            <h3 className="modal-title" style={{ marginBottom: 2 }}>
              DreamArcade // Invite to Play
            </h3>
            <p className="modal-subtitle">
              Launch a live mini-game directly inside this conversation
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: 11, padding: "6px 10px" }}
              onClick={() => {
                onClose();
                onOpenLeaderboard();
              }}
            >
              🏆 Leaderboard
            </button>
            <button
              type="button"
              className="ym-icon-btn"
              onClick={onClose}
              aria-label="Close arcade launcher"
            >
              ×
            </button>
          </div>
        </div>

        {/* Truth or Dare Featured Hero */}
        <div className="ym-tod-launcher-hero">
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span className="ym-arcade-pill">FAN FAVORITE</span>
              <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>
                Vibe Mode:
              </span>
              {["chill", "classic", "chaotic"].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  className={`ym-spice-btn ${todSpice === sp ? "active" : ""}`}
                  onClick={() => setTodSpice(sp)}
                >
                  {sp}
                </button>
              ))}
            </div>
            <h4 style={{ margin: "2px 0 4px", fontSize: 17, fontWeight: 800 }}>
              Truth or Dare Studio
            </h4>
            <p style={{ margin: 0, fontSize: 12, opacity: 0.9 }}>
              Spin turns in chat, draw random prompts or write custom dares, and score chaotic points!
            </p>
          </div>
          <button
            type="button"
            className="btn-primary"
            style={{ whiteSpace: "nowrap" }}
            disabled={launching === "truth-or-dare"}
            onClick={() => handleLaunch("truth-or-dare")}
          >
            {launching === "truth-or-dare" ? "Starting..." : "Play Truth or Dare →"}
          </button>
        </div>

        {/* Remaining 6 Games Grid */}
        <div className="ym-arcade-grid">
          {MINI_GAMES.filter((g) => !g.featured).map((g) => (
            <button
              key={g.id}
              type="button"
              className="ym-arcade-card"
              disabled={Boolean(launching)}
              onClick={() => handleLaunch(g.id)}
            >
              <div
                className="ym-arcade-banner"
                style={{ background: g.accent }}
              >
                <span className="ym-arcade-pill">{g.badge}</span>
              </div>
              <div className="ym-arcade-card-body">
                <div className="ym-arcade-card-title">
                  {launching === g.id ? "Launching..." : g.name}
                </div>
                <div className="ym-arcade-card-desc">{g.short}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MiniGamesLauncherModal;
