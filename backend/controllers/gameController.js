import GameSession from "../models/gameSession.js";
import Message from "../models/message.js";
import Chat from "../models/chat.js";
import User from "../models/user.js";
import {
  TRUTH_PROMPTS,
  DARE_PROMPTS,
  WOULD_YOU_RATHER_PAIRS,
  EMOJI_PUZZLES,
  WORD_BATTLE_RACKS,
  QUICK_QUIZ_BANK,
  pickRandom,
  getDateKey,
  getWeekKey,
} from "../utils/gamePrompts.js";

const GAME_POPULATE = [
  { path: "creator", select: "name avatarConfig avatarBorder" },
  { path: "opponent", select: "name avatarConfig avatarBorder" },
  { path: "winner", select: "name avatarConfig avatarBorder" },
  { path: "currentTurn", select: "name avatarConfig avatarBorder" },
];

const buildInitialGameState = ({ gameType, creatorId, opponentId, options = {} }) => {
  const creatorStr = creatorId.toString();
  const opponentStr = opponentId ? opponentId.toString() : null;

  switch (gameType) {
    case "tic-tac-toe":
      return {
        currentTurn: creatorId,
        state: {
          board: Array(9).fill(null),
          symbols: {
            [creatorStr]: "X",
            ...(opponentStr ? { [opponentStr]: "O" } : {}),
          },
          movesCount: 0,
          winningLine: null,
        },
      };

    case "rock-paper-scissors":
      return {
        currentTurn: null,
        state: {
          picks: {},
          scores: {},
          round: 1,
          revealed: false,
          lastOutcome: "",
        },
      };

    case "truth-or-dare": {
      const spice = ["chill", "classic", "chaotic"].includes(options.spice)
        ? options.spice
        : "classic";
      const startPlayer = opponentId || creatorId;
      return {
        currentTurn: startPlayer,
        state: {
          round: 1,
          spice,
          phase: "choose-type", // 'choose-type' | 'respond'
          mode: null, // 'truth' | 'dare'
          prompt: "",
          customPromptAuthor: null,
          activePlayerId: startPlayer.toString(),
          askedById: creatorStr,
          scores: { [creatorStr]: 0, ...(opponentStr ? { [opponentStr]: 0 } : {}) },
          history: [],
        },
      };
    }

    case "would-you-rather":
      return {
        currentTurn: null,
        state: {
          round: 1,
          question: pickRandom(WOULD_YOU_RATHER_PAIRS),
          choices: {},
          scores: {},
        },
      };

    case "guess-the-emoji":
      return {
        currentTurn: null,
        state: {
          puzzle: pickRandom(EMOJI_PUZZLES),
          guesses: [],
          hintRevealed: false,
          solvedBy: null,
          solvedByName: "",
        },
      };

    case "word-battle":
      return {
        currentTurn: null,
        state: {
          rack: pickRandom(WORD_BATTLE_RACKS),
          submissions: {},
          scores: {},
          lockedPlayers: [],
        },
      };

    case "quick-quiz": {
      const shuffled = [...QUICK_QUIZ_BANK].sort(() => 0.5 - Math.random());
      return {
        currentTurn: null,
        state: {
          questions: shuffled.slice(0, 3),
          answers: {},
          scores: {},
          finishedPlayers: [],
        },
      };
    }

    default:
      throw new Error("Unsupported game type");
  }
};

const checkTicTacToeWinner = (board) => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const line of lines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { symbol: board[a], line };
    }
  }
  return null;
};

const canBuildWordFromRack = (word, rack) => {
  const clean = word.toUpperCase().replace(/[^A-Z]/g, "");
  if (clean.length < 3 || clean.length > rack.length) return false;
  const counts = {};
  for (const ch of rack) counts[ch] = (counts[ch] || 0) + 1;
  for (const ch of clean) {
    if (!counts[ch]) return false;
    counts[ch] -= 1;
  }
  return true;
};

const recordGameOutcome = async ({
  participantIds = [],
  winnerId = null,
  extraAchievements = {},
}) => {
  const today = getDateKey();
  const week = getWeekKey();

  const updates = participantIds.filter(Boolean).map(async (uid) => {
    const uidStr = uid.toString();
    const user = await User.findById(uidStr);
    if (!user) return;

    const stats = user.gameStats || {};
    const isWin = winnerId && winnerId.toString() === uidStr;

    const sameDay = stats.dailyDate === today;
    const sameWeek = stats.weeklyKey === week;

    const nextDailyWins = isWin
      ? (sameDay ? stats.dailyWins || 0 : 0) + 1
      : sameDay
      ? stats.dailyWins || 0
      : 0;
    const nextWeeklyWins = isWin
      ? (sameWeek ? stats.weeklyWins || 0 : 0) + 1
      : sameWeek
      ? stats.weeklyWins || 0
      : 0;

    const nextStreak = isWin ? (stats.winStreak || 0) + 1 : 0;
    const nextBestStreak = Math.max(stats.bestStreak || 0, nextStreak);
    const nextWins = (stats.wins || 0) + (isWin ? 1 : 0);
    const nextGamesPlayed = (stats.gamesPlayed || 0) + 1;

    const existingAch = new Set(stats.achievements || []);
    existingAch.add("first-game");
    if (nextWins >= 1) existingAch.add("first-win");
    if (nextWins >= 5) existingAch.add("arcade-champ");
    if (nextStreak >= 3) existingAch.add("hot-streak");
    if (Array.isArray(extraAchievements[uidStr])) {
      extraAchievements[uidStr].forEach((a) => existingAch.add(a));
    }

    const existingBadges = new Set(user.badges || ["early-user", "convo-starter"]);
    if (nextWins >= 3) existingBadges.add("game-champion");

    user.gameStats = {
      wins: nextWins,
      gamesPlayed: nextGamesPlayed,
      winStreak: nextStreak,
      bestStreak: nextBestStreak,
      dailyWins: nextDailyWins,
      dailyDate: today,
      weeklyWins: nextWeeklyWins,
      weeklyKey: week,
      achievements: Array.from(existingAch),
    };
    user.badges = Array.from(existingBadges);
    await user.save();
  });

  await Promise.all(updates);
};

export const createGameSession = async (req, res) => {
  try {
    const { chatId, gameType, options } = req.body;
    if (!chatId || !gameType) {
      return res.status(400).json({ message: "chatId and gameType are required" });
    }

    const chat = await Chat.findById(chatId).populate(
      "participants",
      "name avatarConfig avatarBorder"
    );
    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    const isMember = chat.participants.some(
      (p) => p._id.toString() === req.user._id.toString()
    );
    if (!isMember) {
      return res.status(403).json({ message: "Not a participant of this chat" });
    }

    const otherParticipant = chat.participants.find(
      (p) => p._id.toString() !== req.user._id.toString()
    );

    const initial = buildInitialGameState({
      gameType,
      creatorId: req.user._id,
      opponentId: otherParticipant ? otherParticipant._id : null,
      options,
    });

    const session = await GameSession.create({
      chat: chatId,
      gameType,
      creator: req.user._id,
      opponent: otherParticipant ? otherParticipant._id : null,
      status: "active",
      currentTurn: initial.currentTurn,
      state: initial.state,
    });

    const labels = {
      "tic-tac-toe": "Tic-Tac-Toe",
      "rock-paper-scissors": "Rock Paper Scissors",
      "truth-or-dare": "Truth or Dare",
      "would-you-rather": "Would You Rather",
      "guess-the-emoji": "Guess the Emoji",
      "word-battle": "Word Battle",
      "quick-quiz": "Quick Quiz",
    };

    const message = await Message.create({
      sender: req.user._id,
      chat: chatId,
      content: `Started a ${labels[gameType] || "Mini-Game"} match!`,
      messageType: "game",
      gameSession: session._id,
    });

    const fullMessage = await Message.findById(message._id)
      .populate("sender", "name email avatar avatarConfig statusMessage statusIcon avatarBorder nameplate badges")
      .populate({
        path: "gameSession",
        populate: GAME_POPULATE,
      })
      .populate({
        path: "chat",
        populate: {
          path: "participants",
          select: "name email avatar avatarConfig statusMessage statusIcon avatarBorder nameplate profileBackground badges showFriendshipScore gameStats lastSeen",
        },
      });

    await Chat.findByIdAndUpdate(chatId, {
      latestMessage: fullMessage._id,
      updatedAt: Date.now(),
    });

    const io = req.app.get("io");
    if (io && fullMessage.chat?.participants) {
      fullMessage.chat.participants.forEach((p) => {
        io.to(p._id.toString()).emit("messageReceived", fullMessage);
      });
    }

    res.status(201).json(fullMessage);
  } catch (error) {
    console.error("createGameSession error:", error);
    res.status(500).json({ message: error.message || "Failed to start game" });
  }
};

export const handleGameAction = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, payload = {} } = req.body;
    const userId = req.user._id.toString();

    const session = await GameSession.findById(id);
    if (!session) {
      return res.status(404).json({ message: "Game session not found" });
    }

    const chat = await Chat.findById(session.chat);
    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    const isMember = chat.participants.some((p) => p.toString() === userId);
    if (!isMember) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // Claim opponent seat automatically in group/duo if unset
    if (!session.opponent && session.creator.toString() !== userId) {
      session.opponent = req.user._id;
    }

    const st = { ...(session.state || {}) };
    const peerId = chat.participants
      .find((p) => p.toString() !== userId)
      ?.toString();

    const extraAch = {};

    // ------------------ GAME DISPATCH ------------------
    if (session.gameType === "tic-tac-toe" && session.status === "active") {
      if (action === "move") {
        const idx = Number(payload.index);
        if (Number.isNaN(idx) || idx < 0 || idx > 8) {
          return res.status(400).json({ message: "Invalid board cell" });
        }
        if (
          session.currentTurn &&
          session.currentTurn.toString() !== userId
        ) {
          return res.status(400).json({ message: "Wait for your turn!" });
        }

        const symbols = { ...(st.symbols || {}) };
        if (!symbols[userId]) {
          symbols[userId] = Object.values(symbols).includes("X") ? "O" : "X";
        }
        const mySym = symbols[userId];
        const board = [...st.board];
        if (board[idx]) {
          return res.status(400).json({ message: "Cell already taken" });
        }

        board[idx] = mySym;
        st.board = board;
        st.symbols = symbols;
        st.movesCount = (st.movesCount || 0) + 1;

        const winCheck = checkTicTacToeWinner(board);
        if (winCheck) {
          st.winningLine = winCheck.line;
          session.status = "finished";
          session.winner = req.user._id;
          session.currentTurn = null;
          extraAch[userId] = ["ttt-master"];
          await recordGameOutcome({
            participantIds: [session.creator, session.opponent || req.user._id],
            winnerId: req.user._id,
            extraAchievements: extraAch,
          });
        } else if (board.every(Boolean)) {
          session.status = "finished";
          session.isDraw = true;
          session.currentTurn = null;
          await recordGameOutcome({
            participantIds: [session.creator, session.opponent],
            winnerId: null,
          });
        } else {
          const nextTurn =
            userId === session.creator.toString()
              ? session.opponent || peerId
              : session.creator;
          session.currentTurn = nextTurn || null;
        }
      }
    } else if (
      session.gameType === "rock-paper-scissors" &&
      session.status === "active"
    ) {
      if (action === "pick") {
        const choice = payload.choice;
        if (!["rock", "paper", "scissors"].includes(choice)) {
          return res.status(400).json({ message: "Invalid RPS choice" });
        }

        const picks = { ...(st.picks || {}), [userId]: choice };
        st.picks = picks;
        st.scores = { ...(st.scores || {}) };

        const playerIds = Object.keys(picks);
        if (playerIds.length >= 2) {
          const [p1, p2] = playerIds;
          const c1 = picks[p1];
          const c2 = picks[p2];
          st.revealed = true;

          let roundWinnerId = null;
          if (c1 === c2) {
            st.lastOutcome = "Draw! Great minds think alike.";
          } else if (
            (c1 === "rock" && c2 === "scissors") ||
            (c1 === "paper" && c2 === "rock") ||
            (c1 === "scissors" && c2 === "paper")
          ) {
            roundWinnerId = p1;
          } else {
            roundWinnerId = p2;
          }

          if (roundWinnerId) {
            st.scores[roundWinnerId] = (st.scores[roundWinnerId] || 0) + 1;
            const winUser = await User.findById(roundWinnerId).select("name");
            st.lastOutcome = `${winUser?.name || "Player"} won this clash!`;
            session.winner = roundWinnerId;
            extraAch[roundWinnerId] = ["rps-psychic"];
          } else {
            session.isDraw = true;
          }

          session.status = "finished";
          await recordGameOutcome({
            participantIds: playerIds,
            winnerId: roundWinnerId,
            extraAchievements: extraAch,
          });
        }
      }
    } else if (
      session.gameType === "truth-or-dare" &&
      session.status === "active"
    ) {
      const scores = { ...(st.scores || {}) };
      const history = [...(st.history || [])];
      const spice = ["chill", "classic", "chaotic"].includes(payload.spice)
        ? payload.spice
        : st.spice || "classic";
      st.spice = spice;

      if (action === "draw") {
        const mode = payload.mode === "dare" ? "dare" : "truth";
        const deck = mode === "dare" ? DARE_PROMPTS[spice] : TRUTH_PROMPTS[spice];
        st.mode = mode;
        st.prompt = payload.customPrompt?.trim()
          ? String(payload.customPrompt).trim().slice(0, 180)
          : pickRandom(deck);
        st.customPromptAuthor = payload.customPrompt?.trim() ? req.user.name : null;
        st.phase = "respond";
        st.askedById = userId;
      } else if (action === "resolve") {
        const completed = Boolean(payload.completed);
        const answerNote = payload.answerNote
          ? String(payload.answerNote).trim().slice(0, 180)
          : "";
        const targetId = st.activePlayerId || userId;
        if (completed) {
          scores[targetId] = (scores[targetId] || 0) + 1;
        }
        history.push({
          round: st.round || 1,
          playerId: targetId,
          playerName: req.user.name,
          mode: st.mode || "truth",
          prompt: st.prompt,
          completed,
          answerNote,
        });

        st.scores = scores;
        st.history = history.slice(-12);
        st.round = (st.round || 1) + 1;
        st.phase = "choose-type";
        st.mode = null;
        st.prompt = "";
        st.customPromptAuthor = null;

        // Alternate active player cleanly between creator/opponent
        const nextActive =
          targetId === session.creator.toString()
            ? (session.opponent || peerId || session.creator).toString()
            : session.creator.toString();
        st.activePlayerId = nextActive;
        session.currentTurn = nextActive;
      } else if (action === "finish") {
        session.status = "finished";
        session.currentTurn = null;
        const entries = Object.entries(scores);
        let topId = null;
        let topScore = -1;
        let tie = false;
        for (const [pid, sc] of entries) {
          if (sc > topScore) {
            topScore = sc;
            topId = pid;
            tie = false;
          } else if (sc === topScore) {
            tie = true;
          }
        }
        if (tie || topScore <= 0) {
          session.isDraw = true;
        } else {
          session.winner = topId;
          extraAch[topId] = ["daredevil", "truth-teller"];
        }
        const ids = [
          session.creator.toString(),
          ...(session.opponent ? [session.opponent.toString()] : []),
          ...Object.keys(scores),
        ];
        await recordGameOutcome({
          participantIds: Array.from(new Set(ids)),
          winnerId: session.winner,
          extraAchievements: extraAch,
        });
      }
    } else if (
      session.gameType === "would-you-rather" &&
      session.status === "active"
    ) {
      if (action === "choose") {
        const opt = payload.choice === "B" ? "B" : "A";
        const choices = { ...(st.choices || {}), [userId]: opt };
        const scores = { ...(st.scores || {}) };
        st.choices = choices;

        const ids = Object.keys(choices);
        if (ids.length >= 2) {
          const matched = choices[ids[0]] === choices[ids[1]];
          if (matched) {
            scores[ids[0]] = (scores[ids[0]] || 0) + 1;
            scores[ids[1]] = (scores[ids[1]] || 0) + 1;
            session.isDraw = true;
            extraAch[ids[0]] = ["mind-sync"];
            extraAch[ids[1]] = ["mind-sync"];
          } else {
            session.isDraw = true;
          }
          st.matched = matched;
          st.scores = scores;
          session.status = "finished";
          await recordGameOutcome({
            participantIds: ids,
            winnerId: matched ? ids[0] : null,
            extraAchievements: extraAch,
          });
        }
      }
    } else if (
      session.gameType === "guess-the-emoji" &&
      session.status === "active"
    ) {
      if (action === "hint") {
        st.hintRevealed = true;
      } else if (action === "guess") {
        const guessText = String(payload.guess || "").trim();
        if (!guessText) {
          return res.status(400).json({ message: "Enter a guess first!" });
        }
        const normalized = guessText.toLowerCase().replace(/[^a-z0-9\s-]/g, "");
        const puzzle = st.puzzle;
        const isCorrect =
          puzzle.accepted?.some((acc) => acc.toLowerCase() === normalized) ||
          puzzle.answer.toLowerCase() === normalized;

        st.guesses = [
          ...(st.guesses || []),
          { userId, name: req.user.name, text: guessText, correct: isCorrect },
        ].slice(-12);

        if (isCorrect) {
          st.solvedBy = userId;
          st.solvedByName = req.user.name;
          session.status = "finished";
          session.winner = req.user._id;
          extraAch[userId] = ["emoji-sleuth"];
          await recordGameOutcome({
            participantIds: Array.from(
              new Set(
                [session.creator, session.opponent, req.user._id].filter(Boolean)
              )
            ),
            winnerId: req.user._id,
            extraAchievements: extraAch,
          });
        }
      }
    } else if (
      session.gameType === "word-battle" &&
      session.status === "active"
    ) {
      const submissions = { ...(st.submissions || {}) };
      const scores = { ...(st.scores || {}) };
      const lockedPlayers = new Set(st.lockedPlayers || []);

      if (action === "submit-word") {
        if (lockedPlayers.has(userId)) {
          return res.status(400).json({ message: "You already locked in your words!" });
        }
        const word = String(payload.word || "")
          .trim()
          .toUpperCase()
          .replace(/[^A-Z]/g, "");
        if (!canBuildWordFromRack(word, st.rack)) {
          return res.status(400).json({
            message: `Use 3+ letters available in "${st.rack}"!`,
          });
        }
        const myWords = [...(submissions[userId] || [])];
        if (myWords.some((w) => w.word === word)) {
          return res.status(400).json({ message: "Word already added!" });
        }
        if (myWords.length >= 4) {
          return res.status(400).json({ message: "Max 4 words per round!" });
        }
        const pts = word.length * 10;
        myWords.push({ word, points: pts });
        submissions[userId] = myWords;
        scores[userId] = myWords.reduce((s, item) => s + item.points, 0);
        st.submissions = submissions;
        st.scores = scores;
      } else if (action === "lock") {
        lockedPlayers.add(userId);
        st.lockedPlayers = Array.from(lockedPlayers);

        if (st.lockedPlayers.length >= 2) {
          const [p1, p2] = st.lockedPlayers;
          const s1 = scores[p1] || 0;
          const s2 = scores[p2] || 0;
          session.status = "finished";
          if (s1 === s2) {
            session.isDraw = true;
          } else {
            const winId = s1 > s2 ? p1 : p2;
            session.winner = winId;
            extraAch[winId] = ["word-wizard"];
          }
          await recordGameOutcome({
            participantIds: [p1, p2],
            winnerId: session.winner,
            extraAchievements: extraAch,
          });
        }
      }
    } else if (session.gameType === "quick-quiz" && session.status === "active") {
      if (action === "answer") {
        const qIdx = Number(payload.questionIndex);
        const optIdx = Number(payload.optionIndex);
        const questions = st.questions || [];
        if (
          Number.isNaN(qIdx) ||
          qIdx < 0 ||
          qIdx >= questions.length ||
          Number.isNaN(optIdx)
        ) {
          return res.status(400).json({ message: "Invalid quiz selection" });
        }

        const answers = { ...(st.answers || {}) };
        const myAns = { ...(answers[userId] || {}), [qIdx]: optIdx };
        answers[userId] = myAns;

        const scores = { ...(st.scores || {}) };
        let myScore = 0;
        questions.forEach((q, idx) => {
          if (myAns[idx] === q.correctIndex) myScore += 1;
        });
        scores[userId] = myScore;

        const finished = new Set(st.finishedPlayers || []);
        if (Object.keys(myAns).length >= questions.length) {
          finished.add(userId);
        }

        st.answers = answers;
        st.scores = scores;
        st.finishedPlayers = Array.from(finished);

        if (st.finishedPlayers.length >= 2) {
          const [p1, p2] = st.finishedPlayers;
          const s1 = scores[p1] || 0;
          const s2 = scores[p2] || 0;
          session.status = "finished";
          if (s1 === s2) {
            session.isDraw = true;
          } else {
            const winId = s1 > s2 ? p1 : p2;
            session.winner = winId;
            extraAch[winId] = ["quiz-whiz"];
          }
          await recordGameOutcome({
            participantIds: [p1, p2],
            winnerId: session.winner,
            extraAchievements: extraAch,
          });
        }
      }
    }

    session.state = st;
    session.markModified("state");
    await session.save();

    const populatedSession = await GameSession.findById(session._id).populate(
      GAME_POPULATE
    );

    const io = req.app.get("io");
    if (io && chat.participants) {
      chat.participants.forEach((pid) => {
        io.to(pid.toString()).emit("gameUpdated", populatedSession);
      });
    }

    res.json(populatedSession);
  } catch (error) {
    console.error("handleGameAction error:", error);
    res.status(500).json({ message: "Failed to process game move" });
  }
};

export const getLeaderboard = async (req, res) => {
  try {
    const today = getDateKey();
    const week = getWeekKey();

    const users = await User.find({})
      .select(
        "name avatarConfig avatarBorder nameplate badges statusIcon gameStats createdAt"
      )
      .lean();

    const normalized = users.map((u) => {
      const gs = u.gameStats || {};
      return {
        _id: u._id,
        name: u.name,
        avatarConfig: u.avatarConfig || null,
        avatarBorder: u.avatarBorder || "classic",
        nameplate: u.nameplate || "classic",
        badges: u.badges || [],
        statusIcon: u.statusIcon || "sparkles",
        wins: gs.wins || 0,
        gamesPlayed: gs.gamesPlayed || 0,
        winStreak: gs.winStreak || 0,
        bestStreak: gs.bestStreak || 0,
        dailyWins: gs.dailyDate === today ? gs.dailyWins || 0 : 0,
        weeklyWins: gs.weeklyKey === week ? gs.weeklyWins || 0 : 0,
        achievements: gs.achievements || [],
      };
    });

    const sortBy = (key) =>
      [...normalized]
        .sort((a, b) => b[key] - a[key] || b.wins - a.wins)
        .slice(0, 15);

    res.json({
      dateKey: today,
      weekKey: week,
      dailyWinners: sortBy("dailyWins"),
      weeklyChampions: sortBy("weeklyWins"),
      totalWins: sortBy("wins"),
      friendsRanking: sortBy("wins"),
    });
  } catch (error) {
    console.error("getLeaderboard error:", error);
    res.status(500).json({ message: "Failed to load leaderboard" });
  }
};
