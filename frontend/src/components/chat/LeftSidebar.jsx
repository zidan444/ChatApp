import React, { useState, useEffect, useRef } from "react";
import { formatMessageTime } from "../../utils/dateFormat";
import PixelAvatar from "../avatar/PixelAvatar";
import PixelStatusIcon from "../social/PixelStatusIcon";
import "../../styles/avatarStudio.css";

const PixelHeartLogo = () => (
  <svg
    width="34"
    height="32"
    viewBox="0 0 38 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {/* Pixel Speech Bubble Border */}
    <rect x="6" y="1" width="26" height="2" fill="#30243D" />
    <rect x="3" y="3" width="3" height="2" fill="#30243D" />
    <rect x="32" y="3" width="3" height="2" fill="#30243D" />
    <rect x="1" y="5" width="2" height="17" fill="#30243D" />
    <rect x="35" y="5" width="2" height="17" fill="#30243D" />
    <rect x="3" y="22" width="3" height="2" fill="#30243D" />
    <rect x="32" y="22" width="3" height="2" fill="#30243D" />
    <rect x="6" y="24" width="6" height="2" fill="#30243D" />
    <rect x="18" y="24" width="14" height="2" fill="#30243D" />
    <rect x="10" y="26" width="2" height="5" fill="#30243D" />
    <rect x="12" y="29" width="2" height="2" fill="#30243D" />
    <rect x="14" y="27" width="2" height="2" fill="#30243D" />
    <rect x="16" y="25" width="2" height="2" fill="#30243D" />

    {/* Bubble White Fill */}
    <rect x="6" y="3" width="26" height="21" fill="#FFFFFF" />
    <rect x="3" y="5" width="32" height="17" fill="#FFFFFF" />
    <rect x="12" y="24" width="6" height="4" fill="#FFFFFF" />
    <rect x="12" y="26" width="2" height="3" fill="#FFFFFF" />

    {/* Pink Pixel Heart */}
    <rect x="12" y="8" width="5" height="2" fill="#EC91D2" />
    <rect x="21" y="8" width="5" height="2" fill="#EC91D2" />
    <rect x="10" y="10" width="9" height="2" fill="#EC91D2" />
    <rect x="19" y="10" width="9" height="2" fill="#EC91D2" />
    <rect x="10" y="12" width="18" height="4" fill="#EC91D2" />
    <rect x="12" y="16" width="14" height="2" fill="#EC91D2" />
    <rect x="14" y="18" width="10" height="2" fill="#EC91D2" />
    <rect x="16" y="20" width="6" height="2" fill="#EC91D2" />
    <rect x="18" y="22" width="2" height="1" fill="#EC91D2" />
    <rect x="12" y="10" width="2" height="2" fill="#FFFFFF" />
  </svg>
);

export const UserAvatar = ({
  src,
  fallback,
  avatarConfig,
  seed,
  borderStyle = "classic",
  isGroup = false,
  size = 38,
}) => {
  if (!isGroup) {
    return (
      <PixelAvatar
        config={avatarConfig}
        seed={seed || fallback || "dreamchat"}
        borderStyle={borderStyle}
        size={size}
      />
    );
  }
  return (
    <div
      className="ym-avatar"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(12, Math.round(size * 0.38)),
      }}
    >
      {src ? (
        <img src={src} alt={fallback || "Avatar"} />
      ) : (
        <span>{(fallback || "?").charAt(0).toUpperCase()}</span>
      )}
    </div>
  );
};

const LeftSidebar = ({
  isDark,
  onToggleTheme,
  sfxEnabled,
  onToggleSfx,
  user,
  currentUserId,
  chats,
  allUsers,
  loadingAllUsers,
  selectedChat,
  onlineUsers,
  isTyping,
  typingChatId,
  searchTerm,
  searchMode,
  searchResults,
  userSearchLoading,
  onSearchChange,
  onSelectChat,
  onAccessUserChat,
  onOpenNewChat,
  onOpenProfile,
  onOpenLeaderboard,
  onOpenDailyQuestion,
  dailyQuestionText,
  showFriendshipScore,
  onToggleFriendshipScore,
  onLogout,
  getChatTitleAndUser,
  getEntityId,
}) => {
  const [filterTab, setFilterTab] = useState("all");
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const settingsRef = useRef(null);

  useEffect(() => {
    if (!showSettingsMenu) return;
    const handleOutside = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
        setShowSettingsMenu(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setShowSettingsMenu(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [showSettingsMenu]);

  const unreadChatsCount = chats.filter((c) => (c.unreadCount || 0) > 0).length;
  const groupsCount = chats.filter((c) => c.isGroup).length;

  const existingDirectUserIds = new Set(
    chats
      .filter((c) => !c.isGroup)
      .flatMap((c) => c.participants || [])
      .map((p) => getEntityId(p))
      .filter((id) => id && id !== currentUserId)
  );

  const otherRegisteredUsers = (allUsers || []).filter((u) => {
    const uid = getEntityId(u);
    return uid && uid !== currentUserId && !existingDirectUserIds.has(uid);
  });

  const filteredChats = chats.filter((chat) => {
    if (filterTab === "unread") return (chat.unreadCount || 0) > 0;
    if (filterTab === "groups") return Boolean(chat.isGroup);
    return true;
  });

  const totalAllCount = chats.length + otherRegisteredUsers.length;

  const onlineOthersCount = onlineUsers.filter((id) => id !== currentUserId).length;

  return (
    <aside className="ym-panel ym-sidebar" aria-label="Conversations">
      {/* Y2K Desktop Window Titlebar */}
      <div className="ym-sidebar-titlebar">
        <span className="ym-contact-title">Buddy_List.exe</span>
        <div className="ym-win-btns" aria-hidden="true">
          <span className="ym-win-ctrl">_</span>
          <span className="ym-win-ctrl">□</span>
          <span className="ym-win-ctrl">×</span>
        </div>
      </div>

      {/* Brand Header */}
      <div className="ym-brand-header">
        <div className="ym-brand-left">
          <PixelHeartLogo />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span className="ym-brand-title">DreamChat</span>
            <span className="ym-brand-sub">
              <span className="ym-status-pill-dot" />
              {onlineOthersCount} online now
            </span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button
            type="button"
            className="ym-icon-btn"
            onClick={onOpenLeaderboard}
            aria-label="DreamArcade Leaderboard"
            title="DreamArcade Leaderboard"
          >
            🏆
          </button>
          <button
            type="button"
            className="ym-icon-btn ym-sidebar-theme-btn"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
                  fill="#B9A0FF"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" fill="#F9D58C" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z"
              fill="var(--ym-star-color)"
              stroke="var(--ym-border)"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="ym-new-chat-wrap">
        <button
          type="button"
          className="ym-new-chat-btn"
          onClick={onOpenNewChat}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2.2" />
            <path d="M12 8V16M8 12H16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <span>New Chat</span>
        </button>
      </div>

      {/* Compact Daily Question Conversation Starter Strip */}
      <div className="ym-dq-strip-wrap">
        <button
          type="button"
          className="ym-dq-strip"
          onClick={onOpenDailyQuestion}
          title="Answer today's Daily Question or share in chat"
        >
          <span className="ym-dq-badge">DAILY Q</span>
          <span className="ym-dq-snippet">
            {dailyQuestionText || "Answer today's icebreaker..."}
          </span>
        </button>
      </div>

      {/* Search Field */}
      <div className="ym-search-wrap">
        <div className="ym-search-box">
          <span className="ym-search-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
              <path d="M20 20L16.2 16.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="text"
            className="ym-search-input"
            placeholder="Search chats..."
            value={searchTerm}
            onChange={onSearchChange}
            aria-label="Search chats or users"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="ym-tabs-row" role="tablist" aria-label="Filter conversations">
        <button
          type="button"
          role="tab"
          aria-selected={filterTab === "all"}
          className={`ym-tab-btn ${filterTab === "all" ? "active" : ""}`}
          onClick={() => setFilterTab("all")}
        >
          <span>All</span>
          <span className="ym-tab-count">{totalAllCount}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filterTab === "unread"}
          className={`ym-tab-btn ${filterTab === "unread" ? "active" : ""}`}
          onClick={() => setFilterTab("unread")}
        >
          <span>Unread</span>
          {unreadChatsCount > 0 && (
            <span className="ym-tab-count">{unreadChatsCount}</span>
          )}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filterTab === "groups"}
          className={`ym-tab-btn ${filterTab === "groups" ? "active" : ""}`}
          onClick={() => setFilterTab("groups")}
        >
          <span>Groups</span>
          {groupsCount > 0 && (
            <span className="ym-tab-count">{groupsCount}</span>
          )}
        </button>
      </div>

      {/* Conversation List */}
      <div className="ym-convo-list">
        {searchMode ? (
          userSearchLoading ? (
            <p className="ym-empty-subtext">Searching users...</p>
          ) : searchResults.length === 0 ? (
            <p className="ym-empty-subtext">No users found</p>
          ) : (
            searchResults.map((u, idx) => {
              const uid = getEntityId(u);
              const isOnline = uid && onlineUsers.includes(uid);
              return (
                <div
                  key={uid || u.email || `search-${idx}`}
                  className="ym-convo-item"
                  onClick={() => onAccessUserChat(u._id)}
                >
                  <div className="ym-avatar-wrap">
                        <UserAvatar
                          avatarConfig={u.avatarConfig}
                          seed={uid || u.name}
                          borderStyle={u.avatarBorder}
                          fallback={u.name}
                          size={40}
                        />
                    {isOnline && <span className="ym-online-dot" />}
                  </div>
                  <div className="ym-convo-body">
                    <div className="ym-convo-top">
                      <span className="ym-convo-name">{u.name}</span>
                    </div>
                    <div className="ym-convo-bottom">
                      <span className="ym-convo-preview">{u.email}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )
        ) : (
          <>
            {filteredChats.map((chat, idx) => {
              const isGroup = chat.isGroup;
              const { title, primaryOther } = getChatTitleAndUser(chat);
              const displayTitle = isGroup ? chat.name || title : title;
              const isOnline =
                !isGroup &&
                primaryOther &&
                onlineUsers.includes(getEntityId(primaryOther));
              const isActive = selectedChat && selectedChat._id === chat._id;

              const preview =
                isTyping && typingChatId === chat._id
                  ? "Typing..."
                  : chat.latestMessage?.content
                  ? chat.latestMessage.content
                  : chat.latestMessage?.attachments?.length
                  ? "Sent an attachment"
                  : "Tap to start chatting";

              return (
                <div
                  key={`${chat._id}-${idx}`}
                  className={`ym-convo-item ${isActive ? "active" : ""}`}
                  onClick={() => onSelectChat(chat)}
                >
                  <div className="ym-avatar-wrap">
                    <UserAvatar
                      src={isGroup ? chat.avatar : primaryOther?.avatar}
                      avatarConfig={primaryOther?.avatarConfig}
                      seed={getEntityId(primaryOther) || displayTitle}
                      borderStyle={primaryOther?.avatarBorder}
                      isGroup={isGroup}
                      fallback={displayTitle}
                      size={40}
                    />
                    {isOnline && <span className="ym-online-dot" />}
                  </div>
                  <div className="ym-convo-body">
                    <div className="ym-convo-top">
                      <span className="ym-convo-name">{displayTitle}</span>
                      {chat.latestMessage?.createdAt && (
                        <span className="ym-convo-time">
                          {formatMessageTime(chat.latestMessage.createdAt)}
                        </span>
                      )}
                    </div>
                    <div className="ym-convo-bottom">
                      <span className="ym-convo-preview">{preview}</span>
                      {chat.unreadCount > 0 && (
                        <span className="ym-unread-badge">
                          {chat.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {filterTab === "all" && otherRegisteredUsers.length > 0 && (
              <>
                <div className="ym-convo-divider">
                  <span>ALL_USERS • {otherRegisteredUsers.length}</span>
                </div>
                {otherRegisteredUsers.map((u, idx) => {
                  const uid = getEntityId(u);
                  const isOnline = uid && onlineUsers.includes(uid);
                  return (
                    <div
                      key={uid || u.email || `user-${idx}`}
                      className="ym-convo-item"
                      onClick={() => onAccessUserChat(u._id)}
                    >
                      <div className="ym-avatar-wrap">
                            <UserAvatar
                          avatarConfig={u.avatarConfig}
                          seed={uid || u.name}
                          borderStyle={u.avatarBorder}
                          fallback={u.name}
                          size={40}
                        />
                        {isOnline && <span className="ym-online-dot" />}
                      </div>
                      <div className="ym-convo-body">
                        <div className="ym-convo-top">
                          <span className="ym-convo-name">{u.name}</span>
                        </div>
                        <div className="ym-convo-bottom">
                          <span className="ym-convo-preview">
                            {isOnline ? "Online • Click to chat" : u.email || "Click to chat"}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </>
            )}

            {filteredChats.length === 0 &&
              (filterTab !== "all" || otherRegisteredUsers.length === 0) && (
                <p className="ym-empty-subtext">
                  {loadingAllUsers
                    ? "Loading contacts..."
                    : filterTab === "unread"
                    ? "No unread messages"
                    : filterTab === "groups"
                    ? "No group chats yet"
                    : "No users registered yet"}
                </p>
              )}
          </>
        )}
      </div>

      {/* Bottom Profile Bar */}
      <div ref={settingsRef} className="ym-sidebar-footer" style={{ position: "relative" }}>
        <div className="ym-footer-user" onClick={onOpenProfile} title="Open Profile">
          <div className="ym-avatar-wrap">
            <UserAvatar
              avatarConfig={user?.avatarConfig}
              seed={currentUserId || user?.name}
              borderStyle={user?.avatarBorder}
              fallback={user?.name}
              size={36}
            />
            <span className="ym-online-dot" />
          </div>
          <div className="ym-footer-meta">
            <span className="ym-footer-name">{user?.name || "User"}</span>
            <span className="ym-footer-status">
              <PixelStatusIcon icon={user?.statusIcon} size={11} />
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 138 }}>
                {user?.statusMessage || "Online"}
              </span>
            </span>
          </div>
        </div>

        <button
          type="button"
          className="ym-icon-btn"
          onClick={() => setShowSettingsMenu((s) => !s)}
          aria-label="Account settings"
          title="Settings"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="2" />
            <path
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        </button>

        {showSettingsMenu && (
          <div
            className="ym-more-menu"
            style={{ top: "auto", bottom: "56px", right: "10px" }}
          >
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
            <button
              type="button"
              onClick={onToggleFriendshipScore}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>Friendship Levels</span>
              <span style={{ fontWeight: 700 }}>
                {showFriendshipScore ? "ON" : "OFF"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowSettingsMenu(false);
                onOpenProfile();
              }}
            >
              Profile Settings
            </button>
            <button
              type="button"
              onClick={() => {
                setShowSettingsMenu(false);
                onLogout();
              }}
              style={{ color: "#C22E78", fontWeight: 700 }}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default LeftSidebar;
