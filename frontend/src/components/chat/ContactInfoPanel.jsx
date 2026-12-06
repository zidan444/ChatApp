import React, { useState } from "react";
import { UserAvatar } from "./LeftSidebar";
import { formatMessageDate } from "../../utils/dateFormat";
import { PROFILE_BADGES } from "../../utils/avatarConfig";
import { getFriendshipTier } from "../../utils/socialData";
import PixelStatusIcon from "../social/PixelStatusIcon";

const isImageAttachment = (att) => {
  if (!att?.url) return false;
  if (att.url.startsWith("data:image/")) return true;
  return /\.(png|jpe?g|gif|webp|svg)$/i.test(att.filename || att.url);
};

const estimateSizeLabel = (url) => {
  if (!url) return "File";
  if (url.startsWith("data:")) {
    const approxBytes = Math.round((url.length * 3) / 4);
    if (approxBytes > 1024 * 1024) {
      return `${(approxBytes / (1024 * 1024)).toFixed(1)} MB`;
    }
    return `${Math.max(1, Math.round(approxBytes / 1024))} KB`;
  }
  return "Shared";
};

const ContactInfoPanel = ({
  selectedChat,
  messages,
  onlineUsers,
  showFriendshipScore = true,
  onToggleFriendshipScore,
  isOpenDrawer,
  onCloseDrawer,
  onOpenGroupInfo,
  getChatTitleAndUser,
  getEntityId,
}) => {
  const [showAllMedia, setShowAllMedia] = useState(false);
  const [showAllFiles, setShowAllFiles] = useState(false);

  const info = selectedChat ? getChatTitleAndUser(selectedChat) : null;
  const isGroup = selectedChat?.isGroup;
  const primaryOther = info?.primaryOther;
  const displayName = selectedChat
    ? isGroup
      ? selectedChat.name || info.title
      : info.title
    : "No Chat Selected";
  const isOnline =
    selectedChat &&
    !isGroup &&
    primaryOther &&
    onlineUsers.includes(getEntityId(primaryOther));

  // Extract real shared media & files from the current conversation's messages
  const allAttachments = (messages || []).flatMap((msg) =>
    (msg.attachments || []).map((att) => ({
      ...att,
      createdAt: msg.createdAt,
    }))
  );

  const sharedMedia = allAttachments.filter(isImageAttachment);
  const sharedFiles = allAttachments.filter((att) => !isImageAttachment(att));

  const visibleMedia = showAllMedia ? sharedMedia : sharedMedia.slice(0, 3);
  const visibleFiles = showAllFiles ? sharedFiles : sharedFiles.slice(0, 3);

  const otherBadges = (primaryOther?.badges || ["early-user"]).slice(0, 3);
  const nameplateClass =
    !isGroup && primaryOther?.nameplate && primaryOther.nameplate !== "classic"
      ? `ym-nameplate-${primaryOther.nameplate}`
      : "";

  const friendship = getFriendshipTier(messages || []);

  return (
    <aside
      className={`ym-panel ym-contact-panel ${isOpenDrawer ? "open" : ""}`}
      aria-label="Contact Information"
    >
      {/* Pastel Pink Window Titlebar */}
      <div className="ym-contact-titlebar">
        <span className="ym-contact-title">Contact Info</span>
        <div className="ym-win-btns">
          <span className="ym-win-ctrl" aria-hidden="true">_</span>
          <span className="ym-win-ctrl" aria-hidden="true">□</span>
          <button
            type="button"
            className="ym-win-ctrl"
            onClick={onCloseDrawer}
            aria-label="Close contact info"
            style={{ cursor: "pointer" }}
          >
            ×
          </button>
        </div>
      </div>

      <div className="ym-contact-body">
        {selectedChat ? (
          <>
            {/* Profile Summary */}
            <div className="ym-contact-profile">
              <div className="ym-avatar-wrap">
                <UserAvatar
                  src={isGroup ? selectedChat.avatar : primaryOther?.avatar}
                  avatarConfig={primaryOther?.avatarConfig}
                  seed={getEntityId(primaryOther) || displayName}
                  borderStyle={primaryOther?.avatarBorder}
                  isGroup={isGroup}
                  fallback={displayName}
                  size={84}
                />
                {isOnline && (
                  <span
                    className="ym-online-dot"
                    style={{ width: 14, height: 14 }}
                  />
                )}
              </div>

              <div className={`ym-contact-name ${nameplateClass}`}>
                {displayName}
              </div>

              <div className="ym-contact-status">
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
                    ? `${selectedChat.participants?.length || 0} Participants`
                    : isOnline
                    ? "Online"
                    : "Offline"}
                </span>
              </div>

              {!isGroup && (
                <>
                  <div
                    className="ym-contact-bio"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    <PixelStatusIcon icon={primaryOther?.statusIcon} size={14} />
                    <span>{primaryOther?.statusMessage || primaryOther?.email}</span>
                  </div>

                  {/* Earned Badges */}
                  <div className="ym-badge-row">
                    {otherBadges.map((bId) => {
                      const b = PROFILE_BADGES.find((x) => x.id === bId);
                      if (!b) return null;
                      return (
                        <span key={b.id} className="ym-profile-badge" title={b.desc}>
                          {b.icon} {b.label}
                        </span>
                      );
                    })}
                  </div>

                  {showFriendshipScore ? (
                    <div className="ym-friendship-box">
                      <div className="ym-friendship-pill">
                        💜 Lv.{friendship.level} • {friendship.title}
                      </div>
                      <div className="ym-friendship-bar">
                        <div
                          className="ym-friendship-fill"
                          style={{ width: `${friendship.progressPct}%` }}
                        />
                      </div>
                      <div className="ym-friendship-sub">
                        {friendship.unlockHint}
                      </div>
                      {onToggleFriendshipScore && (
                        <button
                          type="button"
                          className="ym-section-link"
                          style={{ marginTop: 4, fontSize: 10 }}
                          onClick={onToggleFriendshipScore}
                        >
                          Hide Friendship Meter
                        </button>
                      )}
                    </div>
                  ) : (
                    onToggleFriendshipScore && (
                      <button
                        type="button"
                        className="ym-section-link"
                        style={{ marginTop: 8, fontSize: 11 }}
                        onClick={onToggleFriendshipScore}
                      >
                        Show Friendship Meter
                      </button>
                    )
                  )}
                </>
              )}

              {isGroup && (
                <button
                  type="button"
                  className="ym-tab-btn"
                  style={{ marginTop: 8, width: "100%" }}
                  onClick={onOpenGroupInfo}
                >
                  Manage Group
                </button>
              )}
            </div>

            {/* Shared Media (3-column horizontal thumbnail grid) */}
            <section>
              <div className="ym-section-head">
                <h4>Shared Media</h4>
                {sharedMedia.length > 3 && (
                  <button
                    type="button"
                    className="ym-section-link"
                    onClick={() => setShowAllMedia((s) => !s)}
                  >
                    {showAllMedia ? "Show less" : "See all →"}
                  </button>
                )}
              </div>

              {visibleMedia.length > 0 ? (
                <div className="ym-media-grid">
                  {visibleMedia.map((media, idx) => (
                    <a
                      key={idx}
                      href={media.url}
                      target="_blank"
                      rel="noreferrer"
                      className="ym-media-thumb"
                      title={media.filename || "Shared image"}
                    >
                      <img src={media.url} alt={media.filename || "Shared media"} />
                    </a>
                  ))}
                </div>
              ) : (
                <div className="ym-empty-subtext">No shared media yet</div>
              )}
            </section>

            {/* Shared Files */}
            <section>
              <div className="ym-section-head">
                <h4>Files</h4>
                {sharedFiles.length > 3 && (
                  <button
                    type="button"
                    className="ym-section-link"
                    onClick={() => setShowAllFiles((s) => !s)}
                  >
                    {showAllFiles ? "Show less" : "See all →"}
                  </button>
                )}
              </div>

              {visibleFiles.length > 0 ? (
                visibleFiles.map((file, idx) => (
                  <a
                    key={idx}
                    href={file.url}
                    download={file.filename || "document"}
                    className="ym-file-card"
                  >
                    <div className="ym-file-icon" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path d="M14 2v6h6" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="ym-file-meta">
                      <div className="ym-file-name">{file.filename || "Attachment"}</div>
                      <div className="ym-file-sub">
                        {estimateSizeLabel(file.url)}
                        {file.createdAt ? ` • ${formatMessageDate(file.createdAt)}` : ""}
                      </div>
                    </div>
                  </a>
                ))
              ) : (
                <div className="ym-empty-subtext">No shared files yet</div>
              )}
            </section>
          </>
        ) : (
          <div className="ym-empty-subtext" style={{ marginTop: 24 }}>
            Select a conversation to view contact details, shared media, and files.
          </div>
        )}
      </div>
    </aside>
  );
};

export default ContactInfoPanel;
