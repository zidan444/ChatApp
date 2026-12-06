import React from "react";
import {
  DEFAULT_AVATAR_CONFIG,
  getDeterministicAvatarConfig,
  shadeHex,
} from "../../utils/avatarConfig";

const renderBackground = (bgId, customBg) => {
  switch (bgId) {
    case "pink-pastel":
      return (
        <>
          <rect width="64" height="64" fill="#F8D1E4" />
          <rect x="0" y="38" width="64" height="26" fill="#F5B8D8" fillOpacity="0.65" />
          <rect x="8" y="10" width="2" height="2" fill="#FFF9FD" />
          <rect x="50" y="14" width="2" height="2" fill="#FFF9FD" />
          <rect x="14" y="24" width="1" height="1" fill="#FFF9FD" />
        </>
      );
    case "blue-sky":
      return (
        <>
          <rect width="64" height="64" fill="#A9C4F5" />
          <rect x="0" y="40" width="64" height="24" fill="#C7DBFA" fillOpacity="0.55" />
          <rect x="6" y="10" width="14" height="5" fill="#FFF9FD" />
          <rect x="9" y="8" width="8" height="3" fill="#FFF9FD" />
          <rect x="44" y="16" width="14" height="5" fill="#FFF9FD" />
          <rect x="47" y="14" width="8" height="3" fill="#FFF9FD" />
        </>
      );
    case "midnight-galaxy":
      return (
        <>
          <rect width="64" height="64" fill="#1E183B" />
          <rect x="0" y="34" width="64" height="30" fill="#2E2054" fillOpacity="0.7" />
          <rect x="8" y="9" width="2" height="2" fill="#F5ECFF" />
          <rect x="52" y="11" width="4" height="4" fill="#F9D58C" />
          <rect x="54" y="11" width="3" height="3" fill="#1E183B" />
          <rect x="14" y="22" width="1" height="1" fill="#B9A0FF" />
          <rect x="48" y="28" width="2" height="2" fill="#F08BCB" />
          <rect x="6" y="42" width="1" height="1" fill="#F5ECFF" />
        </>
      );
    case "sakura":
      return (
        <>
          <rect width="64" height="64" fill="#FCE0EE" />
          <rect x="6" y="10" width="3" height="2" fill="#F48EC4" />
          <rect x="16" y="22" width="2" height="2" fill="#EC91D2" />
          <rect x="50" y="12" width="3" height="2" fill="#F48EC4" />
          <rect x="54" y="28" width="2" height="2" fill="#F48EC4" />
          <rect x="10" y="42" width="2" height="2" fill="#EC91D2" />
        </>
      );
    case "retro-grid":
      return (
        <>
          <rect width="64" height="64" fill="#C7A5ED" />
          {[8, 16, 24, 32, 40, 48, 56].map((p) => (
            <React.Fragment key={p}>
              <rect x={p} y="0" width="1" height="64" fill="#FFFFFF" fillOpacity="0.35" />
              <rect x="0" y={p} width="64" height="1" fill="#FFFFFF" fillOpacity="0.35" />
            </React.Fragment>
          ))}
        </>
      );
    case "pixel-clouds":
      return (
        <>
          <rect width="64" height="64" fill="#B9C8FF" />
          <rect x="4" y="12" width="18" height="6" fill="#FFF9FD" />
          <rect x="8" y="9" width="10" height="4" fill="#FFF9FD" />
          <rect x="40" y="16" width="18" height="6" fill="#FFF9FD" />
          <rect x="44" y="13" width="10" height="4" fill="#FFF9FD" />
          <rect x="4" y="34" width="14" height="4" fill="#E6D5FF" />
        </>
      );
    case "custom":
      return <rect width="64" height="64" fill={customBg || "#E6D5FF"} />;
    case "lavender-sky":
    default:
      return (
        <>
          <rect width="64" height="64" fill="#DCD0FF" />
          <rect x="0" y="36" width="64" height="28" fill="#E6B8EC" fillOpacity="0.45" />
          <rect x="10" y="10" width="2" height="2" fill="#FFF9FD" />
          <rect x="50" y="12" width="2" height="2" fill="#F9D58C" />
          <rect x="48" y="30" width="1" height="1" fill="#FFF9FD" />
        </>
      );
  }
};

const renderBackHair = (style, color, dark, outline) => {
  switch (style) {
    case "long":
      return (
        <g>
          <rect x="14" y="16" width="36" height="38" fill={dark} stroke={outline} strokeWidth="1.2" />
          <rect x="16" y="18" width="32" height="34" fill={color} />
        </g>
      );
    case "wavy":
      return (
        <g>
          <path d="M13 18 H51 V34 L48 40 L51 46 L48 52 H16 L13 46 L16 40 L13 34 Z" fill={color} stroke={outline} strokeWidth="1.2" />
        </g>
      );
    case "straight":
      return (
        <g>
          <rect x="15" y="16" width="34" height="36" fill={color} stroke={outline} strokeWidth="1.2" />
        </g>
      );
    case "curly":
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2">
          <circle cx="15" cy="24" r="5.5" />
          <circle cx="49" cy="24" r="5.5" />
          <circle cx="14" cy="34" r="5.5" />
          <circle cx="50" cy="34" r="5.5" />
          <circle cx="16" cy="43" r="4.5" />
          <circle cx="48" cy="43" r="4.5" />
        </g>
      );
    case "bob":
      return (
        <rect x="14" y="16" width="36" height="24" rx="4" fill={color} stroke={outline} strokeWidth="1.2" />
      );
    case "ponytail":
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2">
          <path d="M44 16 C54 16 56 28 53 42 C50 46 45 45 45 38 C46 30 45 24 42 20 Z" />
          <rect x="42" y="16" width="4" height="4" fill="#EC91D2" />
        </g>
      );
    case "bun":
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2">
          <circle cx="32" cy="8" r="7" />
          <rect x="26" y="11" width="12" height="3" fill="#EC91D2" />
        </g>
      );
    case "braids":
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2">
          {[22, 28, 34, 40, 46].map((y) => (
            <React.Fragment key={y}>
              <rect x="13" y={y} width="6" height="5" rx="2" />
              <rect x="45" y={y} width="6" height="5" rx="2" />
            </React.Fragment>
          ))}
          <rect x="14" y="51" width="4" height="2" fill="#EC91D2" />
          <rect x="46" y="51" width="4" height="2" fill="#EC91D2" />
        </g>
      );
    case "dreadlocks":
      return (
        <g fill={dark} stroke={outline} strokeWidth="1.1">
          {[13, 17, 43, 47].map((x) => (
            <rect key={x} x={x} y="18" width="4" height="34" rx="2" />
          ))}
        </g>
      );
    default:
      return null;
  }
};

const renderOutfit = (outfit, color, outline) => {
  const dark = shadeHex(color, -18);
  const light = shadeHex(color, 18);

  return (
    <g>
      {/* Base shoulders/torso */}
      <path
        d={
          outfit === "oversized"
            ? "M10 64 V50 C10 44 18 42 26 42 H38 C46 42 54 44 54 50 V64 Z"
            : "M13 64 V52 C13 46 20 43 27 43 H37 C44 43 51 46 51 52 V64 Z"
        }
        fill={color}
        stroke={outline}
        strokeWidth="1.4"
      />
      {/* Subtle shading */}
      <rect x="15" y="50" width="4" height="14" fill={dark} fillOpacity="0.45" />
      <rect x="45" y="50" width="4" height="14" fill={light} fillOpacity="0.35" />

      {outfit === "hoodie" && (
        <>
          <path d="M22 44 C24 50 40 50 42 44" fill={dark} stroke={outline} strokeWidth="1.2" />
          <rect x="27" y="49" width="2" height="9" fill="#FFF9FD" stroke={outline} strokeWidth="0.6" />
          <rect x="35" y="49" width="2" height="9" fill="#FFF9FD" stroke={outline} strokeWidth="0.6" />
        </>
      )}

      {outfit === "jacket" && (
        <>
          <rect x="27" y="44" width="10" height="20" fill="#FFF9FD" stroke={outline} strokeWidth="1.1" />
          <path d="M23 44 L27 52 L22 54" fill={dark} stroke={outline} strokeWidth="1" />
          <path d="M41 44 L37 52 L42 54" fill={dark} stroke={outline} strokeWidth="1" />
        </>
      )}

      {outfit === "sweater" && (
        <>
          <rect x="24" y="42" width="16" height="5" rx="2" fill={dark} stroke={outline} strokeWidth="1.1" />
          <rect x="18" y="54" width="28" height="3" fill={light} />
        </>
      )}

      {outfit === "shirt" && (
        <>
          <path d="M25 43 L32 49 L39 43" fill="#FFF9FD" stroke={outline} strokeWidth="1.1" />
          <rect x="31" y="49" width="2" height="15" fill={dark} />
        </>
      )}

      {outfit === "retro" && (
        <>
          <rect x="15" y="52" width="34" height="3" fill="#F9D58C" />
          <rect x="15" y="56" width="34" height="3" fill="#F48EC4" />
        </>
      )}

      {outfit === "streetwear" && (
        <>
          <rect x="22" y="43" width="20" height="4" fill={dark} />
          <rect x="24" y="52" width="16" height="8" rx="2" fill="#231B2E" stroke="#F9D58C" strokeWidth="1" />
        </>
      )}

      {outfit === "formal" && (
        <>
          <path d="M26 43 L32 54 L38 43 Z" fill="#FFF9FD" stroke={outline} strokeWidth="1" />
          <path d="M31 46 L33 46 L34 58 L32 60 L30 58 Z" fill="#EC4899" stroke={outline} strokeWidth="0.8" />
        </>
      )}
    </g>
  );
};

const renderFaceShape = (shape, skin, skinShadow, outline) => {
  switch (shape) {
    case "square":
      return (
        <g>
          <rect x="18" y="14" width="28" height="27" rx="5" fill={skin} stroke={outline} strokeWidth="1.4" />
          <rect x="19" y="15" width="4" height="24" rx="2" fill={skinShadow} fillOpacity="0.45" />
        </g>
      );
    case "oval":
      return (
        <g>
          <rect x="19" y="13" width="26" height="29" rx="12" fill={skin} stroke={outline} strokeWidth="1.4" />
          <rect x="20" y="17" width="4" height="20" rx="2" fill={skinShadow} fillOpacity="0.45" />
        </g>
      );
    case "heart":
      return (
        <g>
          <path
            d="M18 21 C18 14 25 13 32 13 C39 13 46 14 46 21 C46 31 38 41 32 42 C26 41 18 31 18 21 Z"
            fill={skin}
            stroke={outline}
            strokeWidth="1.4"
          />
        </g>
      );
    case "soft":
      return (
        <g>
          <rect x="18" y="14" width="28" height="27" rx="11" fill={skin} stroke={outline} strokeWidth="1.4" />
          <rect x="19" y="18" width="4" height="17" rx="2" fill={skinShadow} fillOpacity="0.4" />
        </g>
      );
    case "round":
    default:
      return (
        <g>
          <rect x="18" y="14" width="28" height="27" rx="13" fill={skin} stroke={outline} strokeWidth="1.4" />
          <rect x="19" y="18" width="4" height="16" rx="2" fill={skinShadow} fillOpacity="0.4" />
        </g>
      );
  }
};

const renderEyes = (eyeStyle, eyeColor, expression, outline) => {
  const effectiveStyle =
    expression === "sleepy"
      ? "sleepy"
      : expression === "laughing"
      ? "happy"
      : eyeStyle;

  if (effectiveStyle === "sleepy") {
    return (
      <g stroke={outline} strokeWidth="1.5" strokeLinecap="round" fill="none">
        <path d="M22 26 Q25 28 28 26" />
        <path d="M36 26 Q39 28 42 26" />
      </g>
    );
  }

  if (effectiveStyle === "happy") {
    return (
      <g stroke={outline} strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M22 27 Q25 23 28 27" />
        <path d="M36 27 Q39 23 42 27" />
      </g>
    );
  }

  if (effectiveStyle === "narrow") {
    return (
      <g>
        <rect x="22" y="25" width="6" height="3" rx="1" fill="#FFFFFF" stroke={outline} strokeWidth="1" />
        <rect x="24" y="25" width="3" height="3" fill={eyeColor} />
        <rect x="36" y="25" width="6" height="3" rx="1" fill="#FFFFFF" stroke={outline} strokeWidth="1" />
        <rect x="37" y="25" width="3" height="3" fill={eyeColor} />
      </g>
    );
  }

  if (effectiveStyle === "anime") {
    return (
      <g>
        <rect x="22" y="23" width="6" height="7" rx="2.5" fill="#FFFFFF" stroke={outline} strokeWidth="1" />
        <rect x="23" y="24" width="4.5" height="5" rx="1.8" fill={eyeColor} />
        <rect x="23.5" y="24.5" width="2" height="2" fill="#FFFFFF" />

        <rect x="36" y="23" width="6" height="7" rx="2.5" fill="#FFFFFF" stroke={outline} strokeWidth="1" />
        <rect x="36.5" y="24" width="4.5" height="5" rx="1.8" fill={eyeColor} />
        <rect x="37" y="24.5" width="2" height="2" fill="#FFFFFF" />
      </g>
    );
  }

  // Round default
  return (
    <g>
      <circle cx="25" cy="26" r="3" fill={eyeColor} stroke={outline} strokeWidth="1" />
      <circle cx="24" cy="25" r="1" fill="#FFFFFF" />
      <circle cx="39" cy="26" r="3" fill={eyeColor} stroke={outline} strokeWidth="1" />
      <circle cx="38" cy="25" r="1" fill="#FFFFFF" />
    </g>
  );
};

const renderEyebrows = (style, hairColor, expression, outline) => {
  const browColor = shadeHex(hairColor, -25) || outline;
  const w = style === "thick" ? 2 : 1.3;

  if (expression === "angry") {
    return (
      <g stroke={browColor} strokeWidth={w} strokeLinecap="round">
        <path d="M21 20 L28 22.5" />
        <path d="M43 20 L36 22.5" />
      </g>
    );
  }
  if (expression === "sad") {
    return (
      <g stroke={browColor} strokeWidth={w} strokeLinecap="round">
        <path d="M21 22.5 L28 20" />
        <path d="M43 22.5 L36 20" />
      </g>
    );
  }
  if (expression === "surprised") {
    return (
      <g stroke={browColor} strokeWidth={w} strokeLinecap="round" fill="none">
        <path d="M21 19 Q25 17 28 19" />
        <path d="M36 19 Q39 17 43 19" />
      </g>
    );
  }
  if (expression === "mischievous") {
    return (
      <g stroke={browColor} strokeWidth={w} strokeLinecap="round" fill="none">
        <path d="M21 21 L28 20" />
        <path d="M36 20 Q39 17.5 43 21" />
      </g>
    );
  }
  if (style === "curved") {
    return (
      <g stroke={browColor} strokeWidth={w} strokeLinecap="round" fill="none">
        <path d="M21 21 Q25 19 28 21" />
        <path d="M36 21 Q39 19 43 21" />
      </g>
    );
  }
  return (
    <g stroke={browColor} strokeWidth={w} strokeLinecap="round">
      <path d="M21 21 H28" />
      <path d="M36 21 H43" />
    </g>
  );
};

const renderMouth = (mouthStyle, expression, outline) => {
  const effective =
    expression === "laughing"
      ? "laughing"
      : expression === "surprised"
      ? "surprised"
      : expression === "sad"
      ? "sad"
      : expression === "angry"
      ? "frown"
      : expression === "mischievous"
      ? "playful"
      : mouthStyle;

  switch (effective) {
    case "laughing":
      return (
        <path
          d="M27 33 H37 C37 37 34 38 32 38 C30 38 27 37 27 33 Z"
          fill="#EC6B9E"
          stroke={outline}
          strokeWidth="1.2"
        />
      );
    case "surprised":
      return <circle cx="32" cy="35" r="2.3" fill="#EC6B9E" stroke={outline} strokeWidth="1.2" />;
    case "sad":
    case "frown":
      return <path d="M28 36 Q32 33 36 36" fill="none" stroke={outline} strokeWidth="1.4" strokeLinecap="round" />;
    case "neutral":
      return <path d="M28 34.5 H36" fill="none" stroke={outline} strokeWidth="1.4" strokeLinecap="round" />;
    case "playful":
      return (
        <g>
          <path d="M27 34 Q32 37 37 33.5" fill="none" stroke={outline} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M33 35.5 C33 38 36 38 36 35" fill="#F48EC4" stroke={outline} strokeWidth="1" />
        </g>
      );
    case "smile":
    default:
      return <path d="M27.5 33.5 Q32 37.5 36.5 33.5" fill="none" stroke={outline} strokeWidth="1.4" strokeLinecap="round" />;
  }
};

const renderFrontHair = (style, color, outline) => {
  const light = shadeHex(color, 18);
  switch (style) {
    case "buzz":
      return (
        <path d="M19 19 C19 13 25 11 32 11 C39 11 45 13 45 19 C40 16 24 16 19 19 Z" fill={color} stroke={outline} strokeWidth="1.2" />
      );
    case "spiky":
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2" strokeLinejoin="round">
          <path d="M17 21 L19 10 L25 14 L29 7 L34 13 L40 7 L43 14 L48 11 L47 21 C41 17 23 17 17 21 Z" />
        </g>
      );
    case "messy":
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2" strokeLinejoin="round">
          <path d="M17 22 C17 12 24 9 32 9 C40 9 47 12 47 22 L43 18 L40 22 L35 17 L30 22 L25 17 L20 21 Z" />
          <rect x="25" y="12" width="12" height="2" fill={light} stroke="none" />
        </g>
      );
    case "curly":
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2">
          <circle cx="21" cy="16" r="5" />
          <circle cx="28" cy="13" r="5.5" />
          <circle cx="36" cy="13" r="5.5" />
          <circle cx="43" cy="16" r="5" />
        </g>
      );
    case "undercut":
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2">
          <path d="M20 19 C20 10 30 8 43 11 C46 12 47 16 45 19 C38 15 27 16 20 19 Z" />
        </g>
      );
    case "short":
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2">
          <path d="M18 22 C18 12 24 10 32 10 C40 10 46 12 46 22 C42 17 22 17 18 22 Z" />
          <rect x="26" y="12" width="12" height="2" fill={light} stroke="none" />
        </g>
      );
    default:
      // Smooth parted bangs for long/wavy/straight/bob/ponytail/bun/braids/dreadlocks
      return (
        <g fill={color} stroke={outline} strokeWidth="1.2">
          <path d="M17 23 C17 12 24 10 32 10 C40 10 47 12 47 23 C43 19 36 16 32 19 C28 16 21 19 17 23 Z" />
          <rect x="25" y="12" width="10" height="2" fill={light} stroke="none" />
        </g>
      );
  }
};

const renderAccessories = (accessories, outline) => {
  if (!Array.isArray(accessories) || accessories.length === 0) return null;

  return (
    <g>
      {accessories.includes("earrings") && (
        <g fill="#F9D58C" stroke={outline} strokeWidth="0.9">
          <circle cx="16.5" cy="31" r="1.7" />
          <circle cx="47.5" cy="31" r="1.7" />
        </g>
      )}

      {accessories.includes("necklace") && (
        <g>
          <path d="M25 43 Q32 48 39 43" fill="none" stroke="#F9D58C" strokeWidth="1.5" />
          <circle cx="32" cy="46.5" r="1.8" fill="#F48EC4" stroke={outline} strokeWidth="0.8" />
        </g>
      )}

      {accessories.includes("glasses") && (
        <g stroke={outline} strokeWidth="1.3" fill="#FFFFFF" fillOpacity="0.25">
          <rect x="20" y="22.5" width="10" height="7" rx="2" />
          <rect x="34" y="22.5" width="10" height="7" rx="2" />
          <path d="M30 25.5 H34" fill="none" />
        </g>
      )}

      {accessories.includes("sunglasses") && (
        <g stroke={outline} strokeWidth="1.3">
          <rect x="20" y="22.5" width="10" height="6.5" rx="2" fill="#231B2E" />
          <rect x="34" y="22.5" width="10" height="6.5" rx="2" fill="#231B2E" />
          <path d="M30 25 H34" />
          <path d="M22 24 L25 27" stroke="#EC91D2" strokeWidth="1" />
          <path d="M36 24 L39 27" stroke="#85ADFF" strokeWidth="1" />
        </g>
      )}

      {accessories.includes("hair-clips") && (
        <g stroke={outline} strokeWidth="0.8">
          <rect x="19" y="16" width="5" height="2.2" rx="1" fill="#F48EC4" />
          <rect x="40" y="16" width="5" height="2.2" rx="1" fill="#F9D58C" />
        </g>
      )}

      {accessories.includes("headphones") && (
        <g>
          <path d="M15 26 C15 9 49 9 49 26" fill="none" stroke="#F48EC4" strokeWidth="3.2" />
          <path d="M15 26 C15 9 49 9 49 26" fill="none" stroke={outline} strokeWidth="1" />
          <rect x="12" y="21" width="6" height="11" rx="3" fill="#EC91D2" stroke={outline} strokeWidth="1.2" />
          <rect x="46" y="21" width="6" height="11" rx="3" fill="#EC91D2" stroke={outline} strokeWidth="1.2" />
        </g>
      )}

      {accessories.includes("beanie") && (
        <g stroke={outline} strokeWidth="1.2">
          <path d="M17 18 C17 7 47 7 47 18 Z" fill="#A882F5" />
          <rect x="16" y="15" width="32" height="5" rx="2" fill="#C99BEF" />
        </g>
      )}

      {accessories.includes("cap") && (
        <g stroke={outline} strokeWidth="1.2">
          <path d="M17 17 C17 8 47 8 47 17 Z" fill="#8BB5F8" />
          <path d="M16 16 H52 C53 18 50 19 45 19 H16 Z" fill="#5D8CE6" />
        </g>
      )}

      {accessories.includes("pixel-hat") && (
        <g shapeRendering="crispEdges" stroke={outline} strokeWidth="1">
          <rect x="22" y="7" width="20" height="7" fill="#F48EC4" />
          <rect x="16" y="13" width="32" height="3" fill="#FFF0D6" />
        </g>
      )}

      {accessories.includes("crown") && (
        <path
          d="M21 13 L23 5 L28 9 L32 4 L36 9 L41 5 L43 13 Z"
          fill="#F9D58C"
          stroke={outline}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
};

const PixelAvatar = ({
  config,
  seed,
  size = 44,
  borderStyle = "classic",
  className = "",
}) => {
  const resolved =
    config && typeof config === "object"
      ? { ...DEFAULT_AVATAR_CONFIG, ...config }
      : getDeterministicAvatarConfig(seed);

  const outline = "#30243D";
  const skin = resolved.skinTone || DEFAULT_AVATAR_CONFIG.skinTone;
  const skinShadow = shadeHex(skin, -14);
  const hairColor = resolved.hairColor || DEFAULT_AVATAR_CONFIG.hairColor;
  const hairDark = shadeHex(hairColor, -20);
  const eyeColor = resolved.eyeColor || DEFAULT_AVATAR_CONFIG.eyeColor;
  const outfitColor = resolved.outfitColor || DEFAULT_AVATAR_CONFIG.outfitColor;
  const expression = resolved.expression || "happy";

  const activeAccessories =
    expression === "cool" && !(resolved.accessories || []).includes("sunglasses")
      ? [...(resolved.accessories || []), "sunglasses"]
      : resolved.accessories || [];

  const borderClass = borderStyle && borderStyle !== "classic" ? `ym-avatar-border-${borderStyle}` : "";

  return (
    <div
      className={`ym-pixel-avatar-frame ${borderClass} ${className}`}
      style={{
        width: size,
        height: size,
      }}
    >
      <svg
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "100%", display: "block" }}
        role="img"
        aria-label="Pixel-art character avatar"
      >
        {renderBackground(resolved.background, resolved.backgroundColor)}
        {renderBackHair(resolved.hairstyle, hairColor, hairDark, outline)}

        {/* Neck */}
        <rect x="27" y="38" width="10" height="8" fill={skinShadow} stroke={outline} strokeWidth="1.2" />

        {/* Outfit / Clothing */}
        {renderOutfit(resolved.outfit, outfitColor, outline)}

        {/* Ears */}
        <circle cx="17.5" cy="27" r="3" fill={skin} stroke={outline} strokeWidth="1.2" />
        <circle cx="46.5" cy="27" r="3" fill={skin} stroke={outline} strokeWidth="1.2" />

        {/* Head / Face Shape */}
        {renderFaceShape(resolved.faceShape, skin, skinShadow, outline)}

        {/* Blush */}
        {(resolved.blush !== "none" || expression === "blushing") && (
          <g fill={resolved.blush === "peach" ? "#F7A683" : "#F48EC4"} fillOpacity={expression === "blushing" ? 0.65 : 0.45}>
            <ellipse cx="22.5" cy="30" rx="3.2" ry="1.8" />
            <ellipse cx="41.5" cy="30" rx="3.2" ry="1.8" />
          </g>
        )}

        {/* Freckles */}
        {resolved.freckles !== "none" && (
          <g fill={shadeHex(skin, -28)}>
            <circle cx="22" cy="29.5" r="0.6" />
            <circle cx="24" cy="30.5" r="0.6" />
            <circle cx="40" cy="30.5" r="0.6" />
            <circle cx="42" cy="29.5" r="0.6" />
            {(resolved.freckles === "medium" || resolved.freckles === "heavy") && (
              <>
                <circle cx="21" cy="31" r="0.6" />
                <circle cx="43" cy="31" r="0.6" />
                <circle cx="31" cy="29" r="0.5" />
                <circle cx="33" cy="29" r="0.5" />
              </>
            )}
            {resolved.freckles === "heavy" && (
              <>
                <circle cx="23" cy="28.5" r="0.6" />
                <circle cx="41" cy="28.5" r="0.6" />
                <circle cx="29.5" cy="30" r="0.5" />
                <circle cx="34.5" cy="30" r="0.5" />
              </>
            )}
          </g>
        )}

        {/* Eyes & Brows */}
        {renderEyes(resolved.eyes, eyeColor, expression, outline)}
        {renderEyebrows(resolved.eyebrows, hairColor, expression, outline)}

        {/* Nose */}
        {resolved.nose === "round" ? (
          <circle cx="32" cy="30" r="1.4" fill={skinShadow} stroke={outline} strokeWidth="0.8" />
        ) : resolved.nose === "pixel" ? (
          <rect x="31" y="28.5" width="2" height="2.5" fill={skinShadow} />
        ) : resolved.nose === "button" ? (
          <path d="M31 30 Q32 31.2 33 30" fill="none" stroke={outline} strokeWidth="1.2" strokeLinecap="round" />
        ) : (
          <path d="M31.5 28.5 V30.5 H33" fill="none" stroke={outline} strokeWidth="1.1" strokeLinecap="round" />
        )}

        {/* Facial Hair */}
        {resolved.facialHair === "stubble" && (
          <g fill={hairDark} fillOpacity="0.35">
            {[24, 27, 30, 34, 37, 40].map((fx) => (
              <circle key={fx} cx={fx} cy="37.5" r="0.7" />
            ))}
          </g>
        )}
        {resolved.facialHair === "moustache" && (
          <path d="M27 32.5 Q32 30.5 37 32.5 Q34 33.8 32 32.8 Q30 33.8 27 32.5 Z" fill={hairColor} stroke={outline} strokeWidth="0.8" />
        )}
        {resolved.facialHair === "beard" && (
          <path d="M21 31 C21 39 26 42 32 42 C38 42 43 39 43 31 L40 33 C38 37 26 37 24 33 Z" fill={hairColor} stroke={outline} strokeWidth="1" />
        )}

        {/* Mouth */}
        {renderMouth(resolved.mouth, expression, outline)}

        {/* Front Hair */}
        {renderFrontHair(resolved.hairstyle, hairColor, outline)}

        {/* Accessories */}
        {renderAccessories(activeAccessories, outline)}
      </svg>
    </div>
  );
};

export default PixelAvatar;
