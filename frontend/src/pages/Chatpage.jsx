// src/pages/Chatpage.jsx
import React, { useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import io from "socket.io-client";
import { SOCKET_URL, API_BASE_URL } from "../config";
import { useNavigate } from "react-router-dom";

import { logout, updateProfile } from "../store/authSlice";
import {
  fetchChats,
  setSelectedChat,
  addIncomingMessage,
  fetchMessages,
  sendMessage,
  accessChat,
  createGroupChat,
  leaveGroup,
  deleteGroup,
  renameGroup,
  updateChatTheme,
  applyChatThemeUpdate,
  createGameSession,
  applyGameUpdate,
} from "../store/chatSlice";
import MiniGamesLauncherModal from "../components/games/MiniGamesLauncherModal";
import LeaderboardModal from "../components/games/LeaderboardModal";
import DailyQuestionModal from "../components/social/DailyQuestionModal";
import { searchUsers, clearUserSearch, fetchAllUsers } from "../store/userSlice";
import {
  playKeyPressSound,
  playSendSound,
  playBeepSound,
  setSoundEnabled,
} from "../utils/retroAudio";
import { playAbqCallIntro, stopAbqCallIntro } from "../utils/abqCallAudio";
import { useY2KTheme } from "../utils/useY2KTheme";
import LeftSidebar, { UserAvatar } from "../components/chat/LeftSidebar";
import ChatWindow from "../components/chat/ChatWindow";
import ContactInfoPanel from "../components/chat/ContactInfoPanel";
import "../styles/y2kMessenger.css";

let socket;

const getEntityId = (entity) => {
  if (!entity) return null;
  if (typeof entity === "string") return entity;
  if (typeof entity === "object") {
    const value = entity._id || entity.id;
    return value ? value.toString() : null;
  }
  return null;
};

const ChatPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useY2KTheme();

  const { user, token } = useSelector((state) => state.auth);
  const currentUserId = getEntityId(user);

  const { chats, selectedChat, messages, loadingMessages } = useSelector(
    (state) => state.chat
  );
  const { searchResults, loading: userSearchLoading, allUsers, loadingAllUsers } = useSelector(
    (state) => state.users
  );

  const [messageText, setMessageText] = useState("");
  const [pendingAttachments, setPendingAttachments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchMode, setSearchMode] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typingChatId, setTypingChatId] = useState(null);
  const [globalError, setGlobalError] = useState(null);

  // In-chat search & reactions
  const [showChatSearch, setShowChatSearch] = useState(false);
  const [chatSearchKeyword, setChatSearchKeyword] = useState("");
  const [reactionsMap, setReactionsMap] = useState({});

  // Mobile/Tablet Contact Drawer & WhatsApp-style Mobile Navigation ("list" | "chat")
  const [showContactDrawer, setShowContactDrawer] = useState(false);
  const [mobileView, setMobileView] = useState("list");
  const [viewportHeight, setViewportHeight] = useState(null);

  // Mini-Games, Leaderboard, Daily Question & Optional Friendship Score
  const [showGamesLauncher, setShowGamesLauncher] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showDailyQuestion, setShowDailyQuestion] = useState(false);
  const [dailyQuestionText, setDailyQuestionText] = useState("");
  const [showFriendshipScore, setShowFriendshipScore] = useState(() => {
    if (user && typeof user.showFriendshipScore === "boolean") {
      return user.showFriendshipScore;
    }
    try {
      const saved = localStorage.getItem("dreamchat_friendship");
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  // Sound Effects Setting (persisted)
  const [sfxEnabled, setSfxEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem("dreamchat_sfx");
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  // Call Console Modal States
  const [showCallModal, setShowCallModal] = useState(false);
  const [callType, setCallType] = useState("voice");
  const [callStatus, setCallStatus] = useState("ringing"); // "ringing" | "connected"
  const [callTimer, setCallTimer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const hasPlayedCallIntroRef = useRef(false);
  const ringingTimeoutRef = useRef(null);

  // New Chat / Group Modals
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [newChatTab, setNewChatTab] = useState("direct");
  const [modalSearch, setModalSearch] = useState("");
  const [groupName, setGroupName] = useState("");
  const [selectedGroupUsers, setSelectedGroupUsers] = useState([]);
  const [createGroupError, setCreateGroupError] = useState(null);

  const [showGroupInfo, setShowGroupInfo] = useState(false);
  const [showEditGroupModal, setShowEditGroupModal] = useState(false);
  const [editGroupName, setEditGroupName] = useState("");

  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Sync sound setting & cleanup on unmount
  useEffect(() => {
    setSoundEnabled(sfxEnabled);
    try {
      localStorage.setItem("dreamchat_sfx", String(sfxEnabled));
    } catch {
      // ignore
    }
    if (!sfxEnabled) {
      stopAbqCallIntro();
    }
  }, [sfxEnabled]);

  useEffect(() => {
    const updateVh = () => {
      if (window.visualViewport) {
        setViewportHeight(Math.round(window.visualViewport.height));
      } else {
        setViewportHeight(window.innerHeight);
      }
    };
    updateVh();
    window.visualViewport?.addEventListener("resize", updateVh);
    window.addEventListener("resize", updateVh);
    return () => {
      window.visualViewport?.removeEventListener("resize", updateVh);
      window.removeEventListener("resize", updateVh);
    };
  }, []);

  useEffect(() => {
    return () => {
      stopAbqCallIntro();
      if (ringingTimeoutRef.current) clearTimeout(ringingTimeoutRef.current);
    };
  }, []);

  // Call timer interval (starts once recipient answers / call connects)
  useEffect(() => {
    let timer;
    if (showCallModal && callStatus === "connected") {
      timer = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setCallTimer(0);
    }
    return () => clearInterval(timer);
  }, [showCallModal, callStatus]);

  // Auto scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Initial chats, users, & daily question load
  useEffect(() => {
    if (token) {
      dispatch(fetchChats());
      dispatch(fetchAllUsers());
      axios
        .get(`${API_BASE_URL}/api/daily-question`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          if (res.data?.questionText) {
            setDailyQuestionText(res.data.questionText);
          }
        })
        .catch(() => {});
    }
  }, [token, dispatch]);

  useEffect(() => {
    if (user && typeof user.showFriendshipScore === "boolean") {
      setShowFriendshipScore(user.showFriendshipScore);
    }
  }, [user]);

  // Socket setup
  useEffect(() => {
    if (!token || !user) return;

    socket = io(SOCKET_URL, {
      withCredentials: true,
      auth: { token },
    });

    socket.emit("setup", currentUserId);

    socket.on("onlineUsers", (users) => {
      setOnlineUsers(users);
    });

    socket.on("typing", ({ chatId, typing }) => {
      if (typing) {
        setTypingChatId(chatId);
        setIsTyping(true);
      } else {
        setIsTyping(false);
        setTypingChatId(null);
      }
    });

    socket.on("messageReceived", (message) => {
      const senderId = getEntityId(message?.sender) || message?.senderId;
      if (senderId && senderId === currentUserId) return;

      playBeepSound(1100, 0.08);
      dispatch(addIncomingMessage(message));
    });

    socket.on("chatThemeUpdated", (updatedChat) => {
      dispatch(applyChatThemeUpdate(updatedChat));
    });

    socket.on("gameUpdated", (updatedGame) => {
      dispatch(applyGameUpdate(updatedGame));
    });

    return () => {
      if (socket) socket.disconnect();
    };
  }, [token, user, currentUserId, dispatch]);

  const handleSelectChat = (chat) => {
    playBeepSound(900);
    dispatch(setSelectedChat(chat));
    dispatch(fetchMessages(chat._id));
    setMobileView("chat");
    setShowChatSearch(false);
    setChatSearchKeyword("");
    if (socket) {
      socket.emit("joinChat", chat._id);
    }
  };

  const handleStartGame = async (gameType, options = {}) => {
    if (!selectedChat) return;
    playBeepSound(1150);
    const res = await dispatch(
      createGameSession({ chatId: selectedChat._id, gameType, options })
    );
    if (createGameSession.rejected.match(res)) {
      setGlobalError(res.payload || "Could not launch game right now");
    }
  };

  const handleShareDailyAnswer = async ({ questionText, answerText, dateKey }) => {
    if (!selectedChat) return;
    playSendSound();
    await dispatch(
      sendMessage({
        chatId: selectedChat._id,
        content: `Daily Question: ${questionText} — "${answerText}"`,
        messageType: "daily-question",
        meta: { questionText, answerText, dateKey },
      })
    );
  };

  const handleToggleFriendshipScore = () => {
    const next = !showFriendshipScore;
    setShowFriendshipScore(next);
    try {
      localStorage.setItem("dreamchat_friendship", String(next));
    } catch {
      // ignore
    }
    if (user) {
      dispatch(updateProfile({ showFriendshipScore: next }));
    }
  };

  const handleAccessUserChat = async (userId) => {
    playBeepSound(1000);
    const res = await dispatch(accessChat(userId));
    if (accessChat.fulfilled.match(res)) {
      const chat = res.payload;
      dispatch(setSelectedChat(chat));
      dispatch(fetchMessages(chat._id));
      setMobileView("chat");
      if (socket) socket.emit("joinChat", chat._id);
      setSearchMode(false);
      setSearchTerm("");
      dispatch(clearUserSearch());
      setShowNewChatModal(false);
    }
  };

  const handleSearchChange = (e) => {
    playKeyPressSound();
    const value = e.target.value;
    setSearchTerm(value);

    if (!value.trim()) {
      setSearchMode(false);
      dispatch(clearUserSearch());
      return;
    }

    setSearchMode(true);
    dispatch(searchUsers(value.trim()));
  };

  const handleSendMessage = async (e) => {
    if (e) e.preventDefault();
    if ((!messageText.trim() && pendingAttachments.length === 0) || !selectedChat) {
      return;
    }

    playSendSound();
    const res = await dispatch(
      sendMessage({
        chatId: selectedChat._id,
        content: messageText.trim(),
        attachments: pendingAttachments.length > 0 ? pendingAttachments : undefined,
      })
    );

    if (sendMessage.fulfilled.match(res)) {
      const newMessage = res.payload;
      setMessageText("");
      setPendingAttachments([]);
      if (globalError) setGlobalError(null);

      if (socket && newMessage) {
        socket.emit("newMessage", newMessage);
      }
    } else {
      setGlobalError(res?.payload || "Failed to send message. Please try again.");
    }
  };

  const handleTyping = (e) => {
    playKeyPressSound();
    const value = e.target.value;
    setMessageText(value);

    if (!selectedChat || !socket) return;

    socket.emit("typing", { chatId: selectedChat._id, typing: true });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("typing", { chatId: selectedChat._id, typing: false });
    }, 2000);
  };

  const getChatTitleAndUser = (chat) => {
    if (!chat) return { title: "", primaryOther: null };
    if (!chat.isGroup) {
      const other = (chat.participants || []).find(
        (p) => getEntityId(p) !== currentUserId
      );
      const title = other ? other.name : "Chat";
      return { title, primaryOther: other };
    }
    const others = (chat.participants || []).filter(
      (p) => getEntityId(p) !== currentUserId
    );
    const title = others.map((p) => p.name).join(", ");
    const primaryOther = others[0] || null;
    return { title, primaryOther };
  };

  const getGroupAdminId = (chat) => getEntityId(chat?.groupAdmin);

  const toggleUserInGroup = (u) => {
    playBeepSound(700);
    const id = getEntityId(u);
    if (!id) return;
    const normalized = { ...u, _id: id };
    setSelectedGroupUsers((prev) => {
      const exists = prev.find((x) => getEntityId(x) === id);
      if (exists) {
        return prev.filter((x) => getEntityId(x) !== id);
      }
      setCreateGroupError(null);
      return [...prev, normalized];
    });
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();

    if (!groupName.trim() || selectedGroupUsers.length < 2) {
      setCreateGroupError("Group name and at least 2 users are required.");
      return;
    }

    const userIds = Array.from(
      new Set(
        selectedGroupUsers
          .map((u) => getEntityId(u))
          .filter((val) => typeof val === "string" && val.length > 0)
      )
    );
    const result = await dispatch(
      createGroupChat({ name: groupName.trim(), users: userIds })
    );

    if (createGroupChat.fulfilled.match(result)) {
      setCreateGroupError(null);
      const chat = result.payload;
      dispatch(setSelectedChat(chat));
      dispatch(fetchMessages(chat._id));
      setMobileView("chat");

      if (socket) socket.emit("joinChat", chat._id);

      setShowNewChatModal(false);
      setGroupName("");
      setSelectedGroupUsers([]);
      setModalSearch("");
    } else {
      setCreateGroupError(result.payload || "Failed to create group.");
    }
  };

  const handleSaveEditGroup = async (e) => {
    e.preventDefault();
    if (!selectedChat || !selectedChat.isGroup) return;
    const name = editGroupName.trim();
    if (!name) return;
    const res = await dispatch(renameGroup({ chatId: selectedChat._id, name }));
    if (renameGroup.fulfilled.match(res)) {
      setShowEditGroupModal(false);
    } else {
      setGlobalError(res.payload || "Failed to rename group.");
    }
  };

  const handleLeaveGroup = async () => {
    if (!selectedChat || !selectedChat.isGroup) return;
    if (!window.confirm("Are you sure you want to leave this group?")) return;

    const res = await dispatch(leaveGroup(selectedChat._id));
    if (leaveGroup.fulfilled.match(res)) {
      setShowGroupInfo(false);
      setMobileView("list");
      dispatch(setSelectedChat(null));
      dispatch(fetchChats());
    } else {
      setGlobalError(res.payload || "Failed to leave group.");
    }
  };

  const handleDeleteGroup = async () => {
    if (!selectedChat || !selectedChat.isGroup) return;
    if (!window.confirm("Are you sure you want to delete this group?")) return;

    const res = await dispatch(deleteGroup(selectedChat._id));
    if (deleteGroup.fulfilled.match(res)) {
      setShowGroupInfo(false);
      setMobileView("list");
      dispatch(setSelectedChat(null));
      dispatch(fetchChats());
    } else {
      setGlobalError(res.payload || "Failed to delete group.");
    }
  };

  const handleToggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      if (next) {
        playBeepSound(1050);
      } else {
        stopAbqCallIntro();
      }
      return next;
    });
  };

  const handleAnswerCall = () => {
    stopAbqCallIntro();
    if (ringingTimeoutRef.current) {
      clearTimeout(ringingTimeoutRef.current);
      ringingTimeoutRef.current = null;
    }
    playBeepSound(1100);
    setCallStatus("connected");
  };

  const handleCloseCallModal = () => {
    stopAbqCallIntro();
    if (ringingTimeoutRef.current) {
      clearTimeout(ringingTimeoutRef.current);
      ringingTimeoutRef.current = null;
    }
    playBeepSound(500);
    setShowCallModal(false);
    setCallStatus("ringing");
    hasPlayedCallIntroRef.current = false;
  };

  const handleStartCall = (type) => {
    if (showCallModal) return;
    if (ringingTimeoutRef.current) {
      clearTimeout(ringingTimeoutRef.current);
      ringingTimeoutRef.current = null;
    }
    setCallType(type);
    setCallStatus("ringing");
    setIsMuted(false);
    setIsVideoOff(false);
    setShowCallModal(true);
    hasPlayedCallIntroRef.current = false;

    if (type === "voice" && sfxEnabled && !hasPlayedCallIntroRef.current) {
      hasPlayedCallIntroRef.current = true;
      const started = playAbqCallIntro({
        onEnded: () => {
          setCallStatus((prev) => (prev === "ringing" ? "connected" : prev));
        },
      });
      if (!started) {
        ringingTimeoutRef.current = setTimeout(() => {
          setCallStatus((prev) => (prev === "ringing" ? "connected" : prev));
        }, 2500);
      }
    } else {
      playBeepSound(1300);
      ringingTimeoutRef.current = setTimeout(() => {
        setCallStatus((prev) => (prev === "ringing" ? "connected" : prev));
      }, 2500);
    }
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const modalUsersList = (allUsers || []).filter((u) => {
    const uid = getEntityId(u);
    if (!uid || uid === currentUserId) return false;
    if (!modalSearch.trim()) return true;
    const q = modalSearch.trim().toLowerCase();
    return (
      u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className={`ym-shell ${isDark ? "ym-dark" : ""} ${
        selectedChat ? "has-selected-chat" : ""
      } ${mobileView === "chat" && selectedChat ? "mobile-chat-open" : ""}`}
      style={viewportHeight ? { "--ym-vh": `${viewportHeight}px` } : undefined}
    >
      {globalError && (
        <div
          role="alert"
          style={{
            position: "fixed",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1200,
            background: "var(--ym-incoming-bg)",
            border: "2px solid var(--ym-border)",
            borderRadius: 10,
            padding: "8px 14px",
            boxShadow: "var(--ym-shadow-md)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 12,
          }}
        >
          <span>{globalError}</span>
          <button
            type="button"
            onClick={() => setGlobalError(null)}
            style={{ background: "none", border: "none", cursor: "pointer", color: "inherit" }}
          >
            ×
          </button>
        </div>
      )}

      <div className="ym-grid">
        {/* LEFT SIDEBAR (~24%) */}
        <LeftSidebar
          isDark={isDark}
          onToggleTheme={() => {
            playBeepSound(1100);
            toggleTheme();
          }}
          sfxEnabled={sfxEnabled}
          onToggleSfx={handleToggleSfx}
          user={user}
          currentUserId={currentUserId}
          chats={chats}
          allUsers={allUsers}
          loadingAllUsers={loadingAllUsers}
          selectedChat={selectedChat}
          onlineUsers={onlineUsers}
          isTyping={isTyping}
          typingChatId={typingChatId}
          searchTerm={searchTerm}
          searchMode={searchMode}
          searchResults={searchResults}
          userSearchLoading={userSearchLoading}
          onSearchChange={handleSearchChange}
          onSelectChat={handleSelectChat}
          onAccessUserChat={handleAccessUserChat}
          onOpenNewChat={() => {
            playBeepSound(1050);
            setNewChatTab("direct");
            setShowNewChatModal(true);
          }}
          onOpenProfile={() => {
            playBeepSound(900);
            navigate("/profile");
          }}
          onOpenLeaderboard={() => {
            playBeepSound(1100);
            setShowLeaderboard(true);
          }}
          onOpenDailyQuestion={() => {
            playBeepSound(1050);
            setShowDailyQuestion(true);
          }}
          dailyQuestionText={dailyQuestionText}
          showFriendshipScore={showFriendshipScore}
          onToggleFriendshipScore={handleToggleFriendshipScore}
          onLogout={() => {
            playBeepSound(500);
            dispatch(logout());
            navigate("/login");
          }}
          getChatTitleAndUser={getChatTitleAndUser}
          getEntityId={getEntityId}
        />

        {/* CENTRAL CHAT WINDOW (~56%) */}
        <ChatWindow
          isDark={isDark}
          onToggleTheme={() => {
            playBeepSound(1100);
            toggleTheme();
          }}
          sfxEnabled={sfxEnabled}
          onToggleSfx={handleToggleSfx}
          selectedChat={selectedChat}
          currentUserId={currentUserId}
          onlineUsers={onlineUsers}
          messages={messages}
          loadingMessages={loadingMessages}
          isTyping={isTyping}
          typingChatId={typingChatId}
          messageText={messageText}
          onMessageChange={handleTyping}
          onSendMessage={handleSendMessage}
          pendingAttachments={pendingAttachments}
          onAddAttachment={(att) =>
            setPendingAttachments((prev) => [...prev, att])
          }
          onRemoveAttachment={(idx) =>
            setPendingAttachments((prev) => prev.filter((_, i) => i !== idx))
          }
          showChatSearch={showChatSearch}
          onToggleChatSearch={() => {
            playBeepSound(1000);
            setShowChatSearch((s) => !s);
          }}
          chatSearchKeyword={chatSearchKeyword}
          onChatSearchChange={(e) => {
            playKeyPressSound();
            setChatSearchKeyword(e.target.value);
          }}
          onStartCall={handleStartCall}
          onOpenGroupInfo={() => {
            playBeepSound(900);
            setShowGroupInfo(true);
          }}
          onMobileBack={() => {
            playBeepSound(850);
            setShowContactDrawer(false);
            setShowChatSearch(false);
            setMobileView("list");
          }}
          onToggleMobileContactDrawer={() => setShowContactDrawer((d) => !d)}
          onOpenNewChat={() => {
            playBeepSound(1050);
            setNewChatTab("direct");
            setShowNewChatModal(true);
          }}
          reactionsMap={reactionsMap}
          onAddReaction={(msgId, emoji) => {
            playBeepSound(1200);
            setReactionsMap((prev) => ({
              ...prev,
              [msgId]: prev[msgId] ? [...prev[msgId], emoji] : [emoji],
            }));
          }}
          messagesEndRef={messagesEndRef}
          onSelectChatTheme={(themeId) => {
            if (!selectedChat) return;
            playBeepSound(1100);
            dispatch(updateChatTheme({ chatId: selectedChat._id, chatTheme: themeId }));
          }}
          onOpenGamesLauncher={() => {
            playBeepSound(1120);
            setShowGamesLauncher(true);
          }}
          onStartGame={handleStartGame}
          onOpenLeaderboard={() => {
            playBeepSound(1100);
            setShowLeaderboard(true);
          }}
          getChatTitleAndUser={getChatTitleAndUser}
          getEntityId={getEntityId}
        />

        {/* DRAWER BACKDROP ON TABLET / MOBILE */}
        {showContactDrawer && (
          <div
            className="ym-drawer-backdrop"
            onClick={() => setShowContactDrawer(false)}
            aria-hidden="true"
          />
        )}

        {/* RIGHT CONTACT INFORMATION PANEL (~20%) */}
        <ContactInfoPanel
          selectedChat={selectedChat}
          messages={messages}
          onlineUsers={onlineUsers}
          showFriendshipScore={showFriendshipScore}
          onToggleFriendshipScore={handleToggleFriendshipScore}
          isOpenDrawer={showContactDrawer}
          onCloseDrawer={() => setShowContactDrawer(false)}
          onOpenGroupInfo={() => setShowGroupInfo(true)}
          getChatTitleAndUser={getChatTitleAndUser}
          getEntityId={getEntityId}
        />
      </div>

      {/* NEW CHAT / CREATE GROUP MODAL */}
      {showNewChatModal && (
        <div
          className="modal-backdrop"
          onClick={() => setShowNewChatModal(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <h3 className="modal-title">New Chat</h3>
              <button
                type="button"
                className="ym-icon-btn"
                onClick={() => setShowNewChatModal(false)}
              >
                ×
              </button>
            </div>

            <div className="ym-tabs-row" style={{ padding: "0 0 12px" }}>
              <button
                type="button"
                className={`ym-tab-btn ${newChatTab === "direct" ? "active" : ""}`}
                onClick={() => setNewChatTab("direct")}
              >
                Direct Message
              </button>
              <button
                type="button"
                className={`ym-tab-btn ${newChatTab === "group" ? "active" : ""}`}
                onClick={() => setNewChatTab("group")}
              >
                New Group
              </button>
            </div>

            {newChatTab === "direct" ? (
              <div>
                <input
                  type="text"
                  className="ym-search-input"
                  style={{ paddingLeft: 12, marginBottom: 10 }}
                  placeholder="Filter users by name or email..."
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                />
                <div style={{ maxHeight: 240, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
                  {modalUsersList.length === 0 ? (
                    <p className="ym-empty-subtext">No users found</p>
                  ) : (
                    modalUsersList.map((u) => (
                      <div
                        key={getEntityId(u)}
                        className="ym-convo-item"
                        style={{ border: "1.5px solid var(--ym-subtle-border)" }}
                        onClick={() => handleAccessUserChat(u._id)}
                      >
                        <UserAvatar
                          avatarConfig={u.avatarConfig}
                          seed={getEntityId(u) || u.name}
                          borderStyle={u.avatarBorder}
                          fallback={u.name}
                          size={34}
                        />
                        <div className="ym-convo-body">
                          <div className="ym-convo-name">{u.name}</div>
                          <div className="ym-convo-preview">{u.email}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreateGroup}>
                {createGroupError && (
                  <p style={{ color: "#C22E78", fontSize: 12, marginBottom: 8 }}>
                    {createGroupError}
                  </p>
                )}
                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 4 }}>
                    GROUP NAME
                  </label>
                  <input
                    type="text"
                    className="ym-search-input"
                    style={{ paddingLeft: 12 }}
                    placeholder="e.g. Pastel Squad"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: 10 }}>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 4 }}>
                    SELECT MEMBERS ({selectedGroupUsers.length} selected)
                  </label>
                  <input
                    type="text"
                    className="ym-search-input"
                    style={{ paddingLeft: 12, marginBottom: 8 }}
                    placeholder="Search users..."
                    value={modalSearch}
                    onChange={(e) => setModalSearch(e.target.value)}
                  />
                  <div style={{ maxHeight: 170, overflowY: "auto", display: "flex", flexDirection: "column", gap: 5 }}>
                    {modalUsersList.map((u) => {
                      const uid = getEntityId(u);
                      const isSel = selectedGroupUsers.some(
                        (x) => getEntityId(x) === uid
                      );
                      return (
                        <div
                          key={uid}
                          className={`ym-convo-item ${isSel ? "active" : ""}`}
                          style={{ border: "1.5px solid var(--ym-subtle-border)" }}
                          onClick={() => toggleUserInGroup(u)}
                        >
                          <UserAvatar
                            avatarConfig={u.avatarConfig}
                            seed={uid || u.name}
                            borderStyle={u.avatarBorder}
                            fallback={u.name}
                            size={30}
                          />
                          <div className="ym-convo-body">
                            <div className="ym-convo-name">
                              {isSel ? "✓ " : ""}
                              {u.name}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 14 }}>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setShowNewChatModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={!groupName.trim() || selectedGroupUsers.length < 2}
                  >
                    Create Group
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* CALL CONSOLE MODAL */}
      {showCallModal && (
        <div className="modal-backdrop">
          <div className="call-modal">
            <h3 className="modal-title">
              {callType === "video" ? "Video Call" : "Voice Call"}
            </h3>
            <p className="modal-subtitle">
              {callStatus === "ringing"
                ? sfxEnabled
                  ? "Calling... Yo, yo, yo from the ABQ!"
                  : "Calling..."
                : `Connected • ${formatTimer(callTimer)}`}
            </p>

            <div className="audio-spectrum-container">
              {[0.4, 0.8, 0.3, 0.9, 0.5, 0.7, 1.0, 0.4, 0.8, 0.6].map(
                (speed, i) => (
                  <div
                    key={i}
                    className="spectrum-bar"
                    style={{ animationDuration: `${speed + 0.3}s` }}
                  />
                )
              )}
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
              {callStatus === "ringing" ? (
                <>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleAnswerCall}
                  >
                    Answer
                  </button>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={handleCloseCallModal}
                  >
                    Cancel Call
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={`btn-secondary ${isMuted ? "btn-danger" : ""}`}
                    onClick={() => {
                      playBeepSound();
                      setIsMuted((m) => !m);
                    }}
                  >
                    {isMuted ? "Unmute" : "Mute"}
                  </button>

                  {callType === "video" && (
                    <button
                      type="button"
                      className={`btn-secondary ${isVideoOff ? "btn-danger" : ""}`}
                      onClick={() => {
                        playBeepSound();
                        setIsVideoOff((v) => !v);
                      }}
                    >
                      {isVideoOff ? "Cam On" : "Cam Off"}
                    </button>
                  )}

                  <button
                    type="button"
                    className="btn-danger"
                    onClick={handleCloseCallModal}
                  >
                    End Call
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* EDIT GROUP MODAL */}
      {showEditGroupModal && selectedChat && selectedChat.isGroup && (
        <div className="modal-backdrop" onClick={() => setShowEditGroupModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Rename Group</h3>
            <form onSubmit={handleSaveEditGroup} style={{ marginTop: 14 }}>
              <input
                type="text"
                className="ym-search-input"
                style={{ paddingLeft: 12 }}
                value={editGroupName}
                onChange={(e) => setEditGroupName(e.target.value)}
              />
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 16 }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowEditGroupModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Name
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GROUP INFO MODAL */}
      {showGroupInfo && selectedChat && selectedChat.isGroup && (
        <div className="modal-backdrop" onClick={() => setShowGroupInfo(false)}>
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 420 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h3 className="modal-title">{selectedChat.name || "Group"}</h3>
              <button
                type="button"
                className="ym-icon-btn"
                onClick={() => setShowGroupInfo(false)}
              >
                ×
              </button>
            </div>

            <p className="modal-subtitle" style={{ marginBottom: 12 }}>
              Members ({selectedChat.participants?.length || 0})
            </p>

            <div style={{ maxHeight: 200, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
              {(selectedChat.participants || []).map((u) => {
                const adminId = getGroupAdminId(selectedChat);
                const userId = getEntityId(u);
                const isYou = userId === currentUserId;
                const isAdmin = adminId && adminId === userId;

                return (
                  <div
                    key={userId || u.email}
                    style={{
                      padding: "8px 10px",
                      borderRadius: 8,
                      background: "var(--ym-surface)",
                      border: "1.5px solid var(--ym-subtle-border)",
                      fontSize: 12,
                    }}
                  >
                    {u.name} {isYou ? "(You)" : ""} {isAdmin ? "• Admin" : ""}
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 18 }}>
              {getGroupAdminId(selectedChat) === currentUserId && (
                <>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setShowGroupInfo(false);
                      setEditGroupName(selectedChat.name || "");
                      setShowEditGroupModal(true);
                    }}
                  >
                    Rename Group
                  </button>
                  <button type="button" className="btn-danger" onClick={handleDeleteGroup}>
                    Delete Group
                  </button>
                </>
              )}
              <button type="button" className="btn-danger" onClick={handleLeaveGroup}>
                Leave Group
              </button>
            </div>
          </div>
        </div>
      )}
      {/* DREAMARCADE MINI-GAMES LAUNCHER, LEADERBOARD & DAILY QUESTION MODALS */}
      <MiniGamesLauncherModal
        isOpen={showGamesLauncher}
        onClose={() => setShowGamesLauncher(false)}
        onStartGame={handleStartGame}
        onOpenLeaderboard={() => setShowLeaderboard(true)}
      />

      <LeaderboardModal
        isOpen={showLeaderboard}
        onClose={() => setShowLeaderboard(false)}
        token={token}
        currentUser={user}
      />

      <DailyQuestionModal
        isOpen={showDailyQuestion}
        onClose={() => setShowDailyQuestion(false)}
        token={token}
        selectedChat={selectedChat}
        onShareAnswerToChat={handleShareDailyAnswer}
      />
    </div>
  );
};

export default ChatPage;
