export const TRUTH_PROMPTS = {
  chill: [
    "What song are you secretly looping right now?",
    "What's the weirdest food combo you genuinely enjoy?",
    "Who in your contacts has the funniest nickname in your head?",
    "What's a movie everyone hates that you unironically love?",
    "What's the most useless talent you actually have?",
    "What would you buy first if someone handed you $50 right now?",
    "What's the last thing that made you laugh way harder than it should have?",
    "Which fictional universe would you move to tomorrow?",
  ],
  classic: [
    "What's your most embarrassing moment?",
    "What's one thing you would never tell your parents?",
    "Have you ever texted someone and immediately regretted hitting send? What did it say?",
    "What's the biggest lie you told to get out of plans?",
    "Who was your very first celebrity or cartoon crush?",
    "What's the pettiest reason you ever stopped liking someone?",
    "What's your screen time today—be brutally honest!",
    "What habit do you have when nobody is watching?",
  ],
  chaotic: [
    "Show or describe the 4th photo in your camera roll right now!",
    "Read out loud (or type verbatim) the last search in your browser history.",
    "Confess an unpopular opinion that would get you banned from the group chat.",
    "Which person here would survive a zombie apocalypse FIRST—and who gets bit minute one?",
    "What's the weirdest DM you've ever received or sent?",
    "If your friends saw your saved drafts/notes app, how doomed are you?",
    "What's something completely harmless that makes you irrationally competitive?",
    "Have you ever blamed something noisy or embarrassing on someone else?",
  ],
};

export const DARE_PROMPTS = {
  chill: [
    "Send your next 3 messages ONLY in ALL CAPS.",
    "Change your DreamChat custom status to something absurd for 10 minutes.",
    "Send a voice-style hyped hype intro like an announcer in chat right now.",
    "Describe your day using only 5 emojis—no words allowed.",
    "Give the other player a dramatic compliment worthy of an award speech.",
    "Spell your full first name backwards in one fast message.",
  ],
  classic: [
    "Let the other player pick your DreamChat custom status for the rest of today!",
    "Type a whole message with your eyes closed and send it without fixing typos.",
    "Confess your top 3 cringe phases in chronological order.",
    "Send the strangest selfie or pixel doodle energy description you can think of.",
    "Write a 2-line rap about whatever snack you ate most recently.",
    "Speak only in questions for the next 4 messages.",
  ],
  chaotic: [
    "Randomize your Pixel Avatar completely and keep it for 15 minutes!",
    "Write a dramatic movie trailer monologue starring the other player.",
    "Send an overly formal 18th-century apology letter for stealing someone's fries.",
    "Type your next sentence backwards word-for-word.",
    "Send your best chaotic villain laugh in text and commit to it for 2 rounds.",
    "Switch your chat theme to Snowy Mountains or Pink Dream right now by royal decree.",
  ],
};

export const WOULD_YOU_RATHER_PAIRS = [
  {
    id: 1,
    a: "Always speak in rhyming couplets",
    b: "Only be able to whisper dramatically",
  },
  {
    id: 2,
    a: "Have free flight tickets forever (middle seat only)",
    b: "Never wait in any line or traffic again",
  },
  {
    id: 3,
    a: "Know every language fluently",
    b: "Be able to talk to animals (they might roast you)",
  },
  {
    id: 4,
    a: "Live in a 2000s pixel-art video game world",
    b: "Live inside your favourite animated series",
  },
  {
    id: 5,
    a: "Your internal monologue has a laugh track",
    b: "Dramatic boss music plays whenever you walk into a room",
  },
  {
    id: 6,
    a: "Give up snacks for a month",
    b: "Give up listening to music for a month",
  },
  {
    id: 7,
    a: "Be invisible for one random hour every Tuesday",
    b: "Be able to teleport only to places you've already tripped in",
  },
  {
    id: 8,
    a: "Have endless battery on every device forever",
    b: "Always have ultra-fast Wi-Fi anywhere on Earth",
  },
  {
    id: 9,
    a: "Eat your favourite meal for every dinner for a year",
    b: "Try one surprise mysterious dish from a random country daily",
  },
  {
    id: 10,
    a: "Accidently reply 'Love you' on a work/school call",
    b: "Send a screenshot to the exact person you took it of",
  },
];

export const EMOJI_PUZZLES = [
  {
    id: 1,
    emojis: "🕷️🧑🗽",
    answer: "Spider-Man",
    accepted: ["spiderman", "spider-man", "spider man"],
    category: "Movie",
    hint: "Friendly neighborhood web-slinger",
  },
  {
    id: 2,
    emojis: "🦁👑🌅",
    answer: "The Lion King",
    accepted: ["lion king", "the lion king"],
    category: "Movie",
    hint: "Hakuna Matata!",
  },
  {
    id: 3,
    emojis: "🧪⚗️🚐",
    answer: "Breaking Bad",
    accepted: ["breaking bad"],
    category: "TV Show",
    hint: "Yo! Science in the ABQ",
  },
  {
    id: 4,
    emojis: "❄️👸⛄",
    answer: "Frozen",
    accepted: ["frozen"],
    category: "Movie",
    hint: "Let it go!",
  },
  {
    id: 5,
    emojis: "☕🏠👭",
    answer: "Coffee House",
    accepted: ["coffee house", "coffee shop", "cafe", "friends"],
    category: "Phrase / Vibe",
    hint: "A cozy place to grab caffeine and chat",
  },
  {
    id: 6,
    emojis: "👻🚫🔫",
    answer: "Ghostbusters",
    accepted: ["ghostbusters", "ghost busters"],
    category: "Movie",
    hint: "Who you gonna call?",
  },
  {
    id: 7,
    emojis: "🦈🌪️",
    answer: "Sharknado",
    accepted: ["sharknado"],
    category: "Movie",
    hint: "Ocean predators inside a twister",
  },
  {
    id: 8,
    emojis: "🌮🔔",
    answer: "Taco Bell",
    accepted: ["taco bell", "tacobell"],
    category: "Brand",
    hint: "Late night crunchwrap spot",
  },
  {
    id: 9,
    emojis: "🌙🐇✨",
    answer: "Sailor Moon",
    accepted: ["sailor moon", "sailormoon"],
    category: "Anime",
    hint: "Fighting evil by moonlight!",
  },
  {
    id: 10,
    emojis: "🚀🌌🛸",
    answer: "Space Travel",
    accepted: ["space travel", "outer space", "star wars", "sci fi", "alien"],
    category: "Phrase",
    hint: "Exploring beyond the stars",
  },
];

export const WORD_BATTLE_RACKS = [
  "DREAMCHT",
  "STARGLOW",
  "PIXELFUN",
  "LAVENDER",
  "NEONBEAT",
  "CLOUDKIS",
  "MOONLITE",
  "ARCADEGO",
  "SUNSPARK",
  "RETROJAM",
];

export const QUICK_QUIZ_BANK = [
  {
    q: "Which 2000s handheld console had dual screens and a stylus?",
    options: ["Game Boy Micro", "Nintendo DS", "PSP Go", "Tamagotchi"],
    correctIndex: 1,
  },
  {
    q: "What animal sleeps while holding hands so they don't drift apart?",
    options: ["Sea Otters", "Red Pandas", "Koalas", "Penguins"],
    correctIndex: 0,
  },
  {
    q: "Which planet spins clockwise (retrograde) compared to most planets?",
    options: ["Mars", "Saturn", "Venus", "Neptune"],
    correctIndex: 2,
  },
  {
    q: "In classic Pac-Man, what color is the ghost named Blinky?",
    options: ["Blue", "Pink", "Red", "Orange"],
    correctIndex: 2,
  },
  {
    q: "What food never technically spoils if stored in a sealed jar?",
    options: ["Maple Syrup", "Honey", "Peanut Butter", "Chocolate"],
    correctIndex: 1,
  },
  {
    q: "Which studio made Spirited Away and My Neighbor Totoro?",
    options: ["Kyoto Animation", "Studio Ghibli", "Madhouse", "Toei"],
    correctIndex: 1,
  },
  {
    q: "How many hearts does an octopus have?",
    options: ["1", "2", "3", "4"],
    correctIndex: 2,
  },
  {
    q: "What year was the original YouTube website launched?",
    options: ["2001", "2005", "2007", "2009"],
    correctIndex: 1,
  },
  {
    q: "Which fruit floats in water because it's about 25% air?",
    options: ["Mango", "Apple", "Pineapple", "Avocado"],
    correctIndex: 1,
  },
];

export const DAILY_QUESTIONS = [
  {
    id: 1,
    prompt: "If you could travel anywhere right now, where would you go?",
  },
  {
    id: 2,
    prompt: "What's your most embarrassing moment?",
  },
  {
    id: 3,
    prompt: "If you became invisible for one day, what would you do?",
  },
  {
    id: 4,
    prompt: "What's one thing you would never tell your parents?",
  },
  {
    id: 5,
    prompt: "What small habit instantly improves your mood?",
  },
  {
    id: 6,
    prompt: "Which throwback song from the 2000s deserves a permanent comeback?",
  },
  {
    id: 7,
    prompt: "If your life had a theme song playing every morning, what would it be?",
  },
  {
    id: 8,
    prompt: "What's a weirdly specific hill you will gladly die on?",
  },
  {
    id: 9,
    prompt: "What snack could you eat a suspiciously huge amount of?",
  },
  {
    id: 10,
    prompt: "If you could master one random skill overnight, what would it be?",
  },
  {
    id: 11,
    prompt: "What was your weirdest childhood misconception?",
  },
  {
    id: 12,
    prompt: "Night owl or early bird—and what proves it?",
  },
];

export const getDateKey = (date = new Date()) =>
  date.toISOString().slice(0, 10);

export const getWeekKey = (date = new Date()) => {
  const d = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
};

export const getTodaysDailyQuestion = (date = new Date()) => {
  const dateKey = getDateKey(date);
  const hash = dateKey
    .split("")
    .reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7);
  const idx = Math.abs(hash) % DAILY_QUESTIONS.length;
  return {
    dateKey,
    ...DAILY_QUESTIONS[idx],
  };
};

export const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
