import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../config";
import PixelAvatar from "../avatar/PixelAvatar";
import PixelStatusIcon from "../social/PixelStatusIcon";
import { ACHIEVEMENT_META } from "../../utils/socialData";

const LeaderboardModal = ({ isOpen, onClose, token, currentUser }) => {
  const [tab, setTab] = useState("daily");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen || !token) return;
    let active = true;
    setLoading(true);
    axios
      .get(`${API_BASE_URL}/api/games/leaderboard`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (active) setData(res.data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isOpen, token]);

  if (!isOpen) return null;

  const list =
    tab === "daily"
      ? data?.dailyWinners || []
      : tab === "weekly"
      ? data?.weeklyChampions || []
      : data?.totalWins || [];

  const myAchievements = currentUser?.gameStats?.achievements || [];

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
            marginBottom: 8,
          }}
        >
          <div>
            <h3 className="modal-title" style={{ marginBottom: 2 }}>
              🏆 DreamArcade Leaderboard
            </h3>
            <p className="modal-subtitle">
              Playful bragging rights—just good vibes with friends
            </p>
          </div>
          <button type="button" className="ym-icon-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="ym-lb-tabs">
          {[
            { id: "daily", label: "Daily Winners" },
            { id: "weekly", label: "Weekly Champs" },
            { id: "alltime", label: "Total Wins & Friends" },
            { id: "achievements", label: "Fun Achievements" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`ym-lb-tab ${tab === t.id ? "active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ padding: 24, textAlign: "center", fontWeight: 700 }}>
            Loading scores...
          </div>
        ) : tab === "achievements" ? (
          <div className="ym-ach-grid">
            {Object.entries(ACHIEVEMENT_META).map(([key, meta]) => {
              const unlocked = myAchievements.includes(key);
              return (
                <div
                  key={key}
                  className={`ym-ach-card ${unlocked ? "unlocked" : "locked"}`}
                >
                  <div className="ym-ach-badge">{unlocked ? "★" : "🔒"}</div>
                  <div>
                    <div className="ym-ach-title">{meta.label}</div>
                    <div className="ym-ach-desc">{meta.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="ym-lb-list">
            {list.length === 0 ? (
              <div style={{ padding: 20, textAlign: "center" }}>
                Play a mini-game in any conversation to appear on the board!
              </div>
            ) : (
              list.map((entry, idx) => {
                const metric =
                  tab === "daily"
                    ? `${entry.dailyWins} today`
                    : tab === "weekly"
                    ? `${entry.weeklyWins} this wk`
                    : `${entry.wins} total wins`;
                const medal =
                  idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
                const isMe = entry._id === currentUser?._id;
                return (
                  <div
                    key={entry._id}
                    className={`ym-lb-row ${isMe ? "is-me" : ""}`}
                  >
                    <span className="ym-lb-rank">{medal}</span>
                    <PixelAvatar
                      config={entry.avatarConfig}
                      seed={entry._id || entry.name}
                      borderStyle={entry.avatarBorder}
                      size={36}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span className="ym-lb-name">{entry.name}</span>
                        <PixelStatusIcon icon={entry.statusIcon} size={13} />
                        {isMe && <span className="ym-arcade-pill">YOU</span>}
                      </div>
                      <div className="ym-lb-sub">
                        {entry.gamesPlayed} played • Best streak: {entry.bestStreak} •{" "}
                        {entry.achievements?.length || 0} achievements
                      </div>
                    </div>
                    <div className="ym-lb-score">{metric}</div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaderboardModal;
