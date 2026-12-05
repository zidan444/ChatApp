// src/utils/y2kMusicPlayer.js
// Synthesized dreamy Y2K lo-fi / vaporwave background music using Web Audio API

const TRACKS = [
  {
    name: "LO-FI MIX",
    bpm: 78,
    // Fmaj7 -> Em7 -> Dm9 -> Cmaj7
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 174.61, 220.0, 261.63, 329.63],
      [130.81, 164.81, 196.0, 246.94],
    ],
    melody: [523.25, 659.25, 587.33, 440.0, 392.0, 440.0, 523.25, 493.88],
  },
  {
    name: "PASTEL SKY",
    bpm: 84,
    // Dbmaj7 -> Cm7 -> Bbm7 -> Abmaj7 (dreamy city-pop / vaporwave)
    chords: [
      [138.59, 174.61, 207.65, 261.63],
      [130.81, 155.56, 196.0, 233.08],
      [116.54, 138.59, 174.61, 207.65],
      [103.83, 130.81, 155.56, 196.0],
    ],
    melody: [523.25, 466.16, 415.3, 392.0, 415.3, 466.16, 523.25, 622.25],
  },
  {
    name: "NEON MOON",
    bpm: 72,
    // Am9 -> Fmaj7 -> Cmaj7 -> G6
    chords: [
      [110.0, 164.81, 196.0, 246.94, 261.63],
      [174.61, 220.0, 261.63, 329.63],
      [130.81, 164.81, 196.0, 246.94],
      [196.0, 246.94, 293.66, 329.63],
    ],
    melody: [440.0, 523.25, 659.25, 587.33, 523.25, 493.88, 392.0, 440.0],
  },
];

let ctx = null;
let masterGain = null;
let lowpassFilter = null;
let stepTimer = null;
let isPlaying = false;
let currentTrackIndex = 0;
let currentStep = 0;
let currentVolume = 0.72; // 0.0 - 1.0
let progressCallback = null;

const ensureContext = () => {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = currentVolume * 0.35;

    lowpassFilter = ctx.createBiquadFilter();
    lowpassFilter.type = "lowpass";
    lowpassFilter.frequency.value = 1850;
    lowpassFilter.Q.value = 0.7;

    lowpassFilter.connect(masterGain);
    masterGain.connect(ctx.destination);
  }
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
};

const playPadChord = (freqs, durationSec) => {
  if (!ctx || !lowpassFilter) return;
  const now = ctx.currentTime;

  freqs.forEach((freq) => {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc2.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    // Slight detune for warm analog Y2K chorus feel
    osc2.frequency.setValueAtTime(freq * 1.003, now);

    const perVoice = 0.16 / freqs.length;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(perVoice, now + 0.25);
    gain.gain.setValueAtTime(perVoice * 0.85, now + durationSec - 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(lowpassFilter);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + durationSec + 0.02);
    osc2.stop(now + durationSec + 0.02);
  });
};

const playBellNote = (freq, durationSec) => {
  if (!ctx || !lowpassFilter) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(lowpassFilter);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
};

const playSoftKick = () => {
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(115, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);

  gain.gain.setValueAtTime(0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

  osc.connect(gain);
  gain.connect(masterGain);

  osc.start(now);
  osc.stop(now + 0.2);
};

const playSoftHat = () => {
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 0.035);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 6500;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.035, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

  noise.connect(hp);
  hp.connect(gain);
  gain.connect(masterGain);

  noise.start(now);
};

const scheduleStep = () => {
  if (!isPlaying) return;
  const audio = ensureContext();
  if (!audio || audio.state === "suspended") return;

  const track = TRACKS[currentTrackIndex];
  const stepMs = (60 / track.bpm / 2) * 1000; // 8th-note steps
  const totalSteps = 32; // 4 bars of 8 eighth-notes
  const stepInLoop = currentStep % totalSteps;
  const chordIndex = Math.floor(stepInLoop / 8);

  // Trigger warm chord pad at the start of each bar
  if (stepInLoop % 8 === 0) {
    playPadChord(track.chords[chordIndex], (stepMs * 8) / 1000);
  }

  // Trigger dreamy bell melody on selected 8th notes
  if (stepInLoop % 2 === 0 || stepInLoop % 8 === 5) {
    const melIdx = (stepInLoop + chordIndex) % track.melody.length;
    playBellNote(track.melody[melIdx], 0.55);
  }

  // Lo-fi beat: soft kick on 0 and 3, hat on offbeats
  if (stepInLoop % 8 === 0 || stepInLoop % 8 === 3) {
    playSoftKick();
  }
  if (stepInLoop % 2 === 1) {
    playSoftHat();
  }

  if (progressCallback) {
    progressCallback(((stepInLoop + 1) / totalSteps) * 100);
  }

  currentStep = (currentStep + 1) % totalSteps;
};

export const startBackgroundMusic = (onProgress) => {
  if (onProgress) progressCallback = onProgress;
  const audio = ensureContext();
  if (!audio) return false;

  if (isPlaying && stepTimer) {
    return audio.state === "running";
  }

  isPlaying = true;
  const track = TRACKS[currentTrackIndex];
  const stepMs = (60 / track.bpm / 2) * 1000;

  if (audio.state === "running") {
    scheduleStep();
  }

  clearInterval(stepTimer);
  stepTimer = setInterval(scheduleStep, stepMs);
  return audio.state === "running";
};

export const pauseBackgroundMusic = () => {
  isPlaying = false;
  if (stepTimer) {
    clearInterval(stepTimer);
    stepTimer = null;
  }
};

export const setMusicVolume = (volumePercent) => {
  currentVolume = Math.max(0, Math.min(1, volumePercent / 100));
  if (ctx && masterGain) {
    masterGain.gain.setTargetAtTime(currentVolume * 0.35, ctx.currentTime, 0.04);
  }
};

export const switchTrack = (direction = 1) => {
  currentTrackIndex = (currentTrackIndex + direction + TRACKS.length) % TRACKS.length;
  currentStep = 0;
  if (progressCallback) progressCallback(0);
  if (isPlaying) {
    pauseBackgroundMusic();
    startBackgroundMusic(progressCallback);
  }
  return TRACKS[currentTrackIndex].name;
};

export const getCurrentTrackName = () => TRACKS[currentTrackIndex].name;
