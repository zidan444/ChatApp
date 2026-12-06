import React from "react";

/**
 * Tiny crisp Y2K pixel-art status icons (no generic emojis).
 */
const PixelStatusIcon = ({ icon = "sparkles", size = 14 }) => {
  const s = size;
  const props = {
    width: s,
    height: s,
    viewBox: "0 0 16 16",
    fill: "none",
    shapeRendering: "crispEdges",
    "aria-hidden": "true",
    style: { flexShrink: 0, display: "inline-block", verticalAlign: "middle" },
  };

  switch (icon) {
    case "palm":
      return (
        <svg {...props}>
          <rect x="7" y="7" width="2" height="8" fill="#B57B45" />
          <rect x="3" y="4" width="4" height="2" fill="#46B96E" />
          <rect x="9" y="4" width="4" height="2" fill="#46B96E" />
          <rect x="5" y="2" width="6" height="2" fill="#70D68F" />
          <rect x="2" y="6" width="2" height="2" fill="#3C9F5F" />
          <rect x="12" y="6" width="2" height="2" fill="#3C9F5F" />
          <rect x="4" y="14" width="8" height="2" fill="#F9D58C" />
        </svg>
      );
    case "moon":
      return (
        <svg {...props}>
          <rect x="5" y="2" width="5" height="2" fill="#F9D58C" />
          <rect x="3" y="4" width="4" height="2" fill="#F9D58C" />
          <rect x="3" y="6" width="3" height="4" fill="#F9D58C" />
          <rect x="3" y="10" width="4" height="2" fill="#F9D58C" />
          <rect x="5" y="12" width="5" height="2" fill="#F9D58C" />
          <rect x="10" y="11" width="2" height="2" fill="#D5C9FA" />
          <rect x="12" y="4" width="2" height="2" fill="#B9A0FF" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...props}>
          <rect x="5" y="5" width="5" height="2" fill="#FFFFFF" />
          <rect x="3" y="7" width="10" height="4" fill="#FFFFFF" />
          <rect x="2" y="9" width="12" height="2" fill="#DCE9FA" />
          <rect x="5" y="4" width="5" height="1" fill="#30243D" />
          <rect x="2" y="11" width="12" height="1" fill="#30243D" />
        </svg>
      );
    case "tv":
      return (
        <svg {...props}>
          <rect x="4" y="2" width="2" height="2" fill="#EC91D2" />
          <rect x="10" y="2" width="2" height="2" fill="#EC91D2" />
          <rect x="2" y="4" width="12" height="9" fill="#30243D" />
          <rect x="3" y="5" width="8" height="7" fill="#AED7F2" />
          <rect x="5" y="7" width="2" height="2" fill="#30243D" />
          <rect x="8" y="7" width="2" height="2" fill="#30243D" />
          <rect x="12" y="6" width="1" height="2" fill="#EC91D2" />
          <rect x="12" y="9" width="1" height="2" fill="#F9D58C" />
        </svg>
      );
    case "coffee":
      return (
        <svg {...props}>
          <rect x="5" y="2" width="1" height="3" fill="#B9A0FF" />
          <rect x="9" y="2" width="1" height="3" fill="#B9A0FF" />
          <rect x="3" y="6" width="8" height="7" fill="#FFFFFF" />
          <rect x="4" y="7" width="6" height="2" fill="#8B5A3C" />
          <rect x="11" y="7" width="2" height="4" fill="#EC91D2" />
          <rect x="2" y="13" width="10" height="2" fill="#30243D" />
        </svg>
      );
    case "gamepad":
      return (
        <svg {...props}>
          <rect x="2" y="5" width="12" height="6" fill="#30243D" />
          <rect x="3" y="6" width="10" height="4" fill="#B9A0FF" />
          <rect x="4" y="7" width="3" height="1" fill="#30243D" />
          <rect x="5" y="6" width="1" height="3" fill="#30243D" />
          <rect x="10" y="7" width="1" height="1" fill="#EC91D2" />
          <rect x="11" y="8" width="1" height="1" fill="#F9D58C" />
        </svg>
      );
    case "headphones":
      return (
        <svg {...props}>
          <rect x="4" y="2" width="8" height="2" fill="#30243D" />
          <rect x="3" y="4" width="2" height="5" fill="#30243D" />
          <rect x="11" y="4" width="2" height="5" fill="#30243D" />
          <rect x="2" y="8" width="3" height="5" fill="#EC91D2" />
          <rect x="11" y="8" width="3" height="5" fill="#AED7F2" />
        </svg>
      );
    case "fire":
      return (
        <svg {...props}>
          <rect x="7" y="2" width="2" height="3" fill="#F9D58C" />
          <rect x="5" y="5" width="6" height="4" fill="#FF7597" />
          <rect x="4" y="8" width="8" height="5" fill="#FF9270" />
          <rect x="6" y="10" width="4" height="3" fill="#FFF0AE" />
        </svg>
      );
    case "cat":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="2" height="2" fill="#EC91D2" />
          <rect x="11" y="3" width="2" height="2" fill="#EC91D2" />
          <rect x="3" y="5" width="10" height="7" fill="#FFE6F2" />
          <rect x="5" y="7" width="2" height="2" fill="#30243D" />
          <rect x="9" y="7" width="2" height="2" fill="#30243D" />
          <rect x="7" y="9" width="2" height="1" fill="#EC91D2" />
        </svg>
      );
    case "sparkles":
    default:
      return (
        <svg {...props}>
          <rect x="7" y="1" width="2" height="12" fill="#F9D58C" />
          <rect x="2" y="6" width="12" height="2" fill="#F9D58C" />
          <rect x="6" y="5" width="4" height="4" fill="#FFFFFF" />
          <rect x="12" y="11" width="3" height="1" fill="#EC91D2" />
          <rect x="13" y="10" width="1" height="3" fill="#EC91D2" />
        </svg>
      );
  }
};

export default PixelStatusIcon;
