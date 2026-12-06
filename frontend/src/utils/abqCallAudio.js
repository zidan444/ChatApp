// src/utils/abqCallAudio.js
// Plays the custom outgoing voice-call audio track from frontend/public

import { getSoundEnabled } from "./retroAudio";

const VOICE_CALL_TRACK_SRC = "/jesse-pinkman-ringtone.mp3";

let activeAudio = null;
let fallbackTimer = null;

export const stopAbqCallIntro = () => {
  if (fallbackTimer) {
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }

  if (activeAudio) {
    try {
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // ignore cleanup errors
    }
    activeAudio = null;
  }
};

export const playAbqCallIntro = ({ onEnded } = {}) => {
  stopAbqCallIntro();

  if (!getSoundEnabled()) {
    return false;
  }

  try {
    const audio = new Audio(VOICE_CALL_TRACK_SRC);
    audio.preload = "auto";
    audio.loop = false;
    audio.volume = 0.9;
    activeAudio = audio;

    const finish = () => {
      if (activeAudio === audio) {
        stopAbqCallIntro();
        if (onEnded) onEnded();
      }
    };

    audio.onended = finish;
    audio.onerror = () => {
      if (activeAudio === audio) {
        stopAbqCallIntro();
        fallbackTimer = setTimeout(() => {
          if (onEnded) onEnded();
        }, 2500);
      }
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Respect browser autoplay permissions gracefully
        if (activeAudio === audio) {
          stopAbqCallIntro();
          fallbackTimer = setTimeout(() => {
            if (onEnded) onEnded();
          }, 2500);
        }
      });
    }

    return true;
  } catch {
    return false;
  }
};
