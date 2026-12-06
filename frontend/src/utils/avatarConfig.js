// src/utils/avatarConfig.js
// Complete data model, presets, unlockables & color helpers for the DreamChat Pixel Avatar Studio

export const SKIN_TONES = [
  { id: "porcelain", name: "Porcelain", hex: "#FFF0EB" },
  { id: "fair", name: "Fair", hex: "#FCE0D2" },
  { id: "light", name: "Light", hex: "#F6CBAE" },
  { id: "beige", name: "Beige", hex: "#E6B692" },
  { id: "olive", name: "Olive", hex: "#C99A6B" },
  { id: "tan", name: "Tan", hex: "#C18456" },
  { id: "caramel", name: "Caramel", hex: "#A86F4F" },
  { id: "brown", name: "Brown", hex: "#865239" },
  { id: "deep-brown", name: "Deep Brown", hex: "#5F3727" },
  { id: "dark", name: "Dark", hex: "#3E241A" },
];

export const FACE_SHAPES = [
  { id: "round", label: "Round" },
  { id: "oval", label: "Oval" },
  { id: "square", label: "Square" },
  { id: "heart", label: "Heart" },
  { id: "soft", label: "Soft" },
];

export const EYE_STYLES = [
  { id: "round", label: "Round" },
  { id: "sleepy", label: "Sleepy" },
  { id: "anime", label: "Anime" },
  { id: "narrow", label: "Narrow" },
  { id: "happy", label: "Happy" },
];

export const EYE_COLORS = [
  { id: "brown", name: "Brown", hex: "#4A2C22" },
  { id: "black", name: "Black", hex: "#231B2E" },
  { id: "blue", name: "Blue", hex: "#4B89E8" },
  { id: "green", name: "Green", hex: "#3CA368" },
  { id: "grey", name: "Grey", hex: "#7C889E" },
];

export const EYEBROW_STYLES = [
  { id: "thin", label: "Thin" },
  { id: "thick", label: "Thick" },
  { id: "curved", label: "Curved" },
  { id: "straight", label: "Straight" },
];

export const NOSE_STYLES = [
  { id: "small", label: "Small" },
  { id: "round", label: "Round" },
  { id: "pixel", label: "Pixel" },
  { id: "button", label: "Button" },
];

export const MOUTH_STYLES = [
  { id: "smile", label: "Smile" },
  { id: "neutral", label: "Neutral" },
  { id: "laughing", label: "Laughing" },
  { id: "surprised", label: "Surprised" },
  { id: "playful", label: "Playful" },
];

export const FACIAL_HAIR_STYLES = [
  { id: "none", label: "None" },
  { id: "moustache", label: "Moustache" },
  { id: "beard", label: "Beard" },
  { id: "stubble", label: "Stubble" },
];

export const FRECKLE_STYLES = [
  { id: "none", label: "None" },
  { id: "light", label: "Light" },
  { id: "medium", label: "Medium" },
  { id: "heavy", label: "Heavy" },
];

export const BLUSH_STYLES = [
  { id: "none", label: "None" },
  { id: "pink", label: "Pink" },
  { id: "peach", label: "Peach" },
];

export const HAIRSTYLES = [
  { id: "short", label: "Short" },
  { id: "long", label: "Long" },
  { id: "curly", label: "Curly" },
  { id: "wavy", label: "Wavy" },
  { id: "straight", label: "Straight" },
  { id: "bob", label: "Bob Cut" },
  { id: "ponytail", label: "Ponytail" },
  { id: "bun", label: "Bun" },
  { id: "braids", label: "Braids" },
  { id: "dreadlocks", label: "Dreadlocks" },
  { id: "undercut", label: "Undercut" },
  { id: "buzz", label: "Buzz Cut" },
  { id: "messy", label: "Messy" },
  { id: "spiky", label: "Spiky" },
];

export const HAIR_COLORS = [
  { id: "espresso", name: "Espresso", hex: "#38251F" },
  { id: "midnight", name: "Midnight", hex: "#1F1B2E" },
  { id: "chestnut", name: "Chestnut", hex: "#6F3E2B" },
  { id: "auburn", name: "Auburn", hex: "#9E4234" },
  { id: "honey", name: "Honey Blonde", hex: "#E6B965" },
  { id: "platinum", name: "Platinum", hex: "#F5EBD8" },
  { id: "pastel-pink", name: "Sakura Pink", hex: "#F48EC4" },
  { id: "lavender", name: "Lavender", hex: "#B994FA" },
  { id: "sky-blue", name: "Cyber Blue", hex: "#76AEFA" },
  { id: "mint", name: "Mint", hex: "#6FE0AC" },
];

export const OUTFITS = [
  { id: "tshirt", label: "T-Shirt" },
  { id: "hoodie", label: "Hoodie" },
  { id: "jacket", label: "Jacket" },
  { id: "sweater", label: "Sweater" },
  { id: "shirt", label: "Button Shirt" },
  { id: "oversized", label: "Oversized" },
  { id: "retro", label: "Retro Tee" },
  { id: "streetwear", label: "Streetwear" },
  { id: "formal", label: "Formal" },
];

export const OUTFIT_COLORS = [
  { id: "lavender", name: "Lavender", hex: "#C99BEF" },
  { id: "pink", name: "Bubblegum", hex: "#F48EC4" },
  { id: "sky", name: "Sky Blue", hex: "#8BB5F8" },
  { id: "mint", name: "Mint", hex: "#7CE0B2" },
  { id: "peach", name: "Peach", hex: "#F7BE8D" },
  { id: "cream", name: "Cream", hex: "#FFF0D6" },
  { id: "plum", name: "Plum", hex: "#4D326E" },
  { id: "charcoal", name: "Charcoal", hex: "#2F2B42" },
  { id: "berry", name: "Berry", hex: "#C9467E" },
];

export const ACCESSORIES = [
  { id: "headphones", label: "Headphones" },
  { id: "sunglasses", label: "Sunglasses" },
  { id: "glasses", label: "Glasses" },
  { id: "cap", label: "Cap" },
  { id: "beanie", label: "Beanie" },
  { id: "earrings", label: "Earrings" },
  { id: "necklace", label: "Necklace" },
  { id: "hair-clips", label: "Hair Clips" },
  { id: "crown", label: "Crown" },
  { id: "pixel-hat", label: "Pixel Hat" },
];

export const AVATAR_BACKGROUNDS = [
  { id: "pink-pastel", label: "Pink Pastel" },
  { id: "lavender-sky", label: "Lavender" },
  { id: "blue-sky", label: "Blue Sky" },
  { id: "midnight-galaxy", label: "Midnight Galaxy" },
  { id: "sakura", label: "Sakura" },
  { id: "retro-grid", label: "Retro Grid" },
  { id: "pixel-clouds", label: "Pixel Clouds" },
  { id: "custom", label: "Custom Color" },
];

export const EXPRESSIONS = [
  { id: "happy", label: "Happy" },
  { id: "laughing", label: "Laughing" },
  { id: "angry", label: "Angry" },
  { id: "sad", label: "Sad" },
  { id: "sleepy", label: "Sleepy" },
  { id: "surprised", label: "Surprised" },
  { id: "cool", label: "Cool" },
  { id: "blushing", label: "Blushing" },
  { id: "mischievous", label: "Mischievous" },
];

export const AVATAR_BORDERS = [
  { id: "classic", label: "Classic Outline", free: true },
  { id: "pixel-rainbow", label: "Pixel Rainbow", free: true },
  { id: "sparkle-pink", label: "Sparkle Pink", free: true },
  { id: "cyber-lavender", label: "Cyber Lavender", free: true },
  { id: "golden-crown", label: "Golden Aura", free: false, requirement: "5+ Chats" },
];

export const PROFILE_BADGES = [
  { id: "early-user", icon: "🌟", label: "Early User", desc: "Joined DreamChat Y2K OS", free: true },
  { id: "convo-starter", icon: "💬", label: "Conversation Starter", desc: "Started your first chat", free: true },
  { id: "game-champion", icon: "🎮", label: "Game Champion", desc: "Created a custom pixel avatar", free: true },
  { id: "friendship-expert", icon: "💜", label: "Friendship Expert", desc: "Connected with 3+ friends", free: false },
  { id: "chat-legend", icon: "👑", label: "Chat Legend", desc: "Active DreamChat regular", free: false },
];

export const NAMEPLATES = [
  { id: "classic", label: "Classic", free: true },
  { id: "pastel-ribbon", label: "Pastel Ribbon", free: true },
  { id: "sakura-petals", label: "Sakura Petals", free: true },
  { id: "midnight-neon", label: "Midnight Glow", free: true },
  { id: "gold-star", label: "Gold Star", free: false },
];

export const DEFAULT_AVATAR_CONFIG = {
  skinTone: "#F6CBAE",
  faceShape: "round",
  eyes: "anime",
  eyeColor: "#30233D",
  eyebrows: "curved",
  nose: "small",
  mouth: "smile",
  facialHair: "none",
  freckles: "none",
  blush: "pink",
  hairstyle: "messy",
  hairColor: "#38251F",
  outfit: "hoodie",
  outfitColor: "#C99BEF",
  accessories: ["headphones"],
  expression: "happy",
  background: "lavender-sky",
  backgroundColor: "#E6D5FF",
};

export const shadeHex = (hex, percent) => {
  if (!hex || typeof hex !== "string" || !hex.startsWith("#")) return "#30243D";
  let clean = hex.slice(1);
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return "#30243D";
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + Math.round(2.55 * percent)));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + Math.round(2.55 * percent)));
  const b = Math.min(255, Math.max(0, (num & 0xff) + Math.round(2.55 * percent)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

const hashSeed = (str) => {
  let h = 2166136261;
  const s = String(str || "dreamchat");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

export const getDeterministicAvatarConfig = (seed) => {
  const h = hashSeed(seed);
  const pick = (arr, offset) => arr[(h + offset) % arr.length];
  return {
    ...DEFAULT_AVATAR_CONFIG,
    skinTone: pick(SKIN_TONES, 1).hex,
    faceShape: pick(FACE_SHAPES, 2).id,
    eyes: pick(EYE_STYLES, 3).id,
    eyeColor: pick(EYE_COLORS, 4).hex,
    eyebrows: pick(EYEBROW_STYLES, 5).id,
    nose: pick(NOSE_STYLES, 6).id,
    mouth: pick(MOUTH_STYLES, 7).id,
    facialHair: (h % 7 === 0 ? pick(FACIAL_HAIR_STYLES, 8).id : "none"),
    freckles: (h % 4 === 0 ? "light" : "none"),
    blush: pick(BLUSH_STYLES, 9).id,
    hairstyle: pick(HAIRSTYLES, 10).id,
    hairColor: pick(HAIR_COLORS, 11).hex,
    outfit: pick(OUTFITS, 12).id,
    outfitColor: pick(OUTFIT_COLORS, 13).hex,
    accessories: h % 3 === 0 ? [pick(ACCESSORIES, 14).id] : [],
    expression: pick(["happy", "cool", "blushing", "sleepy"], 15),
    background: pick(AVATAR_BACKGROUNDS.slice(0, 7), 16).id,
    backgroundColor: "#E6D5FF",
  };
};

export const randomizeAvatarConfig = () => {
  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const accCount = Math.floor(Math.random() * 3);
  const accSet = new Set();
  for (let i = 0; i < accCount; i++) accSet.add(rand(ACCESSORIES).id);

  return {
    skinTone: rand(SKIN_TONES).hex,
    faceShape: rand(FACE_SHAPES).id,
    eyes: rand(EYE_STYLES).id,
    eyeColor: rand(EYE_COLORS).hex,
    eyebrows: rand(EYEBROW_STYLES).id,
    nose: rand(NOSE_STYLES).id,
    mouth: rand(MOUTH_STYLES).id,
    facialHair: Math.random() < 0.2 ? rand(FACIAL_HAIR_STYLES).id : "none",
    freckles: Math.random() < 0.35 ? rand(FRECKLE_STYLES).id : "none",
    blush: rand(BLUSH_STYLES).id,
    hairstyle: rand(HAIRSTYLES).id,
    hairColor: rand(HAIR_COLORS).hex,
    outfit: rand(OUTFITS).id,
    outfitColor: rand(OUTFIT_COLORS).hex,
    accessories: Array.from(accSet),
    expression: rand(EXPRESSIONS).id,
    background: rand(AVATAR_BACKGROUNDS.slice(0, 7)).id,
    backgroundColor: "#E6D5FF",
  };
};
