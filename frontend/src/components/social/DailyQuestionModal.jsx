import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../config";
import PixelAvatar from "../avatar/PixelAvatar";

const DailyQuestionModal = ({
  isOpen,
  onClose,
  token,
  selectedChat,
  onShareAnswerToChat,
}) => {
  const [questionData, setQuestionData] = useState(null);
  const [myAnswer, setMyAnswer] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState("");

  useEffect(() => {
    if (!isOpen || !token) return;
    let active = true;
    axios
      .get(`${API_BASE_URL}/api/daily-question`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (!active) return;
        setQuestionData(res.data);
        setMyAnswer(res.data.myAnswer || "");
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isOpen, token]);

  if (!isOpen) return null;

  const handleSave = async (e) => {
    e.preventDefault();
    if (!myAnswer.trim() || saving) return;
    setSaving(true);
    setSavedFeedback("");
    try {
      const { data } = await axios.post(
        `${API_BASE_URL}/api/daily-question`,
        { answer: myAnswer },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setQuestionData(data);
      setSavedFeedback("Saved to today's wall!");
    } catch {
      setSavedFeedback("Could not save answer right now.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card ym-arcade-modal"
        style={{ maxWidth: 560, maxHeight: "86vh", overflowY: "auto" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <div>
            <h3 className="modal-title" style={{ marginBottom: 2 }}>
              ✨ Daily Question
            </h3>
            <p className="modal-subtitle">
              Today&apos;s conversation starter ({questionData?.dateKey || "Today"})
            </p>
          </div>
          <button type="button" className="ym-icon-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="ym-dq-prompt-box">
          {questionData?.questionText || "Loading today's question..."}
        </div>

        <form onSubmit={handleSave} style={{ marginTop: 12 }}>
          <textarea
            rows={2}
            className="ym-game-input"
            style={{ width: "100%", padding: 10, resize: "vertical" }}
            placeholder="Write your honest or funny answer..."
            maxLength={240}
            value={myAnswer}
            onChange={(e) => setMyAnswer(e.target.value)}
          />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--ym-accent-pink-deep)" }}>
              {savedFeedback}
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="submit" disabled={saving} className="btn-secondary">
                {saving ? "Saving..." : "Save Answer"}
              </button>
              {selectedChat && myAnswer.trim() && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    onShareAnswerToChat({
                      questionText: questionData?.questionText,
                      answerText: myAnswer.trim(),
                      dateKey: questionData?.dateKey,
                    });
                    onClose();
                  }}
                >
                  Share to Active Chat →
                </button>
              )}
            </div>
          </div>
        </form>

        <div style={{ marginTop: 16 }}>
          <h4 style={{ fontSize: 12, fontWeight: 800, marginBottom: 8 }}>
            Friends&apos; Answers ({questionData?.answers?.length || 0})
          </h4>
          <div className="ym-dq-answers-list">
            {(questionData?.answers || []).length === 0 ? (
              <div style={{ fontSize: 12, opacity: 0.75 }}>
                Be the first friend to answer today&apos;s prompt!
              </div>
            ) : (
              questionData.answers.map((item) => (
                <div key={item._id} className="ym-dq-answer-item">
                  <PixelAvatar
                    config={item.user?.avatarConfig}
                    seed={item.user?._id || item.user?.name}
                    borderStyle={item.user?.avatarBorder}
                    size={32}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 800 }}>
                      {item.user?.name || "Friend"}
                    </div>
                    <div style={{ fontSize: 12.5 }}>{item.answer}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyQuestionModal;
