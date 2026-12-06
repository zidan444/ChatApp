import React from "react";

// Subtle theme-specific pixel-art accents rendered ONLY when a custom per-chat theme is selected
const ChatThemeBackdrop = ({ themeId }) => {
  if (!themeId || themeId === "default") return null;

  if (themeId === "sakura-garden") {
    return (
      <div className="ym-custom-theme-decor" aria-hidden="true">
        <svg viewBox="0 0 120 40" className="ym-theme-top-svg" shapeRendering="crispEdges">
          <rect x="10" y="6" width="3" height="2" fill="#F48EC4" />
          <rect x="28" y="14" width="2" height="2" fill="#EC91D2" />
          <rect x="64" y="8" width="3" height="2" fill="#F48EC4" />
          <rect x="92" y="18" width="3" height="2" fill="#F7A8D4" />
          <rect x="108" y="7" width="2" height="2" fill="#EC91D2" />
        </svg>
      </div>
    );
  }

  if (themeId === "snowy-mountains") {
    return (
      <div className="ym-custom-theme-decor" aria-hidden="true">
        <svg
          viewBox="0 0 160 40"
          preserveAspectRatio="xMidYMax slice"
          className="ym-theme-bottom-svg"
          shapeRendering="crispEdges"
        >
          <path d="M0 40 L26 15 L52 34 L82 9 L114 32 L138 14 L160 32 V40 Z" fill="#2B2152" />
          <path d="M26 15 L19 22 L24 21 L27 24 L33 21 Z" fill="#F5ECFF" />
          <path d="M82 9 L72 19 L79 18 L83 22 L91 18 Z" fill="#F5ECFF" />
          <path d="M138 14 L131 21 L137 20 L141 23 L146 20 Z" fill="#D9C8FF" />
        </svg>
      </div>
    );
  }

  if (themeId === "summer-paradise") {
    return (
      <div className="ym-custom-theme-decor" aria-hidden="true">
        <svg
          viewBox="0 0 160 40"
          preserveAspectRatio="xMidYMax slice"
          className="ym-theme-bottom-svg"
          shapeRendering="crispEdges"
        >
          <path d="M0 30 Q40 18 82 28 T160 26 V40 H0 Z" fill="#7CD48B" />
          <path d="M0 34 Q50 26 105 33 T160 32 V40 H0 Z" fill="#5BB56E" />
        </svg>
      </div>
    );
  }

  if (themeId === "ocean-dreams") {
    return (
      <div className="ym-custom-theme-decor" aria-hidden="true">
        <svg
          viewBox="0 0 160 36"
          preserveAspectRatio="xMidYMax slice"
          className="ym-theme-bottom-svg"
          shapeRendering="crispEdges"
        >
          <rect x="0" y="20" width="160" height="16" fill="#6AA8F2" fillOpacity="0.55" />
          <rect x="0" y="26" width="160" height="10" fill="#4E8EE0" fillOpacity="0.65" />
          <rect x="12" y="21" width="14" height="2" fill="#FFF9FD" />
          <rect x="68" y="23" width="18" height="2" fill="#FFF9FD" />
          <rect x="122" y="21" width="12" height="2" fill="#FFF9FD" />
        </svg>
      </div>
    );
  }

  if (themeId === "retro-computer") {
    return (
      <div className="ym-custom-theme-decor" aria-hidden="true">
        <svg viewBox="0 0 120 40" className="ym-theme-top-svg" shapeRendering="crispEdges">
          <rect x="92" y="5" width="22" height="14" fill="#FFF0D6" stroke="#30243D" strokeWidth="1" />
          <rect x="92" y="5" width="22" height="4" fill="#EC91D2" stroke="#30243D" strokeWidth="1" />
          <rect x="95" y="12" width="10" height="2" fill="#9B7CE8" />
        </svg>
      </div>
    );
  }

  return null;
};

export default ChatThemeBackdrop;
