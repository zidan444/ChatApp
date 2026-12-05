// src/pages/ChatPage.jsx
import React, { useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import io from "socket.io-client";
import { SOCKET_URL } from "../config";
import { useNavigate } from "react-router-dom";
import {
  formatMessageTime,
  formatMessageDate,
  formatLastSeen,
} from "../utils/dateFormat";

import { logout } from "../store/authSlice";
import {
  fetchChats,
  setSelectedChat,
  addIncomingMessage,
  fetchMessages,
  sendMessage,
  accessChat,
  createGroupChat,
  updateGroupMembers,
  updateGroupAvatar,
  leaveGroup,
  deleteGroup,
  addGroupAdmin,
  renameGroup,
} from "../store/chatSlice";

import { searchUsers, clearUserSearch, fetchAllUsers } from "../store/userSlice";
import {
  Y2KDesktopDock,
  Y2KChatWelcome,
  Y2KRightWidgets,
} from "../components/chat/Y2KDesktopWidgets";
import {
  setSoundEnabled,
  getSoundEnabled,
  playKeyPressSound,
  playSendSound,
  playBeepSound,
} from "../utils/retroAudio";

let socket;

const themesList = [
  { id: "synth", name: "CYBER_CYAN", color: "#00f3ff", desc: "Classic Synth Cyan" },
  { id: "green", name: "MATRIX_GREEN", color: "#39ff14", desc: "Phosphor CRT Green" },
  { id: "pink", name: "SYNTH_PINK", color: "#ff007f", desc: "Neon Magenta" },
  { id: "amber", name: "AMBER_GOLD", color: "#ffb700", desc: "Vintage 80s Amber" },
  { id: "purple", name: "NEON_PURPLE", color: "#a855f7", desc: "Vaporwave Purple" },
  { id: "red", name: "BLOOD_RED", color: "#ff0033", desc: "Cyber Alert Red" },
  { id: "ice", name: "ICE_BLUE", color: "#38bdf8", desc: "Frost Cyber Ice" },
  { id: "solar", name: "SOLAR_GOLD", color: "#f59e0b", desc: "Solarized Gold" },
];

const Avatar = ({ src, fallback, size = 36 }) => {
  if (src) {
    return (
      <div
        className="avatar-hex"
        style={{
          width: size,
          height: size,
          border: "1.5px solid var(--cyan)",
          boxShadow: "0 0 8px var(--cyan-glow)",
          background: "#FFF0D6",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden"
        }}
      >
        <img
          src={src}
          alt={fallback}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    );
  }

  return (
    <div
      className="avatar-hex"
      style={{
        width: size,
        height: size,
        background: "rgba(247, 196, 222, 0.45)",
        border: "1.5px solid var(--cyan)",
        color: "var(--cyan)",
        boxShadow: "0 0 8px var(--cyan-glow)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: size * 0.4,
        fontFamily: "var(--font-mono)",
      }}
    >
      {fallback}
    </div>
  );
};

const InlineAlert = ({ type = "error", message, onClose }) => {
  if (!message) return null;

  return (
    <div
      style={{
        background: type === "success" ? "rgba(57,255,20,0.15)" : "rgba(255,0,85,0.15)",
        border: `1px solid ${type === "success" ? "var(--green)" : "var(--magenta)"}`,
        color: type === "success" ? "var(--green)" : "var(--magenta)",
        padding: "10px 14px",
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        margin: "10px 0",
      }}
    >
      <span>⚠ {message}</span>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: "transparent",
            border: "none",
            color: "inherit",
            cursor: "pointer",
            fontSize: 14,
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};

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

  const { user, token } = useSelector((state) => state.auth);
  const currentUserId = getEntityId(user);

  const { chats, selectedChat, messages, loadingMessages } = useSelector(
    (state) => state.chat
  );
  const { searchResults, loading: userSearchLoading, allUsers, loadingAllUsers } = useSelector(
    (state) => state.users
  );

  const [messageText, setMessageText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchMode, setSearchMode] = useState(false);
  const [contactTab, setContactTab] = useState("all");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typingChatId, setTypingChatId] = useState(null);
  const [globalError, setGlobalError] = useState(null);

  // Futuristic Quantum HUD & Wallpaper States
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [soundFxEnabled, setSoundFxEnabled] = useState(true);
  const [cyberTheme, setCyberTheme] = useState("synth");
  const [showPaletteModal, setShowPaletteModal] = useState(false);
  const [matrixFxEnabled, setMatrixFxEnabled] = useState(false);
  const [overclockEnabled, setOverclockEnabled] = useState(false);
  const [cipherEnabled, setCipherEnabled] = useState(false);
  const [quantumLatency, setQuantumLatency] = useState(4);
  const [neuralCpuLoad, setNeuralCpuLoad] = useState(42);
  const [currentTime, setCurrentTime] = useState("");
  const [isLightMode, setIsLightMode] = useState(() => {
    return localStorage.getItem("retroChatMode") === "light";
  });

  const [chatWallpaper, setChatWallpaper] = useState(() => {
    return localStorage.getItem("retroChatWallpaper") || "doodles";
  });

  const wallpaperList = [
    { id: "doodles", label: "📡 CYBER DOODLES" },
    { id: "hex", label: "⬢ HEX MATRIX" },
    { id: "circuit", label: "🔌 PCB CIRCUITS" },
    { id: "dots", label: "🌌 STARFIELD GRID" }
  ];

  const cycleWallpaper = () => {
    playBeepSound(1100);
    const currentIndex = wallpaperList.findIndex((w) => w.id === chatWallpaper);
    const nextWallpaper = wallpaperList[(currentIndex + 1) % wallpaperList.length].id;
    setChatWallpaper(nextWallpaper);
    localStorage.setItem("retroChatWallpaper", nextWallpaper);
  };

  const toggleLightMode = () => {
    playBeepSound(1100);
    const next = !isLightMode;
    setIsLightMode(next);
    localStorage.setItem("retroChatMode", next ? "light" : "dark");
  };

  // In-Chat Search State
  const [showChatSearch, setShowChatSearch] = useState(false);
  const [chatSearchKeyword, setChatSearchKeyword] = useState("");

  // Pinned Message State
  const [pinnedMessage, setPinnedMessage] = useState(
    "📌 QUANTUM HUD PIN: Canal protocol active. Encryption layer RSA-4096. Bandwidth 56 Kbps."
  );

  // Message Reactions & Emoji Picker States
  const [reactionsMap, setReactionsMap] = useState({});
  const [activeReactionMsgId, setActiveReactionMsgId] = useState(null);
  const [showInputEmojiPicker, setShowInputEmojiPicker] = useState(false);

  // Call Console States
  const [showCallModal, setShowCallModal] = useState(false);
  const [callType, setCallType] = useState("video");
  const [callTimer, setCallTimer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  // Group Create & Update States
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [selectedGroupUsers, setSelectedGroupUsers] = useState([]);
  const [createGroupError, setCreateGroupError] = useState(null);

  const [showUpdateGroupModal, setShowUpdateGroupModal] = useState(false);
  const [currentGroupMembers, setCurrentGroupMembers] = useState([]);
  const [groupUpdateLoading, setGroupUpdateLoading] = useState(false);
  const [showGroupInfo, setShowGroupInfo] = useState(false);
  const [updateGroupError, setUpdateGroupError] = useState(null);
  const [showEditGroupModal, setShowEditGroupModal] = useState(false);
  const [editGroupName, setEditGroupName] = useState("");

  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Live quantum telemetry simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setQuantumLatency(Math.floor(3 + Math.random() * 4));
      setNeuralCpuLoad(Math.floor(38 + Math.random() * 10));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Call timer interval
  useEffect(() => {
    let timer;
    if (showCallModal) {
      timer = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setCallTimer(0);
    }
    return () => clearInterval(timer);
  }, [showCallModal]);

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      setCurrentTime(d.toTimeString().split(" ")[0]);
    }, 1000);
    setCurrentTime(new Date().toTimeString().split(" ")[0]);
    return () => clearInterval(timer);
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Initial chats & registered users load
  useEffect(() => {
    if (token) {
      dispatch(fetchChats());
      dispatch(fetchAllUsers());
    }
  }, [token, dispatch]);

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

    return () => {
      if (socket) socket.disconnect();
    };
  }, [token, user, currentUserId, dispatch]);

  const handleSelectChat = (chat) => {
    playBeepSound(900);
    dispatch(setSelectedChat(chat));
    dispatch(fetchMessages(chat._id));
    setShowChatSearch(false);
    setChatSearchKeyword("");
    setActiveReactionMsgId(null);
    if (socket) {
      socket.emit("joinChat", chat._id);
    }
  };

  const handleAddReaction = (msgId, emoji) => {
    playBeepSound(1200);
    setReactionsMap((prev) => ({
      ...prev,
      [msgId]: prev[msgId] ? [...prev[msgId], emoji] : [emoji],
    }));
    setActiveReactionMsgId(null);
  };

  const handleAppendInputEmoji = (emoji) => {
    playKeyPressSound();
    setMessageText((prev) => prev + emoji);
  };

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

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedChat) return;

    playSendSound();
    const res = await dispatch(
      sendMessage({
        chatId: selectedChat._id,
        content: messageText.trim(),
      })
    );

    if (sendMessage.fulfilled.match(res)) {
      const newMessage = res.payload;
      setMessageText("");
      setShowInputEmojiPicker(false);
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

  const handleOpenUpdateGroupModal = () => {
    if (!selectedChat || !selectedChat.isGroup) return;
    setCurrentGroupMembers(selectedChat.participants || []);
    setSearchTerm("");
    dispatch(clearUserSearch());
    setSearchMode(true);
    setShowUpdateGroupModal(true);
    setUpdateGroupError(null);
  };

  const handleOpenEditGroupModal = () => {
    if (!selectedChat || !selectedChat.isGroup) return;
    setEditGroupName(selectedChat.name || "");
    setShowEditGroupModal(true);
  };

  const handleSaveEditGroup = async (e) => {
    e.preventDefault();
    if (!selectedChat || !selectedChat.isGroup) return;
    const name = editGroupName.trim();
    if (!name) return;
    const res = await dispatch(
      renameGroup({ chatId: selectedChat._id, name })
    );
    if (renameGroup.fulfilled.match(res)) {
      setShowEditGroupModal(false);
    } else {
      setGlobalError(res.payload || "Failed to rename group.");
    }
  };

  const toggleUserInUpdateGroup = (u) => {
    playBeepSound(600);
    const userId = getEntityId(u);
    if (!userId) return;
    const isCurrentUser = userId === currentUserId;
    const normalized = { ...u, _id: userId };

    setCurrentGroupMembers((prev) => {
      const exists = prev.find((x) => getEntityId(x) === userId);
      if (exists) {
        if (isCurrentUser) {
          setUpdateGroupError("You cannot remove yourself here. Use 'Leave group'.");
          return prev;
        }
        return prev.filter((x) => getEntityId(x) !== userId);
      }
      setUpdateGroupError(null);
      return [...prev, normalized];
    });
  };

  const handleUpdateGroup = async (e) => {
    e.preventDefault();
    if (!selectedChat || !selectedChat.isGroup) return;

    if (currentGroupMembers.length < 2) {
      setUpdateGroupError("A group must have at least 2 members.");
      return;
    }

    setGroupUpdateLoading(true);
    const userIds = Array.from(
      new Set(
        currentGroupMembers
          .map((u) => getEntityId(u))
          .filter((val) => typeof val === "string" && val.length > 0)
      )
    );
    const result = await dispatch(
      updateGroupMembers({ chatId: selectedChat._id, users: userIds })
    );
    setGroupUpdateLoading(false);

    if (updateGroupMembers.fulfilled.match(result)) {
      setUpdateGroupError(null);
      setCurrentGroupMembers([]);
      setShowUpdateGroupModal(false);
      setSearchMode(false);
      dispatch(clearUserSearch());
      setSearchTerm("");
    } else {
      setUpdateGroupError(result.payload || "Failed to update group members.");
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

      if (socket) {
        socket.emit("joinChat", chat._id);
      }

      setShowGroupModal(false);
      setGroupName("");
      setSelectedGroupUsers([]);
      setSearchMode(false);
      dispatch(clearUserSearch());
      setSearchTerm("");
    } else {
      setCreateGroupError(result.payload || "Failed to create group.");
    }
  };

  const handleLeaveGroup = async () => {
    if (!selectedChat || !selectedChat.isGroup) return;
    const confirm = window.confirm("Are you sure you want to leave this group?");
    if (!confirm) return;

    const res = await dispatch(leaveGroup(selectedChat._id));
    if (leaveGroup.fulfilled.match(res)) {
      setShowGroupInfo(false);
      setShowUpdateGroupModal(false);
      dispatch(setSelectedChat(null));
      dispatch(fetchChats());
    } else {
      setGlobalError(res.payload || "Failed to leave group.");
    }
  };

  const handleDeleteGroup = async () => {
    if (!selectedChat || !selectedChat.isGroup) return;
    const confirm = window.confirm("Are you sure you want to delete this group?");
    if (!confirm) return;

    const res = await dispatch(deleteGroup(selectedChat._id));
    if (deleteGroup.fulfilled.match(res)) {
      setShowGroupInfo(false);
      dispatch(setSelectedChat(null));
      dispatch(fetchChats());
    } else {
      setGlobalError(res.payload || "Failed to delete group.");
    }
  };

  const handleStartCall = (type) => {
    playBeepSound(1300);
    setCallType(type);
    setIsMuted(false);
    setIsVideoOff(false);
    setShowCallModal(true);
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Cipher Scramble Helper
  const cipherText = (text) => {
    if (!cipherEnabled || !text) return text;
    return text.replace(/[a-zA-Z0-9]/g, () =>
      "0101#@$%&*!?/<>[]"[Math.floor(Math.random() * 18)]
    );
  };

  const activeThemeObj = themesList.find((t) => t.id === cyberTheme) || themesList[0];
  const themeClass = cyberTheme !== "synth" ? `theme-${cyberTheme}` : "";

  const filteredMessages = messages.filter((msg) => {
    if (!chatSearchKeyword.trim()) return true;
    return msg.content?.toLowerCase().includes(chatSearchKeyword.trim().toLowerCase());
  });

  return (
    <div
      className={`chat-app-wrapper ${isLightMode ? "theme-light" : ""} ${themeClass} ${crtEnabled ? "crt-scanlines" : ""} ${overclockEnabled ? "overclock-mode" : ""}`}
      style={{ height: "100vh" }}
      onClick={() => setActiveReactionMsgId(null)}
    >
      {/* TOP Y2K PASTEL OS MENU BAR */}
      <header className="retro-system-bar">
        <div className="system-bar-brand">
          <div className="system-status-dot" />
          <span>DreamChat OS</span>
          <span style={{ fontSize: "13px", opacity: 0.75 }}>v3.84</span>
        </div>

        <div className="system-bar-actions">
          <span style={{ color: "#29233A", fontWeight: 700, fontSize: "12px", marginRight: "4px" }}>
            {currentTime}
          </span>

          <button
            className="retro-chip-btn active"
            onClick={(e) => {
              e.stopPropagation();
              playBeepSound(1000);
              setShowPaletteModal(true);
            }}
            title="Open Color Palette"
          >
            🎨 THEME
          </button>

          <button
            className="retro-chip-btn"
            onClick={cycleWallpaper}
            title="Cycle Chat Grid Pattern"
          >
            🖼️ GRID
          </button>

          <button
            className={`retro-chip-btn ${soundFxEnabled ? "active" : ""}`}
            onClick={() => {
              const next = !soundFxEnabled;
              setSoundFxEnabled(next);
              setSoundEnabled(next);
              playBeepSound(1200);
            }}
          >
            SFX: {soundFxEnabled ? "ON" : "OFF"}
          </button>

          <button
            className="retro-chip-btn"
            onClick={() => {
              playBeepSound(900);
              navigate("/profile");
            }}
          >
            PROFILE
          </button>

          <button
            className="retro-chip-btn"
            onClick={() => {
              playBeepSound(500);
              dispatch(logout());
              navigate("/login");
            }}
            style={{ background: "#FFCDD8", color: "#7D1138" }}
          >
            SIGN OUT
          </button>
        </div>
      </header>

      {/* MAIN Y2K DESKTOP WORKSPACE */}
      <div className="chat-app-root">
        {/* FAR-LEFT Y2K DESKTOP SHORTCUT DOCK */}
        <Y2KDesktopDock
          onNewGroup={() => setShowGroupModal(true)}
          onOpenPalette={() => setShowPaletteModal(true)}
          onCycleWallpaper={cycleWallpaper}
          onOpenProfile={() => navigate("/profile")}
          onLogout={() => {
            dispatch(logout());
            navigate("/login");
          }}
        />

        {/* LEFT WINDOW: Contacts.exe */}
        <aside className="chat-sidebar hud-card">
          <div className="sidebar-header">
            <span className="sidebar-title">Contacts.exe</span>
            <button
              className="retro-chip-btn"
              onClick={() => {
                playBeepSound(1100);
                setShowGroupModal(true);
              }}
            >
              + GROUP
            </button>
          </div>

          <div className="y2k-contact-tabs">
            <button
              type="button"
              className={`y2k-contact-tab ${contactTab === "all" ? "active" : ""}`}
              onClick={() => {
                playBeepSound(950);
                setContactTab("all");
              }}
            >
              ALL
            </button>
            <button
              type="button"
              className={`y2k-contact-tab ${contactTab === "chats" ? "active" : ""}`}
              onClick={() => {
                playBeepSound(950);
                setContactTab("chats");
              }}
            >
              CHATS ({chats.length})
            </button>
            <button
              type="button"
              className={`y2k-contact-tab ${contactTab === "online" ? "active" : ""}`}
              onClick={() => {
                playBeepSound(950);
                setContactTab("online");
              }}
            >
              ONLINE ({onlineUsers.filter((id) => id !== currentUserId).length})
            </button>
          </div>

          <div className="sidebar-search-wrapper">
            <input
              type="text"
              placeholder="Search users..."
              className="sidebar-search"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>

          <div className="chat-list">
            {searchMode ? (
              userSearchLoading ? (
                <p style={{ padding: "16px", fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--cyan)" }}>
                  SCANNING FREQUENCY NODES...
                </p>
              ) : searchResults.length === 0 ? (
                <p style={{ padding: "16px", fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--magenta)" }}>
                  NO OPERATOR NODES FOUND
                </p>
              ) : (
                searchResults.map((u, idx) => {
                  const candidateId = getEntityId(u);
                  const isSelected = showUpdateGroupModal
                    ? currentGroupMembers.some((x) => getEntityId(x) === candidateId)
                    : selectedGroupUsers.some((x) => getEntityId(x) === candidateId);

                  const clickHandler = showGroupModal
                    ? () => toggleUserInGroup(u)
                    : showUpdateGroupModal
                    ? () => toggleUserInUpdateGroup(u)
                    : async () => {
                        playBeepSound(1000);
                        const res = await dispatch(accessChat(u._id));
                        if (accessChat.fulfilled.match(res)) {
                          const chat = res.payload;
                          dispatch(setSelectedChat(chat));
                          dispatch(fetchMessages(chat._id));
                          if (socket) socket.emit("joinChat", chat._id);
                          setSearchMode(false);
                          setSearchTerm("");
                          dispatch(clearUserSearch());
                        }
                      };

                  return (
                    <div
                      key={candidateId || u.email || `user-${idx}`}
                      className={`chat-list-item-2 ${isSelected ? "active" : ""}`}
                      onClick={clickHandler}
                    >
                      <Avatar
                        src={u.avatar}
                        fallback={u.name?.charAt(0).toUpperCase()}
                        size={36}
                      />
                      <div className="chat-list-body">
                        <div className="chat-list-top">
                          <span className="chat-list-name">{u.name}</span>
                        </div>
                        <div className="chat-list-bottom">
                          <span className="chat-list-preview">{u.email}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )
            ) : (
              <>
                {(() => {
                  const existingDirectUserIds = new Set(
                    chats
                      .filter((c) => !c.isGroup)
                      .flatMap((c) => c.participants || [])
                      .map((p) => getEntityId(p))
                      .filter((id) => id && id !== currentUserId)
                  );

                  const visibleChats =
                    contactTab === "online"
                      ? chats.filter((c) => {
                          if (c.isGroup) return false;
                          const { primaryOther } = getChatTitleAndUser(c);
                          return primaryOther && onlineUsers.includes(getEntityId(primaryOther));
                        })
                      : chats;

                  const otherRegisteredUsers =
                    contactTab === "chats"
                      ? []
                      : (allUsers || []).filter((u) => {
                          const uid = getEntityId(u);
                          if (!uid || uid === currentUserId || existingDirectUserIds.has(uid)) {
                            return false;
                          }
                          if (contactTab === "online") {
                            return onlineUsers.includes(uid);
                          }
                          return true;
                        });

                  if (visibleChats.length === 0 && otherRegisteredUsers.length === 0) {
                    return (
                      <p style={{ padding: "16px", fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-muted)" }}>
                        {loadingAllUsers
                          ? "Loading contacts..."
                          : contactTab === "online"
                          ? "No users online right now"
                          : "No contacts yet"}
                      </p>
                    );
                  }

                  return (
                    <>
                      {visibleChats.map((chat, index) => {
                        const isGroup = chat.isGroup;
                        const { title, primaryOther } = getChatTitleAndUser(chat);
                        const displayTitle = isGroup ? chat.name || title : title;
                        const isOnline =
                          !isGroup &&
                          primaryOther &&
                          onlineUsers.includes(getEntityId(primaryOther));

                        return (
                          <div
                            key={`${chat._id}-${index}`}
                            className={`chat-list-item-2 ${
                              selectedChat && selectedChat._id === chat._id ? "active" : ""
                            }`}
                            onClick={() => handleSelectChat(chat)}
                          >
                            <div style={{ position: "relative" }}>
                              <Avatar
                                src={isGroup ? chat.avatar || null : primaryOther?.avatar}
                                fallback={displayTitle.charAt(0).toUpperCase()}
                                size={38}
                              />
                              {isOnline && (
                                <span
                                  style={{
                                    position: "absolute",
                                    bottom: "0",
                                    right: "0",
                                    width: "9px",
                                    height: "9px",
                                    background: "var(--green)",
                                    border: "1px solid #000",
                                    boxShadow: "0 0 8px var(--green)",
                                    borderRadius: "50%"
                                  }}
                                />
                              )}
                            </div>

                            <div className="chat-list-body">
                              <div className="chat-list-top">
                                <span className="chat-list-name">{displayTitle}</span>
                                {chat.latestMessage && (
                                  <span className="chat-list-time">
                                    [{formatMessageTime(chat.latestMessage.createdAt)}]
                                  </span>
                                )}
                              </div>
                              <div className="chat-list-bottom">
                                <span className="chat-list-preview">
                                  {isTyping && typingChatId === chat._id
                                    ? ">>> TRANSMITTING..."
                                    : chat.latestMessage
                                    ? cipherText(chat.latestMessage.content)
                                    : "STANDBY..."}
                                </span>
                                {chat.unreadCount > 0 && (
                                  <span className="chat-list-unread">
                                    {chat.unreadCount}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {otherRegisteredUsers.length > 0 && (
                        <>
                          <div
                            style={{
                              padding: "10px 14px 6px",
                              fontFamily: "var(--font-mono)",
                              fontSize: "10px",
                              letterSpacing: "1px",
                              color: "var(--cyan)",
                              opacity: 0.75,
                              borderTop: chats.length > 0 ? "1px solid rgba(0, 243, 255, 0.15)" : "none",
                              marginTop: chats.length > 0 ? "6px" : "0",
                            }}
                          >
                            [ REGISTERED_USERS ({otherRegisteredUsers.length}) ]
                          </div>
                          {otherRegisteredUsers.map((u, idx) => {
                            const uid = getEntityId(u);
                            const isOnline = uid && onlineUsers.includes(uid);

                            return (
                              <div
                                key={uid || u.email || `reg-user-${idx}`}
                                className="chat-list-item-2"
                                onClick={async () => {
                                  playBeepSound(1000);
                                  const res = await dispatch(accessChat(u._id));
                                  if (accessChat.fulfilled.match(res)) {
                                    const chat = res.payload;
                                    dispatch(setSelectedChat(chat));
                                    dispatch(fetchMessages(chat._id));
                                    if (socket) socket.emit("joinChat", chat._id);
                                  }
                                }}
                              >
                                <div style={{ position: "relative" }}>
                                  <Avatar
                                    src={u.avatar}
                                    fallback={u.name?.charAt(0).toUpperCase() || "?"}
                                    size={38}
                                  />
                                  {isOnline && (
                                    <span
                                      style={{
                                        position: "absolute",
                                        bottom: "0",
                                        right: "0",
                                        width: "9px",
                                        height: "9px",
                                        background: "var(--green)",
                                        border: "1px solid #000",
                                        boxShadow: "0 0 8px var(--green)",
                                        borderRadius: "50%",
                                      }}
                                    />
                                  )}
                                </div>

                                <div className="chat-list-body">
                                  <div className="chat-list-top">
                                    <span className="chat-list-name">{u.name}</span>
                                  </div>
                                  <div className="chat-list-bottom">
                                    <span className="chat-list-preview">
                                      {u.email || "CLICK TO CONNECT..."}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </>
                      )}
                    </>
                  );
                })()}
              </>
            )}
          </div>
        </aside>

        {/* CENTER WINDOW: DreamChat_Room.exe */}
        <main className="chat-right-panel hud-card">
          <div className="y2k-room-titlebar">
            <span className="y2k-room-title">
              {selectedChat
                ? `Chat // ${
                    selectedChat.isGroup
                      ? selectedChat.name || "Group"
                      : getChatTitleAndUser(selectedChat).title
                  }`
                : "DreamChat_Room.exe"}
            </span>
            <div className="y2k-window-controls" aria-hidden="true">
              <span className="y2k-win-btn">_</span>
              <span className="y2k-win-btn">□</span>
              <span className="y2k-win-btn">×</span>
            </div>
          </div>
          {selectedChat ? (
            <>
              {/* CHAT HEADER */}
              <header className="chat-right-header">
                {(() => {
                  const { title, primaryOther } = getChatTitleAndUser(selectedChat);
                  const isGroup = selectedChat.isGroup;
                  const isOnline =
                    !isGroup &&
                    primaryOther &&
                    onlineUsers.includes(getEntityId(primaryOther));

                  const headerTitle = isGroup ? selectedChat.name || title : title;
                  const subtitleText = isGroup
                    ? `${selectedChat.participants?.length || 0} OPERATORS IN FREQUENCY`
                    : isOnline
                    ? "[● STATUS: ONLINE]"
                    : "[● STATUS: OFFLINE]";

                  return (
                    <>
                      <div
                        className="right-header-left"
                        onClick={() => {
                          if (isGroup) {
                            playBeepSound(900);
                            setShowGroupInfo(true);
                          }
                        }}
                        style={{ cursor: isGroup ? "pointer" : "default" }}
                      >
                        <Avatar
                          src={isGroup ? selectedChat.avatar : primaryOther?.avatar}
                          fallback={headerTitle.charAt(0).toUpperCase()}
                          size={44}
                        />
                        <div>
                          <div className="right-name">{headerTitle}</div>
                          <span className="right-phone">{subtitleText}</span>
                        </div>
                      </div>

                      <div className="right-header-actions">
                        <button
                          className="right-header-btn"
                          title="In-Chat Search"
                          onClick={() => {
                            playBeepSound(1000);
                            setShowChatSearch(!showChatSearch);
                          }}
                        >
                          🔍 {showChatSearch ? "[HIDE SEARCH]" : "[SEARCH]"}
                        </button>
                        <button
                          className="right-header-btn"
                          title="Simulate Video Link"
                          onClick={() => handleStartCall("video")}
                        >
                          📹 [VIDEO_LINK]
                        </button>
                        <button
                          className="right-header-btn"
                          title="Simulate Audio Call"
                          onClick={() => handleStartCall("voice")}
                        >
                          🎤 [AUDIO_FREQ]
                        </button>
                      </div>
                    </>
                  );
                })()}
              </header>

              {/* PINNED MESSAGE BANNER */}
              {pinnedMessage && (
                <div style={{
                  padding: "8px 16px",
                  background: "rgba(0, 243, 255, 0.08)",
                  borderBottom: "1px solid var(--panel-border)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--cyan)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <span>{pinnedMessage}</span>
                  <button
                    onClick={() => setPinnedMessage("")}
                    style={{ background: "none", border: "none", color: "var(--cyan)", cursor: "pointer" }}
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* IN-CHAT SEARCH INPUT BAR */}
              {showChatSearch && (
                <div style={{
                  padding: "10px 20px",
                  background: "#04050a",
                  borderBottom: "1px solid var(--cyan)"
                }}>
                  <input
                    type="text"
                    placeholder="Search in message log..."
                    className="sidebar-search"
                    value={chatSearchKeyword}
                    onChange={(e) => {
                      playKeyPressSound();
                      setChatSearchKeyword(e.target.value);
                    }}
                  />
                </div>
              )}

              {/* MESSAGES DISPLAY CONTAINER WITH FUTURISTIC WALLPAPER */}
              <section className={`chat-right-body crt-flicker chat-wallpaper-${chatWallpaper}`}>
                {matrixFxEnabled && (
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    opacity: 0.15,
                    pointerEvents: "none",
                    fontFamily: "var(--font-mono)",
                    fontSize: "14px",
                    color: "var(--cyan)",
                    lineHeight: "1.2",
                    overflow: "hidden"
                  }}>
                    {`010101010101010101010101010101010101010101010101010101010101\nCYBER_CANAL_FREQUENCY_STABLE_PACKETS_OK_0101010101010101\n010101010101010101010101010101010101010101010101010101010101`}
                  </div>
                )}

                <InlineAlert
                  message={globalError}
                  onClose={() => setGlobalError(null)}
                />

                {loadingMessages ? (
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--cyan)" }}>
                    FETCHING ENCRYPTED MESSAGES...
                  </p>
                ) : filteredMessages.length === 0 ? (
                  <div style={{
                    textAlign: "center",
                    margin: "auto",
                    padding: "40px",
                    border: "1px dashed var(--panel-border)",
                    background: "rgba(0, 243, 255, 0.02)"
                  }}>
                    <div style={{ fontSize: "36px", marginBottom: "12px" }}>💬</div>
                    <h2 className="modal-title">CANAL ESTABLISHED</h2>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-muted)" }}>
                      {chatSearchKeyword ? "NO MESSAGES MATCH YOUR SEARCH" : "TRANSMIT A PACKET TO BEGIN COMMUNICATION."}
                    </p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
                    {filteredMessages.map((msg, index) => {
                      const senderId = getEntityId(msg.sender);
                      const isOwn = Boolean(currentUserId && senderId && currentUserId === senderId);
                      const { primaryOther } = getChatTitleAndUser(selectedChat);
                      const reactions = reactionsMap[msg._id] || [];
                      const isReactionActive = activeReactionMsgId === msg._id;

                      return (
                        <div
                          key={`${msg._id}-${index}`}
                          className={`message-row ${isOwn ? "own" : "other"}`}
                          style={{
                            alignSelf: isOwn ? "flex-end" : "flex-start",
                            flexDirection: isOwn ? "row-reverse" : "row",
                            marginLeft: isOwn ? "auto" : "0",
                            marginRight: isOwn ? "0" : "auto",
                            maxWidth: "75%",
                            display: "flex",
                            alignItems: "flex-end",
                            gap: "10px",
                            position: "relative",
                          }}
                        >
                          {/* HOVER & CLICK EMOJI REACTION BAR */}
                          <div className={`hover-reaction-bar ${isReactionActive ? "visible" : ""}`}>
                            {["🔥", "⚡", "❤️", "👍", "💯", "🤖", "🎉", "🚀", "✨", "😍"].map((emoji) => (
                              <button
                                key={emoji}
                                type="button"
                                className="reaction-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAddReaction(msg._id, emoji);
                                }}
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>

                          {!isOwn && (
                            <Avatar
                              src={msg.sender?.avatar || primaryOther?.avatar || null}
                              fallback={msg.sender?.name?.charAt(0)?.toUpperCase() || "?"}
                              size={32}
                            />
                          )}

                          <div className="message-bubble">
                            <div style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: "9px",
                              color: "var(--text-muted)",
                              marginBottom: "4px",
                              letterSpacing: "0.05em"
                            }}>
                              {!isOwn && selectedChat.isGroup
                                ? `[${msg.sender?.name || "OPERATOR"} // PKT:#${(index + 10).toString(16).toUpperCase()}]`
                                : `[PKT:#${(index + 10).toString(16).toUpperCase()} // SH-512]`}
                            </div>

                            <div className="message-text">
                              {cipherText(msg.content)}
                            </div>

                            {/* REACTION BADGES DISPLAY */}
                            {reactions.length > 0 && (
                              <div className="message-reactions-badge">
                                {reactions.map((r, i) => (
                                  <span key={i} style={{
                                    background: "rgba(0, 243, 255, 0.15)",
                                    border: "1px solid var(--cyan)",
                                    padding: "2px 6px",
                                    fontSize: "11px"
                                  }}>
                                    {r}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="message-meta">
                              <span>[{formatMessageTime(msg.createdAt)}]</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {isTyping && typingChatId === selectedChat._id && (
                      <div className="message-row other" style={{ alignSelf: "flex-start" }}>
                        <Avatar fallback="..." size={32} />
                        <div className="message-bubble" style={{ color: "var(--cyan)" }}>
                          <span className="crt-flicker">{">>> OPERATOR IS TYPING... ▌"}</span>
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                )}
              </section>

              {/* QUICK EMOJI BAR */}
              <div style={{
                padding: "6px 16px",
                background: "#FFF8EE",
                borderTop: "2px solid #29233A",
                display: "flex",
                gap: "8px",
                alignItems: "center"
              }}>
                <span style={{ fontSize: "11px", color: "#6B5B82", fontWeight: 700 }}>
                  Y2K CHAT •
                </span>

                {/* EMOJI BAR QUICK TOGGLE */}
                <button
                  type="button"
                  className={`retro-chip-btn ${showInputEmojiPicker ? "active" : ""}`}
                  onClick={() => {
                    playBeepSound();
                    setShowInputEmojiPicker(!showInputEmojiPicker);
                  }}
                  style={{ marginLeft: "auto" }}
                >
                  😊 EMOJIS ▾
                </button>
              </div>

              {/* EMOJI SELECTOR BAR */}
              {showInputEmojiPicker && (
                <div style={{
                  padding: "8px 20px",
                  background: "#FFF0D6",
                  borderTop: "2px solid #29233A",
                  display: "flex",
                  gap: "10px",
                  overflowX: "auto"
                }}>
                  {["😊", "👍", "🔥", "❤️", "💯", "🎉", "🚀", "✨", "🤖", "⚡", "😎", "👏", "😍", "💬"].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => handleAppendInputEmoji(emoji)}
                      style={{
                        background: "transparent",
                        border: "none",
                        fontSize: "20px",
                        cursor: "pointer",
                        transition: "transform 0.15s"
                      }}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}

              {/* MESSAGE INPUT FORM */}
              <form className="chat-bottom-input" onSubmit={handleSendMessage}>
                <input
                  type="text"
                  placeholder="Write a message..."
                  value={messageText}
                  onChange={handleTyping}
                />
                <button
                  type="submit"
                  disabled={!messageText.trim()}
                  className="send-btn"
                >
                  SEND ➤
                </button>
              </form>
            </>
          ) : (
            <Y2KChatWelcome onNewGroup={() => setShowGroupModal(true)} />
          )}
        </main>

        {/* RIGHT Y2K DESKTOP WIDGETS COLUMN */}
        <Y2KRightWidgets
          user={user}
          onlineCount={onlineUsers.filter((id) => id !== currentUserId).length}
          selectedChat={selectedChat}
          onInsertKaomoji={(k) =>
            setMessageText((prev) => (prev ? `${prev} ${k}` : k))
          }
        />
      </div>

      {/* PALETTE MATRIX DIAL MODAL */}
      {showPaletteModal && (
        <div className="modal-backdrop" onClick={() => setShowPaletteModal(false)}>
          <div className="modal-card hud-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "600px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 className="modal-title crt-glow">🎨 CYBER PALETTE DIAL MATRIX</h3>
              <button className="btn-secondary" onClick={() => setShowPaletteModal(false)} style={{ padding: "4px 8px" }}>
                ✕
              </button>
            </div>
            <p className="modal-subtitle">Select an active color palette preset for the entire OS interface</p>

            <div className="palette-grid">
              {themesList.map((theme) => {
                const isActive = cyberTheme === theme.id;
                return (
                  <div
                    key={theme.id}
                    className={`palette-card ${isActive ? "active" : ""}`}
                    onClick={() => {
                      playBeepSound(1100);
                      setCyberTheme(theme.id);
                    }}
                  >
                    <div
                      className="palette-ring"
                      style={{ background: theme.color, borderColor: isActive ? "#fff" : theme.color }}
                    />
                    <span className="palette-name" style={{ color: theme.color }}>{theme.name}</span>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: "24px", textAlign: "right" }}>
              <button className="btn-primary" onClick={() => setShowPaletteModal(false)}>
                APPLY PALETTE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SIMULATED AUDIO / VIDEO CALL CONSOLE MODAL */}
      {showCallModal && (
        <div className="modal-backdrop">
          <div className="call-modal hud-card">
            <h3 className="modal-title crt-glow">
              {callType === "video" ? "📹 VIDEO COMM FREQUENCY" : "🎤 AUDIO COMM FREQUENCY"}
            </h3>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--cyan)", marginTop: "6px" }}>
              ENCRYPTED FREQUENCY: 844.2 MHz // DURATION: {formatTimer(callTimer)}
            </p>

            {/* AUDIO SPECTRUM ANIMATION */}
            <div className="audio-spectrum-container">
              {[0.4, 0.8, 0.3, 0.9, 0.5, 0.7, 1.0, 0.4, 0.8, 0.6].map((speed, i) => (
                <div
                  key={i}
                  className="spectrum-bar"
                  style={{ animationDuration: `${speed + 0.3}s` }}
                />
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "20px" }}>
              <button
                className={`btn-secondary ${isMuted ? "btn-danger" : ""}`}
                onClick={() => {
                  playBeepSound();
                  setIsMuted(!isMuted);
                }}
              >
                {isMuted ? "🔇 UNMUTE MIC" : "🎤 MUTE MIC"}
              </button>

              {callType === "video" && (
                <button
                  className={`btn-secondary ${isVideoOff ? "btn-danger" : ""}`}
                  onClick={() => {
                    playBeepSound();
                    setIsVideoOff(!isVideoOff);
                  }}
                >
                  {isVideoOff ? "📹 ENABLE CAM" : "📹 DISABLE CAM"}
                </button>
              )}

              <button
                className="btn-danger"
                onClick={() => {
                  playBeepSound(500);
                  setShowCallModal(false);
                }}
              >
                🔴 DISCONNECT CALL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE GROUP CRT MODAL */}
      {showGroupModal && (
        <div className="modal-backdrop">
          <div className="modal-card hud-card">
            <h3 className="modal-title crt-glow">CREATE NEW GROUP CANAL</h3>
            <p className="modal-subtitle">Choose canal title and select operator nodes</p>
            <InlineAlert
              message={createGroupError}
              onClose={() => setCreateGroupError(null)}
            />

            <form onSubmit={handleCreateGroup}>
              <div className="auth-field" style={{ marginBottom: "14px" }}>
                <label>GROUP TITLE</label>
                <input
                  type="text"
                  placeholder="E.g. Synthwave Squad"
                  value={groupName}
                  onChange={(e) => {
                    playKeyPressSound();
                    setGroupName(e.target.value);
                  }}
                  className="sidebar-search"
                />
              </div>

              <div className="auth-field" style={{ marginBottom: "14px" }}>
                <label>ADD OPERATOR NODES</label>
                <input
                  type="text"
                  placeholder="Search user alias..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="sidebar-search"
                />
                {searchMode && (
                  <div style={{
                    maxHeight: "150px",
                    overflowY: "auto",
                    background: "#FFF0D6",
                    border: "2px solid #29233A",
                    borderRadius: "6px",
                    marginTop: "6px"
                  }}>
                    {searchResults.map((u) => (
                      <button
                        type="button"
                        key={u._id}
                        onClick={() => toggleUserInGroup(u)}
                        style={{
                          width: "100%",
                          padding: "8px",
                          textAlign: "left",
                          background: "transparent",
                          border: "none",
                          color: "#29233A",
                          fontFamily: "var(--font-mono)",
                          fontSize: "12px",
                          cursor: "pointer",
                          borderBottom: "1px solid var(--panel-border)"
                        }}
                      >
                        + {u.name} ({u.email})
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="modal-actions" style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowGroupModal(false)}
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={!groupName.trim() || selectedGroupUsers.length < 2}
                >
                  CREATE CANAL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT GROUP CRT MODAL */}
      {showEditGroupModal && selectedChat && selectedChat.isGroup && (
        <div className="modal-backdrop">
          <div className="modal-card hud-card">
            <h3 className="modal-title crt-glow">EDIT CANAL SETTINGS</h3>
            <p className="modal-subtitle">{selectedChat.name || "Group"}</p>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
              <Avatar
                src={selectedChat.avatar || null}
                fallback={(selectedChat.name || "G").charAt(0).toUpperCase()}
                size={44}
              />
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {}}
              >
                [UPDATE AVATAR]
              </button>
            </div>

            <div className="auth-field">
              <label>CANAL TITLE</label>
              <input
                type="text"
                value={editGroupName}
                onChange={(e) => {
                  playKeyPressSound();
                  setEditGroupName(e.target.value);
                }}
                className="sidebar-search"
              />
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowEditGroupModal(false)}
              >
                CANCEL
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={handleSaveEditGroup}
              >
                SAVE CANAL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GROUP INFO SIDE DRAWER */}
      {showGroupInfo && selectedChat && selectedChat.isGroup && (
        <div className="modal-backdrop" onClick={() => setShowGroupInfo(false)}>
          <div
            className="modal-card hud-card"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "420px" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 className="modal-title crt-glow">{selectedChat.name || "Group"}</h3>
              <button
                className="btn-secondary"
                onClick={() => setShowGroupInfo(false)}
                style={{ padding: "4px 8px" }}
              >
                ✕
              </button>
            </div>

            <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--cyan)", marginBottom: "14px" }}>
              MEMBERS ({selectedChat.participants?.length || 0}):
            </p>

            <div style={{ maxHeight: "200px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "8px" }}>
              {(selectedChat.participants || []).map((u) => {
                const adminId = getGroupAdminId(selectedChat);
                const userId = getEntityId(u);
                const isYou = userId === currentUserId;
                const isAdmin = adminId && adminId === userId;

                return (
                  <div
                    key={getEntityId(u) || u.email}
                    style={{
                      padding: "8px",
                      background: "rgba(0, 243, 255, 0.05)",
                      border: "1px solid var(--panel-border)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "#fff" }}>
                      {u.name} {isYou && "[YOU]"} {isAdmin && "[ADMIN]"}
                    </span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "20px" }}>
              {getGroupAdminId(selectedChat) === currentUserId && (
                <>
                  <button
                    className="btn-secondary"
                    onClick={() => {
                      setShowGroupInfo(false);
                      handleOpenEditGroupModal();
                    }}
                  >
                    EDIT CANAL TITLE & AVATAR
                  </button>
                  <button className="btn-danger" onClick={handleDeleteGroup}>
                    DELETE CANAL
                  </button>
                </>
              )}
              <button className="btn-danger" onClick={handleLeaveGroup}>
                LEAVE CANAL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatPage;
