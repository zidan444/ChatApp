import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { submitGameAction } from "../../store/chatSlice";
import { playBeepSound } from "../../utils/retroAudio";

const getId = (val) => {
  if (!val) return null;
  if (typeof val === "string") return val;
  return val._id?.toString() || val.id?.toString() || null;
};

const GAME_TITLES = {
  "tic-tac-toe": "Tic-Tac-Toe",
  "rock-paper-scissors": "Rock Paper Scissors",
  "truth-or-dare": "Truth or Dare",
  "would-you-rather": "Would You Rather",
  "guess-the-emoji": "Guess the Emoji",
  "word-battle": "Word Battle",
  "quick-quiz": "Quick Quiz",
};

const InChatGameCard = ({ session, currentUserId, onQuickRematch }) => {
  const dispatch = useDispatch();
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState("");
  const [textInput, setTextInput] = useState("");
  const [customPromptInput, setCustomPromptInput] = useState("");

  if (!session) {
    return <div className="ym-game-card">Loading mini-game...</div>;
  }

  const st = session.state || {};
  const isFinished = session.status === "finished";
  const creatorId = getId(session.creator);
  const opponentId = getId(session.opponent);
  const currentTurnId = getId(session.currentTurn);
  const winnerId = getId(session.winner);

  const act = async (action, payload = {}) => {
    if (busy) return;
    setBusy(true);
    setLocalError("");
    playBeepSound(1050, 0.06);
    const res = await dispatch(
      submitGameAction({ gameId: session._id, action, payload })
    );
    if (submitGameAction.rejected.match(res)) {
      setLocalError(res.payload || "Action failed");
    } else {
      setTextInput("");
      setCustomPromptInput("");
    }
    setBusy(false);
  };

  const renderFooterStatus = () => {
    if (isFinished) {
      return (
        <div className="ym-game-result-banner">
          <span>
            {session.isDraw
              ? "Draw / Vibe Tie!"
              : winnerId === currentUserId
              ? "🏆 You won this match!"
              : `🏆 ${session.winner?.name || "Opponent"} won!`}
          </span>
          {onQuickRematch && (
            <button
              type="button"
              className="ym-game-mini-btn"
              onClick={() => onQuickRematch(session.gameType)}
            >
              Rematch
            </button>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`ym-game-card ym-game-${session.gameType}`}>
      {/* Header */}
      <div className="ym-game-card-head">
        <span className="ym-game-card-title">
          🎮 {GAME_TITLES[session.gameType] || "Mini-Game"}
        </span>
        <span className={`ym-game-status-tag ${session.status}`}>
          {isFinished ? "FINISHED" : "LIVE"}
        </span>
      </div>

      {/* 1. TIC-TAC-TOE */}
      {session.gameType === "tic-tac-toe" && (
        <div>
          <div className="ym-game-subinfo">
            {isFinished
              ? "Match complete"
              : currentTurnId === currentUserId
              ? `Your turn (${st.symbols?.[currentUserId] || "X"})`
              : `Waiting for ${session.currentTurn?.name || "friend"}...`}
          </div>
          <div className="ym-ttt-grid">
            {(st.board || Array(9).fill(null)).map((cell, idx) => {
              const isWinCell = st.winningLine?.includes(idx);
              const disabled =
                busy ||
                isFinished ||
                Boolean(cell) ||
                (currentTurnId && currentTurnId !== currentUserId);
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={disabled}
                  className={`ym-ttt-cell ${cell === "X" ? "is-x" : cell === "O" ? "is-o" : ""} ${
                    isWinCell ? "is-win" : ""
                  }`}
                  onClick={() => act("move", { index: idx })}
                >
                  {cell || ""}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. ROCK PAPER SCISSORS */}
      {session.gameType === "rock-paper-scissors" && (
        <div>
          {!st.revealed ? (
            <>
              <div className="ym-game-subinfo">
                {st.picks?.[currentUserId]
                  ? `You locked in "${st.picks[currentUserId]}". Waiting for opponent...`
                  : "Make your secret throw:"}
              </div>
              <div className="ym-rps-row">
                {[
                  { id: "rock", emoji: "🪨", label: "Rock" },
                  { id: "paper", emoji: "📄", label: "Paper" },
                  { id: "scissors", emoji: "✂️", label: "Scissors" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={busy || Boolean(st.picks?.[currentUserId])}
                    className={`ym-rps-btn ${
                      st.picks?.[currentUserId] === opt.id ? "picked" : ""
                    }`}
                    onClick={() => act("pick", { choice: opt.id })}
                  >
                    <span style={{ fontSize: 20 }}>{opt.emoji}</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="ym-rps-reveal">
              <div className="ym-game-subinfo">{st.lastOutcome}</div>
              <div className="ym-rps-throws">
                {Object.entries(st.picks || {}).map(([uid, choice]) => (
                  <span key={uid} className="ym-rps-chip">
                    {uid === currentUserId ? "You" : uid === creatorId ? session.creator?.name : session.opponent?.name || "Friend"}:{" "}
                    <b>{choice}</b>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. TRUTH OR DARE (Featured!) */}
      {session.gameType === "truth-or-dare" && (
        <div className="ym-tod-card-body">
          <div className="ym-tod-meta-row">
            <span>Round #{st.round || 1}</span>
            <span>Mode: {(st.spice || "classic").toUpperCase()}</span>
            <span>
              Turn:{" "}
              <b>
                {st.activePlayerId === currentUserId
                  ? "YOU"
                  : st.activePlayerId === creatorId
                  ? session.creator?.name || "Player 1"
                  : session.opponent?.name || "Friend"}
              </b>
            </span>
          </div>

          {!isFinished && st.phase === "choose-type" && (
            <div className="ym-tod-choose">
              <div className="ym-game-subinfo">
                Pick a random prompt OR enter a custom Truth/Dare challenge!
              </div>
              <input
                type="text"
                className="ym-game-input"
                placeholder="Optional custom challenge..."
                value={customPromptInput}
                onChange={(e) => setCustomPromptInput(e.target.value)}
                maxLength={180}
              />
              <div className="ym-tod-btn-row">
                <button
                  type="button"
                  disabled={busy}
                  className="ym-tod-btn is-truth"
                  onClick={() =>
                    act("draw", { mode: "truth", customPrompt: customPromptInput })
                  }
                >
                  💬 TRUTH
                </button>
                <button
                  type="button"
                  disabled={busy}
                  className="ym-tod-btn is-dare"
                  onClick={() =>
                    act("draw", { mode: "dare", customPrompt: customPromptInput })
                  }
                >
                  🔥 DARE
                </button>
              </div>
            </div>
          )}

          {!isFinished && st.phase === "respond" && (
            <div className="ym-tod-prompt-box">
              <div className="ym-tod-badge-label">
                {st.mode === "dare" ? "🔥 DARE" : "💬 TRUTH"}
                {st.customPromptAuthor ? ` • by ${st.customPromptAuthor}` : ""}
              </div>
              <div className="ym-tod-prompt-text">{st.prompt}</div>
              <input
                type="text"
                className="ym-game-input"
                placeholder="Type your confession / reaction note..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                maxLength={180}
              />
              <div className="ym-tod-btn-row">
                <button
                  type="button"
                  disabled={busy}
                  className="ym-tod-btn is-complete"
                  onClick={() =>
                    act("resolve", { completed: true, answerNote: textInput })
                  }
                >
                  ✓ Completed (+1 pt)
                </button>
                <button
                  type="button"
                  disabled={busy}
                  className="ym-tod-btn is-chicken"
                  onClick={() =>
                    act("resolve", { completed: false, answerNote: textInput || "Chickened out!" })
                  }
                >
                  🐔 Chicken Out
                </button>
              </div>
            </div>
          )}

          {Array.isArray(st.history) && st.history.length > 0 && (
            <div className="ym-tod-history">
              {st.history.slice(-2).map((h, i) => (
                <div key={i} className="ym-tod-hist-item">
                  <span>
                    <b>{h.playerName}</b> ({h.mode}): {h.completed ? "✓" : "🐔"}
                    {h.answerNote ? ` "${h.answerNote}"` : ""}
                  </span>
                </div>
              ))}
            </div>
          )}

          {!isFinished && (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 700 }}>
                Your score: {st.scores?.[currentUserId] || 0}
              </span>
              <button
                type="button"
                disabled={busy}
                className="ym-game-mini-btn"
                onClick={() => act("finish")}
              >
                Finish & Score
              </button>
            </div>
          )}
        </div>
      )}

      {/* 4. WOULD YOU RATHER */}
      {session.gameType === "would-you-rather" && (
        <div>
          <div className="ym-wyr-options">
            {["A", "B"].map((optKey) => {
              const labelText = optKey === "A" ? st.question?.a : st.question?.b;
              const picked = st.choices?.[currentUserId] === optKey;
              return (
                <button
                  key={optKey}
                  type="button"
                  disabled={busy || isFinished || Boolean(st.choices?.[currentUserId])}
                  className={`ym-wyr-btn ${picked ? "picked" : ""}`}
                  onClick={() => act("choose", { choice: optKey })}
                >
                  <span className="ym-wyr-tag">{optKey}</span>
                  <span>{labelText}</span>
                </button>
              );
            })}
          </div>
          {!isFinished && st.choices?.[currentUserId] && (
            <div className="ym-game-subinfo" style={{ marginTop: 6 }}>
              You chose {st.choices[currentUserId]}. Waiting for your friend...
            </div>
          )}
          {isFinished && (
            <div className="ym-game-subinfo" style={{ marginTop: 6 }}>
              {st.matched
                ? "✨ Twin Minds! You both picked the same option!"
                : "⚡ Chaotic Opposites! You disagreed cleanly!"}
            </div>
          )}
        </div>
      )}

      {/* 5. GUESS THE EMOJI */}
      {session.gameType === "guess-the-emoji" && (
        <div>
          <div className="ym-emoji-stage">{st.puzzle?.emojis}</div>
          <div className="ym-game-subinfo">
            Category: <b>{st.puzzle?.category}</b>
            {st.hintRevealed ? ` • Hint: ${st.puzzle?.hint}` : ""}
          </div>
          {!isFinished ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (textInput.trim()) act("guess", { guess: textInput });
              }}
              style={{ display: "flex", gap: 6, marginTop: 6 }}
            >
              <input
                type="text"
                className="ym-game-input"
                placeholder="Type your guess..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
              />
              <button type="submit" disabled={busy} className="ym-game-mini-btn">
                Guess
              </button>
              {!st.hintRevealed && (
                <button
                  type="button"
                  disabled={busy}
                  className="ym-game-mini-btn"
                  onClick={() => act("hint")}
                >
                  Hint
                </button>
              )}
            </form>
          ) : (
            <div className="ym-game-subinfo">
              Answer: <b>{st.puzzle?.answer}</b> (Solved by {st.solvedByName})
            </div>
          )}
          {Array.isArray(st.guesses) && st.guesses.length > 0 && (
            <div className="ym-tod-history">
              {st.guesses.slice(-3).map((g, i) => (
                <div key={i} className="ym-tod-hist-item">
                  {g.name}: &ldquo;{g.text}&rdquo; {g.correct ? "✓" : "✗"}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. WORD BATTLE */}
      {session.gameType === "word-battle" && (
        <div>
          <div className="ym-word-rack">
            {(st.rack || "").split("").map((letter, idx) => (
              <span key={idx} className="ym-word-tile">
                {letter}
              </span>
            ))}
          </div>
          <div className="ym-game-subinfo">
            Your score: <b>{st.scores?.[currentUserId] || 0}</b> pts
            {opponentId ? ` • Peer: ${st.scores?.[opponentId] || 0} pts` : ""}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, margin: "6px 0" }}>
            {(st.submissions?.[currentUserId] || []).map((w, i) => (
              <span key={i} className="ym-rps-chip">
                {w.word} (+{w.points})
              </span>
            ))}
          </div>

          {!isFinished && !st.lockedPlayers?.includes(currentUserId) && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (textInput.trim()) act("submit-word", { word: textInput });
              }}
              style={{ display: "flex", gap: 6, marginTop: 6 }}
            >
              <input
                type="text"
                className="ym-game-input"
                placeholder="Word from tiles (3+ letters)..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
              />
              <button type="submit" disabled={busy} className="ym-game-mini-btn">
                Add
              </button>
              <button
                type="button"
                disabled={busy}
                className="ym-game-mini-btn"
                onClick={() => act("lock")}
              >
                Lock In
              </button>
            </form>
          )}
          {!isFinished && st.lockedPlayers?.includes(currentUserId) && (
            <div className="ym-game-subinfo">
              Locked in! Waiting for opponent to lock in...
            </div>
          )}
        </div>
      )}

      {/* 7. QUICK QUIZ */}
      {session.gameType === "quick-quiz" && (
        <div>
          {(st.questions || []).map((q, qIdx) => {
            const myPick = st.answers?.[currentUserId]?.[qIdx];
            return (
              <div key={qIdx} className="ym-quiz-block">
                <div className="ym-quiz-q">
                  Q{qIdx + 1}: {q.q}
                </div>
                <div className="ym-quiz-opts">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = myPick === optIdx;
                    const isCorrectReveal =
                      isFinished && q.correctIndex === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={busy || myPick !== undefined || isFinished}
                        className={`ym-quiz-opt ${isPicked ? "picked" : ""} ${
                          isCorrectReveal ? "correct" : ""
                        }`}
                        onClick={() =>
                          act("answer", { questionIndex: qIdx, optionIndex: optIdx })
                        }
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <div className="ym-game-subinfo" style={{ marginTop: 6 }}>
            Your score: <b>{st.scores?.[currentUserId] || 0}/3</b>
            {isFinished && opponentId
              ? ` • Peer: ${st.scores?.[opponentId] || 0}/3`
              : ""}
          </div>
        </div>
      )}

      {localError && <div className="ym-game-error">{localError}</div>}
      {renderFooterStatus()}
    </div>
  );
};

export default InChatGameCard;
