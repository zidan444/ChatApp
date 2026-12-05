import React, { useState, useEffect } from "react";
import ClassicalBustIllustration from "./ClassicalBustIllustration";
import { playBeepSound } from "../../utils/retroAudio";
import {
  startBackgroundMusic,
  pauseBackgroundMusic,
  setMusicVolume,
  switchTrack,
  getCurrentTrackName,
} from "../../utils/y2kMusicPlayer";

const CrescentMoon = ({ className = "" }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="moonGrad" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF0D6" />
        <stop offset="45%" stopColor="#F9D58C" />
        <stop offset="100%" stopColor="#F8C18D" />
      </linearGradient>
    </defs>
    <path
      d="M41.5 9.5C29.6 10.6 20.5 20.6 20.5 32.8C20.5 45.7 31 56.2 43.9 56.2C47.8 56.2 51.5 55.2 54.7 53.5C45.3 52.8 37.8 44.9 37.8 35.3C37.8 25.3 45.8 17.1 55.8 17C51.7 12.4 46.8 9.9 41.5 9.5Z"
      fill="url(#moonGrad)"
      stroke="#29233A"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

const StarIcon = ({ className = "", size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 2.2L14.85 8.2L21.4 9.05L16.6 13.6L17.8 20.1L12 16.95L6.2 20.1L7.4 13.6L2.6 9.05L9.15 8.2L12 2.2Z"
      fill="#F9D58C"
      stroke="#29233A"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const SparkleIcon = ({ className = "", size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4L8 0Z"
      fill="#FFFFFF"
      fillOpacity="0.92"
    />
  </svg>
);

const PixelHeartBubble = ({ className = "" }) => (
  <svg
    viewBox="0 0 76 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {/* Bubble dark pixel border */}
    <rect x="10" y="2" width="56" height="4" fill="#29233A" />
    <rect x="6" y="6" width="4" height="4" fill="#29233A" />
    <rect x="66" y="6" width="4" height="4" fill="#29233A" />
    <rect x="2" y="10" width="4" height="34" fill="#29233A" />
    <rect x="70" y="10" width="4" height="34" fill="#29233A" />
    <rect x="6" y="44" width="4" height="4" fill="#29233A" />
    <rect x="66" y="44" width="4" height="4" fill="#29233A" />
    <rect x="10" y="48" width="12" height="4" fill="#29233A" />
    <rect x="34" y="48" width="32" height="4" fill="#29233A" />
    {/* Tail */}
    <rect x="22" y="52" width="4" height="10" fill="#29233A" />
    <rect x="26" y="58" width="4" height="4" fill="#29233A" />
    <rect x="30" y="54" width="4" height="4" fill="#29233A" />
    <rect x="34" y="50" width="4" height="4" fill="#29233A" />

    {/* White bubble fill */}
    <rect x="10" y="6" width="56" height="42" fill="#FFFFFF" />
    <rect x="6" y="10" width="64" height="34" fill="#FFFFFF" />
    <rect x="26" y="48" width="8" height="8" fill="#FFFFFF" />
    <rect x="26" y="52" width="4" height="6" fill="#FFFFFF" />

    {/* Pink Pixel Heart */}
    <rect x="24" y="16" width="10" height="4" fill="#F48FB1" />
    <rect x="42" y="16" width="10" height="4" fill="#F48FB1" />
    <rect x="20" y="20" width="16" height="4" fill="#F48FB1" />
    <rect x="40" y="20" width="16" height="4" fill="#F48FB1" />
    <rect x="20" y="24" width="36" height="8" fill="#F48FB1" />
    <rect x="24" y="32" width="28" height="4" fill="#F48FB1" />
    <rect x="28" y="36" width="20" height="4" fill="#F48FB1" />
    <rect x="32" y="40" width="12" height="4" fill="#F48FB1" />
    <rect x="36" y="44" width="4" height="2" fill="#F48FB1" />
    {/* White heart shine */}
    <rect x="24" y="20" width="4" height="4" fill="#FFFFFF" />
    <rect x="24" y="24" width="2" height="4" fill="#FFFFFF" />
  </svg>
);

const PixelCassette = ({ trackName = "LO-FI MIX" }) => (
  <svg
    viewBox="0 0 120 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="y2k-cassette-svg"
    aria-hidden="true"
  >
    {/* Cassette body */}
    <rect x="4" y="4" width="112" height="64" rx="7" fill="#EBA5D5" stroke="#29233A" strokeWidth="2.4" />
    {/* Label sticker */}
    <rect x="12" y="12" width="96" height="36" rx="4" fill="#F9D58C" stroke="#29233A" strokeWidth="2" />
    {/* Label stripe */}
    <rect x="14" y="14" width="92" height="10" rx="2" fill="#FFF0D6" />
    <text x="60" y="22" textAnchor="middle" fill="#29233A" fontSize="7" fontFamily="'Space Mono', monospace" fontWeight="700">
      {trackName}
    </text>
    {/* Tape window */}
    <rect x="26" y="27" width="68" height="16" rx="8" fill="#A9CBF6" stroke="#29233A" strokeWidth="1.8" />
    {/* Left & right reels */}
    <circle cx="40" cy="35" r="5.5" fill="#FFF0D6" stroke="#29233A" strokeWidth="1.8" />
    <circle cx="40" cy="35" r="2" fill="#29233A" />
    <circle cx="80" cy="35" r="5.5" fill="#FFF0D6" stroke="#29233A" strokeWidth="1.8" />
    <circle cx="80" cy="35" r="2" fill="#29233A" />
    {/* Tape strip between reels */}
    <rect x="48" y="32" width="24" height="6" fill="#29233A" fillOpacity="0.75" />
    {/* Bottom trapezoid */}
    <path d="M28 68L34 53H86L92 68H28Z" fill="#D9C5FA" stroke="#29233A" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="42" cy="61" r="2.2" fill="#29233A" />
    <circle cx="78" cy="61" r="2.2" fill="#29233A" />
  </svg>
);

const RetroScene = ({ mode = "login" }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(72);
  const [trackName, setTrackName] = useState(() => getCurrentTrackName());
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    setMusicVolume(volume);
  }, [volume]);

  useEffect(() => {
    if (!isPlaying) {
      pauseBackgroundMusic();
      return;
    }

    const startedImmediately = startBackgroundMusic((pct) => setProgress(pct));

    // If browser autoplay policy blocks audio until first gesture, unlock on first interaction
    const unlockAudio = () => {
      if (isPlaying) {
        startBackgroundMusic((pct) => setProgress(pct));
      }
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };

    if (!startedImmediately) {
      window.addEventListener("pointerdown", unlockAudio, { once: true });
      window.addEventListener("keydown", unlockAudio, { once: true });
    }

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      pauseBackgroundMusic();
    };
  }, [isPlaying]);

  const handleTogglePlay = () => {
    playBeepSound(isPlaying ? 640 : 980);
    setIsPlaying((p) => !p);
  };

  const handleSwitchTrack = (dir) => {
    playBeepSound(dir > 0 ? 880 : 760);
    const nextName = switchTrack(dir);
    setTrackName(nextName);
  };

  const chatPrompt =
    mode === "register"
      ? "Pick an alias and join the pastel frequency!"
      : "Your friends are waiting in the lobby!";

  return (
    <div className="y2k-scene" aria-label="Retro Y2K desktop illustration">
      {/* Floating Celestial Elements */}
      <CrescentMoon className="y2k-moon y2k-float-slow" />
      <StarIcon className="y2k-star y2k-star-1 y2k-twinkle" size={22} />
      <StarIcon className="y2k-star y2k-star-2 y2k-twinkle-delay" size={18} />
      <StarIcon className="y2k-star y2k-star-3 y2k-twinkle" size={20} />
      <StarIcon className="y2k-star y2k-star-4 y2k-twinkle-delay" size={16} />

      <SparkleIcon className="y2k-sparkle y2k-sparkle-1 y2k-twinkle" size={14} />
      <SparkleIcon className="y2k-sparkle y2k-sparkle-2 y2k-twinkle-delay" size={11} />
      <SparkleIcon className="y2k-sparkle y2k-sparkle-3 y2k-twinkle" size={13} />

      {/* Pixel Heart Speech Bubble */}
      <PixelHeartBubble className="y2k-heart-bubble y2k-float-medium" />

      {/* Retro Music Player Window: Mood Booster */}
      <div className="y2k-window y2k-player-window">
        <div className="y2k-window-titlebar">
          <span className="y2k-window-title">Mood Booster</span>
          <div className="y2k-window-controls" aria-hidden="true">
            <span className="y2k-win-btn">_</span>
            <span className="y2k-win-btn">□</span>
            <span className="y2k-win-btn">×</span>
          </div>
        </div>
        <div className="y2k-player-body">
          <div className="y2k-cassette-stage">
            <span className="y2k-music-note y2k-note-1" aria-hidden="true">♪</span>
            <PixelCassette trackName={trackName} />
            <span className="y2k-music-note y2k-note-2" aria-hidden="true">♫</span>
          </div>

          <div className="y2k-progress-track" aria-hidden="true">
            <div
              className="y2k-progress-fill"
              style={{ width: `${Math.max(8, progress)}%` }}
            />
          </div>

          <div className="y2k-player-controls">
            <button
              type="button"
              className="y2k-media-btn"
              onClick={() => handleSwitchTrack(-1)}
              aria-label="Previous track"
            >
              |◀◀
            </button>
            <button
              type="button"
              className="y2k-media-btn y2k-media-play"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Pause music" : "Play music"}
            >
              {isPlaying ? "❚❚" : "▶"}
            </button>
            <button
              type="button"
              className="y2k-media-btn"
              onClick={() => handleSwitchTrack(1)}
              aria-label="Next track"
            >
              ▶▶|
            </button>
          </div>
        </div>
      </div>

      {/* Retro Chat Message Window */}
      <div className="y2k-window y2k-msg-window">
        <div className="y2k-window-titlebar">
          <span className="y2k-window-title">Lobby_Msg.exe</span>
          <div className="y2k-window-controls" aria-hidden="true">
            <span className="y2k-win-btn">×</span>
          </div>
        </div>
        <div className="y2k-msg-body">
          <div className="y2k-msg-screen">{chatPrompt}</div>
          <div className="y2k-msg-pill">Online • Ready</div>
        </div>
      </div>

      {/* Volume Control Widget */}
      <div className="y2k-volume-widget">
        <div className="y2k-speaker-circle" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M11 5L6 9H2V15H6L11 19V5Z"
              fill="#FFF0D6"
              stroke="#29233A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5"
              stroke="#29233A"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="y2k-volume-slider"
          aria-label="Decorative volume slider"
        />
      </div>

      {/* HERO CLASSICAL GREEK BUST */}
      <div className="y2k-bust-wrapper">
        <ClassicalBustIllustration className="y2k-bust-svg" />
      </div>
    </div>
  );
};

export default RetroScene;
