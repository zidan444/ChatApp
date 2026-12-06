import React, { useRef, useState, useEffect } from "react";
import { UserAvatar } from "./LeftSidebar";
import { formatMessageTime, formatMessageDate } from "../../utils/dateFormat";
import ChatSkyDecorations from "./ChatSkyDecorations";
import ChatThemeBackdrop from "./ChatThemeBackdrop";
import { CHAT_THEMES } from "../../utils/chatThemes";
import InChatGameCard from "../games/InChatGameCard";
import PixelStatusIcon from "../social/PixelStatusIcon";

const QUICK_EMOJIS = ["😊", "👍", "✨", "❤️", "🔥", "🎉", "🎧", "💻", "🌙", "☕", "😎", "🚀"];
const REACTION_EMOJIS = ["👍", "❤️", "😂", "✨", "🔥"];

const isImageAttachment = (att) => {
  if (!att?.url) return false;
  if (att.url.startsWith("data:image/")) return true;
  return /\.(png|jpe?g|gif|webp|svg)$/i.test(att.filename || att.url);
};

const ChatWindow = ({
  isDark,
  onToggleTheme,
  sfxEnabled,
  onToggleSfx,
  selectedChat,
  currentUserId,
  onlineUsers,
  messages,
  loadingMessages,
  isTyping,
  typingChatId,
  messageText,
  onMessageChange,
  onSendMessage,
  pendingAttachments,
  onAddAttachment,
  onRemoveAttachment,
  showChatSearch,
  onToggleChatSearch,
  chatSearchKeyword,
  onChatSearchChange,
  onStartCall,
  onOpenGroupInfo,
  onMobileBack,
  onToggleMobileContactDrawer,
  onOpenNewChat,
  reactionsMap,
  onAddReaction,
  messagesEndRef,
  onSelectChatTheme,
  onOpenGamesLauncher,
  onStartGame,
  onOpenLeaderboard,
  getChatTitleAndUser,
  getEntityId,
}) => {
  const [showEmojiTray, setShowEmojiTray] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showThemeModal, setShowThemeModal] = useState(false);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const moreMenuRef = useRef(null);
  const composerRef = useRef(null);

  useEffect(() => {
    if (!showMoreMenu && !showEmojiTray) return;
    const handleOutside = (e) => {
      if (showMoreMenu && moreMenuRef.current && !moreMenuRef.current.contains(e.target)) {
        setShowMoreMenu(false);
      }
      if (showEmojiTray && composerRef.current && !composerRef.current.contains(e.target)) {
        setShowEmojiTray(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setShowMoreMenu(false);
        setShowEmojiTray(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [showMoreMenu, showEmojiTray]);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Please select a file smaller than 2 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      onAddAttachment({ url: reader.result, filename: file.name });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSendMessage(e);
    }
  };

  const chatInfo = selectedChat ? getChatTitleAndUser(selectedChat) : null;
  const isGroup = selectedChat?.isGroup;
  const headerTitle = selectedChat
    ? isGroup
      ? selectedChat.name || chatInfo.title
      : chatInfo.title
    : "DreamChat";
  const isOnline =
    selectedChat &&
    !isGroup &&
    chatInfo?.primaryOther &&
    onlineUsers.includes(getEntityId(chatInfo.primaryOther));

  const filteredMessages = messages.filter((msg) => {
    if (!chatSearchKeyword.trim()) return true;
    return msg.content?.toLowerCase().includes(chatSearchKeyword.trim().toLowerCase());
  });

  return (
    <main className="ym-panel ym-chat-window">
      {/* Pink Desktop Window Header */}
      <header className="ym-chat-header">
        <div className="ym-chat-header-left">
          {selectedChat && (
            <button
              type="button"
              className="ym-icon-btn ym-mobile-back-btn"
              onClick={onMobileBack}
              aria-label="Back to chats"
            >
              ←
            </button>
          )}

          {selectedChat ? (
            <>
              <div
                className="ym-avatar-wrap"
                onClick={() => isGroup && onOpenGroupInfo()}
                style={{ cursor: isGroup ? "pointer" : "default" }}
              >
                <UserAvatar
                  src={isGroup ? selectedChat.avatar : chatInfo?.primaryOther?.avatar}
                  avatarConfig={chatInfo?.primaryOther?.avatarConfig}
                  seed={getEntityId(chatInfo?.primaryOther) || headerTitle}
                  borderStyle={chatInfo?.primaryOther?.avatarBorder}
                  isGroup={isGroup}
                  fallback={headerTitle}
                  size={40}
                />
                {isOnline && <span className="ym-online-dot" />}
              </div>
              <div
                style={{ minWidth: 0, cursor: isGroup ? "pointer" : "default" }}
                onClick={() => isGroup && onOpenGroupInfo()}
              >
                <div className="ym-chat-peer-name">{headerTitle}</div>
                <div className="ym-chat-peer-status">
                  <span
                    className="ym-status-pill-dot"
                    style={{
                      background: isGroup
                        ? "var(--ym-accent-lavender)"
                        : isOnline
                        ? "var(--ym-online)"
                        : "var(--ym-text-secondary)",
                    }}
                  />
                  <span>
                    {isGroup
                      ? `${selectedChat.participants?.length || 0} members`
                      : isOnline
                      ? "Online"
                      : "Offline"}
                  </span>
                  {!isGroup && chatInfo?.primaryOther?.statusMessage && (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        marginLeft: 6,
                        opacity: 0.88,
                      }}
                    >
                      • <PixelStatusIcon icon={chatInfo.primaryOther.statusIcon} size={11} />
                      <span>{chatInfo.primaryOther.statusMessage}</span>
                    </span>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="ym-chat-peer-name">DreamChat Messenger</div>
          )}
        </div>

        {/* Header Action Icons + Sun/Moon Theme Switch */}
        <div className="ym-chat-header-actions">
          {selectedChat && (
            <>
              <button
                type="button"
                className="ym-icon-btn"
                onClick={onToggleChatSearch}
                title="Search conversation"
                aria-label="Search conversation"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
                  <path d="M20 20L16.2 16.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </button>

              <button
                type="button"
                className="ym-icon-btn"
                onClick={onOpenGamesLauncher}
                title="Play Mini-Games in Chat"
                aria-label="Play Mini-Games"
              >
                🎮
              </button>

              <button
                type="button"
                className="ym-icon-btn"
                onClick={() => onStartCall("voice")}
                title="Voice Call"
                aria-label="Voice Call"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </button>

              <button
                type="button"
                className="ym-icon-btn ym-mobile-info-btn"
                onClick={onToggleMobileContactDrawer}
                title="Contact Info"
                aria-label="Contact Info"
              >
                ⓘ
              </button>

              <div ref={moreMenuRef} style={{ position: "relative", display: "inline-flex" }}>
                <button
                  type="button"
                  className="ym-icon-btn"
                  onClick={() => setShowMoreMenu((m) => !m)}
                  title="More options"
                  aria-label="More options"
                >
                  •••
                </button>

                {showMoreMenu && (
                  <div className="ym-more-menu">
                    {isGroup && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowMoreMenu(false);
                          onOpenGroupInfo();
                        }}
                      >
                        Group Info & Members
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreMenu(false);
                        onToggleMobileContactDrawer();
                      }}
                    >
                      Contact Details
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreMenu(false);
                        onToggleChatSearch();
                      }}
                    >
                      {showChatSearch ? "Hide Search" : "Find in Chat"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreMenu(false);
                        setShowThemeModal(true);
                      }}
                    >
                      Chat Theme
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowMoreMenu(false);
                        onOpenLeaderboard();
                      }}
                    >
                      Arcade Leaderboard
                    </button>
                    <button
                      type="button"
                      onClick={onToggleSfx}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span>Sound Effects</span>
                      <span style={{ fontWeight: 700 }}>
                        {sfxEnabled ? "ON" : "OFF"}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Sleek Animated Sun / Crescent Moon Theme Switch */}
          <button
            type="button"
            className={`ym-theme-toggle ${isDark ? "is-dark" : "is-light"}`}
            onClick={onToggleTheme}
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <span className="ym-toggle-track">
              <span className="ym-toggle-thumb">
                {isDark ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
                      fill="#211B39"
                      stroke="#211B39"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="4.5" fill="#F9D58C" stroke="#30243D" strokeWidth="2" />
                    <path
                      d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                      stroke="#30243D"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </span>
            </span>
            <span className="ym-toggle-label">{isDark ? "Dark" : "Light"}</span>
          </button>
        </div>
      </header>

      {/* In-Chat Search */}
      {selectedChat && showChatSearch && (
        <div className="ym-inchat-search">
          <input
            type="text"
            className="ym-search-input"
            style={{ paddingLeft: "12px" }}
            placeholder="Search messages in this chat..."
            value={chatSearchKeyword}
            onChange={onChatSearchChange}
          />
        </div>
      )}

      {/* Main Chat Canvas (Preserves app theme; optional per-chat theme scopes only inside .ym-messages-stage) */}
      <div className="ym-canvas-wrap">
        <div
          className={`ym-messages-stage ${
            selectedChat?.chatTheme && selectedChat.chatTheme !== "default"
              ? `ym-chat-theme-${selectedChat.chatTheme}`
              : ""
          }`}
        >
          <ChatSkyDecorations isDark={isDark} />
          <ChatThemeBackdrop themeId={selectedChat?.chatTheme} />

          {selectedChat ? (
            <div className="ym-messages-scroll">
              {loadingMessages ? (
                <div className="ym-date-pill">Loading messages...</div>
              ) : filteredMessages.length === 0 ? (
                <div className="ym-date-pill">
                  Say hello to start the conversation!
                </div>
              ) : (
                filteredMessages.map((msg, index) => {
                  const senderId = getEntityId(msg?.sender);
                  const isOwn = senderId === currentUserId;
                  const prevMsg = index > 0 ? filteredMessages[index - 1] : null;
                  const prevSenderId = getEntityId(prevMsg?.sender);
                  const sameSender = prevSenderId === senderId;

                  const msgDate = msg.createdAt ? formatMessageDate(msg.createdAt) : "";
                  const prevDate = prevMsg?.createdAt
                    ? formatMessageDate(prevMsg.createdAt)
                    : "";
                  const showDatePill = index === 0 || (msgDate && msgDate !== prevDate);
                  const reactions = reactionsMap[msg._id] || [];

                  return (
                    <React.Fragment key={`${msg._id || "m"}-${index}`}>
                      {showDatePill && msgDate && (
                        <div className="ym-date-pill">{msgDate}</div>
                      )}
                      <div
                        className={`ym-msg-row ${isOwn ? "outgoing" : "incoming"} ${
                          sameSender && !showDatePill ? "grouped" : "new-sender"
                        }`}
                      >
                        {!isOwn && isGroup && !sameSender && (
                          <span className="ym-msg-sender-label">
                            {msg.sender?.name || "Member"}
                          </span>
                        )}

                        <div className="ym-reaction-picker">
                          {REACTION_EMOJIS.map((emoji) => (
                            <button
                              key={emoji}
                              type="button"
                              onClick={() => onAddReaction(msg._id, emoji)}
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>

                        <div className="ym-msg-bubble-row">
                          {!isOwn && (
                            <div className="ym-msg-avatar-slot">
                              {!sameSender || showDatePill ? (
                                <UserAvatar
                                  avatarConfig={msg.sender?.avatarConfig}
                                  seed={senderId || msg.sender?.name}
                                  borderStyle={msg.sender?.avatarBorder}
                                  fallback={msg.sender?.name}
                                  size={28}
                                />
                              ) : null}
                            </div>
                          )}
                          <div className="ym-bubble">
                          {Array.isArray(msg.attachments) &&
                            msg.attachments.map((att, aIdx) =>
                              isImageAttachment(att) ? (
                                <a
                                  key={aIdx}
                                  href={att.url}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <img
                                    src={att.url}
                                    alt={att.filename || "Shared image"}
                                    className="ym-msg-attachment-img"
                                  />
                                </a>
                              ) : (
                                <a
                                  key={aIdx}
                                  href={att.url}
                                  download={att.filename || "file"}
                                  className="ym-msg-attachment-file"
                                >
                                  <span>📄</span>
                                  <span>{att.filename || "Attachment"}</span>
                                </a>
                              )
                            )}

                          {msg.messageType === "game" && msg.gameSession ? (
                            <InChatGameCard
                              session={msg.gameSession}
                              currentUserId={currentUserId}
                              onQuickRematch={(gType) => onStartGame(gType, {})}
                            />
                          ) : msg.messageType === "daily-question" && msg.meta ? (
                            <div className="ym-dq-shared-card">
                              <div className="ym-dq-shared-tag">✨ DAILY QUESTION</div>
                              <div className="ym-dq-shared-q">{msg.meta.questionText}</div>
                              <div className="ym-dq-shared-a">&ldquo;{msg.meta.answerText}&rdquo;</div>
                            </div>
                          ) : (
                            msg.content && (
                              <span className="ym-bubble-content">{msg.content}</span>
                            )
                          )}

                          <span className="ym-bubble-meta">
                            <span>{formatMessageTime(msg.createdAt)}</span>
                            {isOwn && (
                              <span style={{ color: "var(--ym-accent-blue)" }}>✓✓</span>
                            )}
                          </span>
                          </div>
                        </div>

                        {reactions.length > 0 && (
                          <div className="ym-reaction-pills">
                            {reactions.map((r, rIdx) => (
                              <span key={rIdx} className="ym-reaction-pill">
                                {r}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </React.Fragment>
                  );
                })
              )}

              {isTyping && typingChatId === selectedChat._id && (
                <div className="ym-typing-bubble" aria-label="Typing">
                  <span className="ym-typing-dot" />
                  <span className="ym-typing-dot" />
                  <span className="ym-typing-dot" />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          ) : (
            <div className="ym-empty-chat">
              <div className="ym-empty-card">
                <h2>Welcome to DreamChat</h2>
                <p>
                  Pick any conversation or registered user from the left sidebar to
                  start chatting!
                </p>
                <button
                  type="button"
                  className="ym-new-chat-btn"
                  onClick={onOpenNewChat}
                >
                  + Start a New Chat
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Composer */}
        {selectedChat && (
          <div ref={composerRef} className="ym-composer-area">
              {pendingAttachments.length > 0 && (
                <div className="ym-pending-attachments">
                  {pendingAttachments.map((att, idx) => (
                    <span key={idx} className="ym-pending-chip">
                      <span>{isImageAttachment(att) ? "🖼️" : "📎"}</span>
                      <span>{att.filename}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveAttachment(idx)}
                        style={{
                          background: "none",
                          border: "none",
                          color: "inherit",
                          cursor: "pointer",
                          fontWeight: 700,
                        }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {showEmojiTray && (
                <div className="ym-emoji-tray">
                  {QUICK_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() =>
                        onMessageChange({
                          target: { value: messageText + emoji },
                        })
                      }
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}

              <form className="ym-composer-box" onSubmit={onSendMessage}>
                <button
                  type="button"
                  className="ym-composer-icon-btn"
                  onClick={() => setShowEmojiTray((v) => !v)}
                  title="Insert emoji"
                  aria-label="Insert emoji"
                >
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
                    <circle cx="9" cy="10" r="1.2" fill="currentColor" />
                    <circle cx="15" cy="10" r="1.2" fill="currentColor" />
                    <path d="M8.5 14.5C9.5 16.2 14.5 16.2 15.5 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>

                <button
                  type="button"
                  className="ym-composer-icon-btn"
                  onClick={onOpenGamesLauncher}
                  title="Send a Mini-Game"
                  aria-label="Send a Mini-Game"
                >
                  <span style={{ fontSize: 15, lineHeight: 1 }}>🎮</span>
                </button>

                <button
                  type="button"
                  className="ym-composer-icon-btn"
                  onClick={() => fileInputRef.current?.click()}
                  title="Attach file"
                  aria-label="Attach file"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  className="ym-composer-icon-btn"
                  onClick={() => imageInputRef.current?.click()}
                  title="Upload image"
                  aria-label="Upload image"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="2" />
                    <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" />
                    <path d="M21 15l-5-5L5 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  style={{ display: "none" }}
                  onChange={handleFileSelect}
                />
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleFileSelect}
                />

                <textarea
                  rows={1}
                  className="ym-composer-input"
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={onMessageChange}
                  onKeyDown={handleKeyDown}
                />

                <button
                  type="submit"
                  className="ym-send-btn"
                  disabled={!messageText.trim() && pendingAttachments.length === 0}
                  aria-label="Send message"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>
            </div>
        )}
      </div>

      {/* PER-CONVERSATION CUSTOM CHAT THEME MODAL */}
      {showThemeModal && selectedChat && (
        <div className="modal-backdrop" onClick={() => setShowThemeModal(false)}>
          <div
            className="modal-card"
            style={{ maxWidth: 540 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <h3 className="modal-title">Conversation Theme</h3>
              <button
                type="button"
                className="ym-icon-btn"
                onClick={() => setShowThemeModal(false)}
              >
                ×
              </button>
            </div>
            <p className="modal-subtitle" style={{ marginBottom: 14 }}>
              Customize this chat&apos;s backdrop without changing the rest of DreamChat
            </p>

            <div className="ym-theme-picker-grid">
              {CHAT_THEMES.map((t) => {
                const active = (selectedChat.chatTheme || "default") === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`ym-theme-option ${active ? "active" : ""}`}
                    onClick={() => {
                      onSelectChatTheme(t.id);
                      setShowThemeModal(false);
                    }}
                  >
                    <span
                      className="ym-theme-swatch"
                      style={{ background: t.swatch }}
                    />
                    <span className="ym-theme-option-name">{t.name}</span>
                    <span className="ym-theme-option-desc">{t.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default ChatWindow;
