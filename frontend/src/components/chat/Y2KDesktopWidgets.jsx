import React, { useState } from "react";
import ClassicalBustIllustration from "../auth/ClassicalBustIllustration";
import { playBeepSound } from "../../utils/retroAudio";

const MOODS = [
  { id: "vibing", label: "✨ Vibing" },
  { id: "chill", label: "🌙 Chill" },
  { id: "chatty", label: "💬 Chatty" },
  { id: "lofi", label: "🎧 Lo-Fi" },
];

const KAOMOJIS = [
  "(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧",
  "♡( ◡‿◡ )",
  "☆*:.｡.o(≧▽≦)o.｡.:*☆",
  "ʕ•ᴥ•ʔ",
  "(づ｡◕‿‿◕｡)づ",
  "♪(´ε｀ )",
];

const Y2K_TIPS = [
  "Click any user in Contacts.exe to start chatting!",
  "Hover over any message to drop a quick reaction.",
  "Create a group room with + New Group in Contacts.",
  "Try the Kaomoji Pad to send retro text stickers!",
];

export const Y2KDesktopDock = ({
  onNewGroup,
  onOpenPalette,
  onCycleWallpaper,
  onOpenProfile,
  onLogout,
}) => {
  return (
    <nav className="y2k-desktop-dock" aria-label="Desktop Shortcuts">
      <button
        type="button"
        className="y2k-dock-item"
        onClick={() => {
          playBeepSound(1000);
          onNewGroup();
        }}
        title="Create Group Chat"
      >
        <span className="y2k-dock-icon">👥</span>
        <span className="y2k-dock-label">Group.exe</span>
      </button>

      <button
        type="button"
        className="y2k-dock-item"
        onClick={() => {
          playBeepSound(1050);
          onOpenPalette();
        }}
        title="Color Theme"
      >
        <span className="y2k-dock-icon">🎨</span>
        <span className="y2k-dock-label">Theme.dll</span>
      </button>

      <button
        type="button"
        className="y2k-dock-item"
        onClick={onCycleWallpaper}
        title="Switch Chat Grid"
      >
        <span className="y2k-dock-icon">🖼️</span>
        <span className="y2k-dock-label">Grid.bmp</span>
      </button>

      <button
        type="button"
        className="y2k-dock-item"
        onClick={() => {
          playBeepSound(900);
          onOpenProfile();
        }}
        title="My Profile"
      >
        <span className="y2k-dock-icon">👤</span>
        <span className="y2k-dock-label">Profile</span>
      </button>

      <button
        type="button"
        className="y2k-dock-item y2k-dock-danger"
        onClick={() => {
          playBeepSound(500);
          onLogout();
        }}
        title="Sign Out"
      >
        <span className="y2k-dock-icon">🚪</span>
        <span className="y2k-dock-label">Exit</span>
      </button>
    </nav>
  );
};

export const Y2KChatWelcome = ({ onNewGroup }) => {
  return (
    <div className="y2k-chat-welcome">
      {/* Floating decorative stars & moon */}
      <svg
        className="y2k-welcome-moon"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M41.5 9.5C29.6 10.6 20.5 20.6 20.5 32.8C20.5 45.7 31 56.2 43.9 56.2C47.8 56.2 51.5 55.2 54.7 53.5C45.3 52.8 37.8 44.9 37.8 35.3C37.8 25.3 45.8 17.1 55.8 17C51.7 12.4 46.8 9.9 41.5 9.5Z"
          fill="#F9D58C"
          stroke="#29233A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      <div className="y2k-welcome-bust-card">
        <ClassicalBustIllustration className="y2k-welcome-bust-svg" />
      </div>

      <div className="y2k-welcome-dialog">
        <div className="y2k-welcome-dialog-bar">
          <span>Welcome_to_DreamChat.exe</span>
          <span>×</span>
        </div>
        <div className="y2k-welcome-dialog-body">
          <h2>Ready to Chat!</h2>
          <p>
            Select anyone from <strong>Contacts.exe</strong> on the left to open
            a conversation, or spin up a group room.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              playBeepSound(1100);
              onNewGroup();
            }}
          >
            + Start a Group Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export const Y2KRightWidgets = ({
  user,
  onlineCount,
  selectedChat,
  onInsertKaomoji,
}) => {
  const [mood, setMood] = useState("vibing");
  const [tipIndex, setTipIndex] = useState(0);

  return (
    <aside className="y2k-widgets-rail" aria-label="Desktop Widgets">
      {/* Widget 1: My Vibe Status Window */}
      <div className="hud-card y2k-side-widget">
        <div className="y2k-mini-titlebar">
          <span>My_Vibe.exe</span>
          <span className="y2k-mini-dots">_ ×</span>
        </div>
        <div className="y2k-mini-body">
          <div className="y2k-vibe-user">
            <div className="y2k-vibe-avatar">
              {user?.avatar ? (
                <img src={user.avatar} alt={user?.name} />
              ) : (
                <span>{user?.name?.charAt(0)?.toUpperCase() || "U"}</span>
              )}
            </div>
            <div className="y2k-vibe-meta">
              <strong>{user?.name || "Dreamer"}</strong>
              <span className="y2k-online-pill">● {onlineCount} Online</span>
            </div>
          </div>

          <div className="y2k-mood-grid">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`y2k-mood-btn ${mood === m.id ? "active" : ""}`}
                onClick={() => {
                  playBeepSound(950);
                  setMood(m.id);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Widget 2: Illustrated Pixel Companion & Tips */}
      <div className="hud-card y2k-side-widget">
        <div className="y2k-mini-titlebar">
          <span>Pixel_Buddy.bmp</span>
          <span className="y2k-mini-dots">_ ×</span>
        </div>
        <div className="y2k-mini-body y2k-buddy-body">
          <div className="y2k-buddy-frame">
            <ClassicalBustIllustration className="y2k-buddy-svg" />
          </div>
          <p className="y2k-buddy-tip">{Y2K_TIPS[tipIndex]}</p>
          <button
            type="button"
            className="y2k-next-tip-btn"
            onClick={() => {
              playBeepSound(1050);
              setTipIndex((i) => (i + 1) % Y2K_TIPS.length);
            }}
          >
            Next Tip ▸
          </button>
        </div>
      </div>

      {/* Widget 3: Kaomoji Sticker Pad */}
      <div className="hud-card y2k-side-widget">
        <div className="y2k-mini-titlebar">
          <span>Kaomoji_Pad.exe</span>
          <span className="y2k-mini-dots">_ ×</span>
        </div>
        <div className="y2k-mini-body">
          <div className="y2k-kaomoji-grid">
            {KAOMOJIS.map((k) => (
              <button
                key={k}
                type="button"
                className="y2k-kaomoji-btn"
                disabled={!selectedChat}
                title={
                  selectedChat
                    ? "Insert kaomoji into message"
                    : "Open a chat first"
                }
                onClick={() => {
                  playBeepSound(1150);
                  onInsertKaomoji(k);
                }}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
