export const STATUS_PRESETS = [
  { text: "Currently avoiding responsibilities.", icon: "palm" },
  { text: "Available for nonsense.", icon: "sparkles" },
  { text: "Sleeping... probably.", icon: "moon" },
  { text: "Mentally on vacation.", icon: "cloud" },
  { text: "Don't disturb, watching anime.", icon: "tv" },
  { text: "AFK getting iced coffee.", icon: "coffee" },
  { text: "Locked into DreamArcade.", icon: "gamepad" },
  { text: "Listening to Y2K hits.", icon: "headphones" },
];

export const PIXEL_STATUS_ICONS = [
  { id: "sparkles", label: "Sparkles" },
  { id: "palm", label: "Vacation" },
  { id: "moon", label: "Sleepy" },
  { id: "cloud", label: "Dreaming" },
  { id: "tv", label: "Anime" },
  { id: "coffee", label: "Coffee" },
  { id: "gamepad", label: "Gaming" },
  { id: "headphones", label: "Music" },
  { id: "fire", label: "Hype" },
  { id: "cat", label: "Cozy Cat" },
];

export const MINI_GAMES = [
  {
    id: "truth-or-dare",
    name: "Truth or Dare",
    short: "Random prompts & custom dares",
    badge: "FAN FAVORITE",
    accent: "linear-gradient(135deg, #EC91D2 0%, #B9A0FF 100%)",
    featured: true,
  },
  {
    id: "tic-tac-toe",
    name: "Tic-Tac-Toe",
    short: "Classic 3x3 pixel grid duel",
    badge: "2P DUEL",
    accent: "linear-gradient(135deg, #AED7F2 0%, #D5C9FA 100%)",
  },
  {
    id: "rock-paper-scissors",
    name: "Rock Paper Scissors",
    short: "Secret throw showdown",
    badge: "QUICK",
    accent: "linear-gradient(135deg, #F9D58C 0%, #F8C18D 100%)",
  },
  {
    id: "would-you-rather",
    name: "Would You Rather",
    short: "Pick between two funny dilemmas",
    badge: "VIBE CHECK",
    accent: "linear-gradient(135deg, #F5C5E2 0%, #FFE0B5 100%)",
  },
  {
    id: "guess-the-emoji",
    name: "Guess the Emoji",
    short: "Decode movie & pop culture clues",
    badge: "PUZZLE",
    accent: "linear-gradient(135deg, #B5E6BA 0%, #AED7F2 100%)",
  },
  {
    id: "word-battle",
    name: "Word Battle",
    short: "Craft high-score words from 8 tiles",
    badge: "BRAINY",
    accent: "linear-gradient(135deg, #C9A9FF 0%, #F5C5E2 100%)",
  },
  {
    id: "quick-quiz",
    name: "Quick Quiz",
    short: "3-round trivia speed showdown",
    badge: "TRIVIA",
    accent: "linear-gradient(135deg, #98D7C2 0%, #D5C9FA 100%)",
  },
];

export const ACHIEVEMENT_META = {
  "first-game": { label: "Player One", desc: "Played your first DreamArcade game" },
  "first-win": { label: "First Victory", desc: "Won an in-chat match" },
  "hot-streak": { label: "3-Win Streak", desc: "Won 3 matches in a row" },
  "arcade-champ": { label: "Arcade Star", desc: "Reached 5 total victories" },
  "truth-teller": { label: "Truth Teller", desc: "Braved Truth or Dare" },
  "daredevil": { label: "Daredevil", desc: "Pulled off wild challenges" },
  "ttt-master": { label: "Grid Tactician", desc: "Won at Tic-Tac-Toe" },
  "rps-psychic": { label: "Mind Reader", desc: "Won Rock Paper Scissors" },
  "mind-sync": { label: "Twin Minds", desc: "Matched answers in Would You Rather" },
  "emoji-sleuth": { label: "Emoji Detective", desc: "Decoded a tricky emoji puzzle" },
  "word-wizard": { label: "Wordsmith", desc: "Won a Word Battle match" },
  "quiz-whiz": { label: "Trivia Wiz", desc: "Scored highest in Quick Quiz" },
  "daily-chatter": { label: "Daily Spark", desc: "Answered a Daily Question" },
};

export function getFriendshipTier(messages = []) {
  const count = messages.length;
  const gameBonus = messages.filter((m) => m.messageType === "game").length * 4;
  const score = count + gameBonus;
  // ~4 points per level, capped neatly at Lv.25+
  const level = Math.max(1, 1 + Math.floor(score / 4));

  let title = "New Connection";
  let unlockHint = "Reach Lv.5 to unlock Certified Buddy";
  if (level >= 20) {
    title = "Legendary Duo";
    unlockHint = "Max Tier! Gold Star flair unlocked";
  } else if (level >= 10) {
    title = "Chaos Partners";
    unlockHint = "Reach Lv.20 for Legendary Duo";
  } else if (level >= 5) {
    title = "Certified Buddies";
    unlockHint = "Reach Lv.10 for Chaos Partners";
  }

  const nextLevelScore = level * 4;
  const progressPct = Math.min(
    100,
    Math.round(((score - (level - 1) * 4) / 4) * 100)
  );

  return { level, score, title, unlockHint, progressPct };
}
