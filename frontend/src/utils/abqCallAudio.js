// src/utils/abqCallAudio.js
// Original Breaking Bad-inspired ABQ hip-hop outgoing call Easter egg
// Uses Web Speech API (spoken intro) + Web Audio API (synthesized boom-bap beat).

import { getSoundEnabled } from "./retroAudio";

const INTRO_LINES = [
  "Yo, yo, yo! Calling from the ABQ! Let's get this conversation started!",
  "Yo, yo, yo! Live from the ABQ! Pick up the line, let's talk!",
];

let beatCtx = null;
let beatMasterGain = null;
let beatInterval = null;
let autoStopTimer = null;
let activeUtterance = null;
let isPlayingIntro = false;

const ensureBeatContext = () => {
  if (!beatCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    beatCtx = new AudioCtx();
    beatMasterGain = beatCtx.createGain();
    beatMasterGain.gain.value = 0.24;
    beatMasterGain.connect(beatCtx.destination);
  }
  if (beatCtx.state === "suspended") {
    beatCtx.resume().catch(() => {});
  }
  return beatCtx;
};

const playHipHopKick = (ctx, dest) => {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(145, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
  gain.gain.setValueAtTime(0.65, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + 0.21);
};

const playHipHopSnare = (ctx, dest) => {
  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 0.11);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.value = 1800;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.35, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

  noise.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(dest);
  noise.start(now);
};

const playHipHopHat = (ctx, dest) => {
  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 0.03);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 7200;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.11, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

  noise.connect(hp);
  hp.connect(gain);
  gain.connect(dest);
  noise.start(now);
};

const playFunkBass = (ctx, dest, freq) => {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(freq, now);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(420, now);

  gain.gain.setValueAtTime(0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + 0.24);
};

const pickEnergeticMaleVoice = (voices) => {
  if (!voices || voices.length === 0) return null;
  const enVoices = voices.filter((v) => /^en/i.test(v.lang));
  const pool = enVoices.length > 0 ? enVoices : voices;
  const maleMatch = pool.find((v) =>
    /david|mark|guy|alex|daniel|ryan|roger|george|christopher|eric|male/i.test(v.name)
  );
  return maleMatch || pool[0];
};

export const stopAbqCallIntro = () => {
  isPlayingIntro = false;

  if (autoStopTimer) {
    clearTimeout(autoStopTimer);
    autoStopTimer = null;
  }

  if (beatInterval) {
    clearInterval(beatInterval);
    beatInterval = null;
  }

  if (beatCtx && beatMasterGain) {
    try {
      beatMasterGain.gain.setTargetAtTime(0.0001, beatCtx.currentTime, 0.03);
    } catch {
      // ignore
    }
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  activeUtterance = null;
};

export const playAbqCallIntro = ({ onEnded } = {}) => {
  stopAbqCallIntro();

  if (!getSoundEnabled()) {
    return false;
  }

  isPlayingIntro = true;

  // 1. Start punchy 94 BPM ABQ hip-hop beat via Web Audio API
  try {
    const ctx = ensureBeatContext();
    if (ctx && beatMasterGain) {
      beatMasterGain.gain.setValueAtTime(0.24, ctx.currentTime);
      let step = 0;
      const bassPattern = [73.42, 0, 73.42, 87.31, 0, 98.0, 73.42, 65.41]; // D2 minor groove
      const stepMs = (60 / 94 / 2) * 1000;

      const tick = () => {
        if (!isPlayingIntro || !beatCtx || beatCtx.state === "suspended") return;
        const s = step % 8;
        if (s === 0 || s === 3) playHipHopKick(beatCtx, beatMasterGain);
        if (s === 2 || s === 6) playHipHopSnare(beatCtx, beatMasterGain);
        playHipHopHat(beatCtx, beatMasterGain);
        if (bassPattern[s] > 0) {
          playFunkBass(beatCtx, beatMasterGain, bassPattern[s]);
        }
        step += 1;
      };

      tick();
      beatInterval = setInterval(tick, stepMs);
    }
  } catch {
    // Respect browser audio permissions gracefully
  }

  // 2. Speak the enthusiastic ABQ line via Web Speech API
  let speechStarted = false;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      const line = INTRO_LINES[0];
      const utterance = new SpeechSynthesisUtterance(line);
      const voices = window.speechSynthesis.getVoices();
      const chosenVoice = pickEnergeticMaleVoice(voices);
      if (chosenVoice) utterance.voice = chosenVoice;

      utterance.rate = 1.12;
      utterance.pitch = 0.94;
      utterance.volume = 0.95;

      utterance.onend = () => {
        if (activeUtterance === utterance) {
          stopAbqCallIntro();
          if (onEnded) onEnded();
        }
      };

      utterance.onerror = () => {
        if (activeUtterance === utterance) {
          stopAbqCallIntro();
        }
      };

      activeUtterance = utterance;
      window.speechSynthesis.speak(utterance);
      speechStarted = true;
    } catch {
      speechStarted = false;
    }
  }

  // Safety stop so beat never runs indefinitely if SpeechSynthesis is unavailable
  autoStopTimer = setTimeout(() => {
    if (isPlayingIntro) {
      stopAbqCallIntro();
      if (onEnded) onEnded();
    }
  }, speechStarted ? 5200 : 3800);

  return true;
};
