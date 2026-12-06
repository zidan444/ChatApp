import React from "react";

/* Crisp 20x20 Y2K Pixel-Art Sun */
const PixelSun = () => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 20 20"
    fill="none"
    shapeRendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Rays */}
    <rect x="9" y="1" width="2" height="2" fill="#F9D58C" />
    <rect x="9" y="17" width="2" height="2" fill="#F9D58C" />
    <rect x="1" y="9" width="2" height="2" fill="#F9D58C" />
    <rect x="17" y="9" width="2" height="2" fill="#F9D58C" />
    <rect x="3" y="3" width="2" height="2" fill="#F9D58C" />
    <rect x="15" y="3" width="2" height="2" fill="#F9D58C" />
    <rect x="3" y="15" width="2" height="2" fill="#F9D58C" />
    <rect x="15" y="15" width="2" height="2" fill="#F9D58C" />

    {/* Dark pixel outline */}
    <rect x="7" y="4" width="6" height="1" fill="#30243D" />
    <rect x="5" y="5" width="2" height="1" fill="#30243D" />
    <rect x="13" y="5" width="2" height="1" fill="#30243D" />
    <rect x="4" y="6" width="1" height="8" fill="#30243D" />
    <rect x="15" y="6" width="1" height="8" fill="#30243D" />
    <rect x="5" y="14" width="2" height="1" fill="#30243D" />
    <rect x="13" y="14" width="2" height="1" fill="#30243D" />
    <rect x="7" y="15" width="6" height="1" fill="#30243D" />

    {/* Warm golden sun fill & highlight */}
    <rect x="7" y="5" width="6" height="10" fill="#F9D58C" />
    <rect x="5" y="6" width="10" height="8" fill="#F9D58C" />
    <rect x="7" y="6" width="4" height="3" fill="#FFF2CC" />
    <rect x="6" y="7" width="2" height="3" fill="#FFF2CC" />
    <rect x="11" y="12" width="3" height="2" fill="#F5BE9B" />
  </svg>
);

/* Crisp 24x14 Y2K Pixel-Art Cloud */
const PixelCloud = ({ width = 56 }) => (
  <svg
    width={width}
    height={Math.round((width * 14) / 24)}
    viewBox="0 0 24 14"
    fill="none"
    shapeRendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Outline */}
    <rect x="8" y="1" width="6" height="1" fill="#30243D" />
    <rect x="6" y="2" width="2" height="1" fill="#30243D" />
    <rect x="14" y="2" width="2" height="1" fill="#30243D" />
    <rect x="4" y="3" width="2" height="2" fill="#30243D" />
    <rect x="16" y="3" width="3" height="1" fill="#30243D" />
    <rect x="19" y="4" width="2" height="2" fill="#30243D" />
    <rect x="2" y="5" width="2" height="1" fill="#30243D" />
    <rect x="1" y="6" width="1" height="4" fill="#30243D" />
    <rect x="21" y="6" width="1" height="4" fill="#30243D" />
    <rect x="2" y="10" width="2" height="1" fill="#30243D" />
    <rect x="20" y="10" width="2" height="1" fill="#30243D" />
    <rect x="4" y="11" width="16" height="1" fill="#30243D" />

    {/* Cloud body & lavender underside */}
    <rect x="8" y="2" width="6" height="9" fill="#FFF9FD" />
    <rect x="6" y="3" width="10" height="8" fill="#FFF9FD" />
    <rect x="4" y="5" width="15" height="6" fill="#FFF9FD" />
    <rect x="2" y="6" width="19" height="4" fill="#FFF9FD" />
    <rect x="4" y="9" width="16" height="2" fill="#E6D5FF" />
  </svg>
);

/* Tiny 12x8 Pixel-Art Bird */
const PixelBird = ({ width = 22 }) => (
  <svg
    width={width}
    height={Math.round((width * 8) / 12)}
    viewBox="0 0 12 8"
    fill="none"
    shapeRendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="1" y="2" width="2" height="1" fill="#30243D" />
    <rect x="3" y="3" width="2" height="1" fill="#30243D" />
    <rect x="5" y="4" width="2" height="2" fill="#30243D" />
    <rect x="7" y="3" width="2" height="1" fill="#30243D" />
    <rect x="9" y="2" width="2" height="1" fill="#30243D" />
    <rect x="5" y="3" width="2" height="1" fill="#FFF9FD" />
  </svg>
);

/* Crisp 11x11 Pixel-Art Sparkle */
const PixelSparkle = ({ color = "#FFF9FD", size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 11 11"
    fill="none"
    shapeRendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="5" y="0" width="1" height="11" fill={color} />
    <rect x="0" y="5" width="11" height="1" fill={color} />
    <rect x="4" y="3" width="3" height="5" fill={color} />
    <rect x="3" y="4" width="5" height="3" fill={color} />
  </svg>
);

/* Crisp 20x20 Pixel-Art Crescent Moon (Nighttime) */
const PixelCrescentMoon = () => (
  <svg
    width="38"
    height="38"
    viewBox="0 0 20 20"
    fill="none"
    shapeRendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Outline */}
    <rect x="7" y="2" width="6" height="1" fill="#78609A" />
    <rect x="5" y="3" width="2" height="1" fill="#78609A" />
    <rect x="13" y="3" width="1" height="2" fill="#78609A" />
    <rect x="4" y="4" width="1" height="2" fill="#78609A" />
    <rect x="3" y="6" width="1" height="8" fill="#78609A" />
    <rect x="4" y="14" width="1" height="2" fill="#78609A" />
    <rect x="5" y="16" width="2" height="1" fill="#78609A" />
    <rect x="7" y="17" width="6" height="1" fill="#78609A" />
    <rect x="13" y="16" width="2" height="1" fill="#78609A" />
    <rect x="15" y="14" width="1" height="2" fill="#78609A" />

    {/* Inner cutout outline */}
    <rect x="11" y="4" width="2" height="1" fill="#78609A" />
    <rect x="10" y="5" width="1" height="2" fill="#78609A" />
    <rect x="9" y="7" width="1" height="5" fill="#78609A" />
    <rect x="10" y="12" width="1" height="2" fill="#78609A" />
    <rect x="11" y="14" width="3" height="1" fill="#78609A" />

    {/* Moonlit lavender-silver fill */}
    <rect x="7" y="3" width="6" height="1" fill="#F5ECFF" />
    <rect x="5" y="4" width="6" height="1" fill="#F5ECFF" />
    <rect x="4" y="6" width="5" height="8" fill="#B9A0FF" />
    <rect x="5" y="5" width="5" height="2" fill="#F5ECFF" />
    <rect x="5" y="14" width="6" height="2" fill="#B9A0FF" />
    <rect x="7" y="16" width="6" height="1" fill="#B9A0FF" />
    <rect x="11" y="15" width="4" height="1" fill="#819FEF" />
  </svg>
);

/* Tiny Pixel-Art Shooting Star (Nighttime) */
const PixelShootingStar = () => (
  <svg
    width="52"
    height="18"
    viewBox="0 0 26 9"
    fill="none"
    shapeRendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Soft fading pixel tail */}
    <rect x="0" y="4" width="4" height="1" fill="#B9A0FF" fillOpacity="0.25" />
    <rect x="4" y="4" width="5" height="1" fill="#B9A0FF" fillOpacity="0.45" />
    <rect x="9" y="4" width="6" height="1" fill="#B9A0FF" fillOpacity="0.7" />
    <rect x="15" y="4" width="5" height="1" fill="#F5ECFF" />
    {/* Star head */}
    <rect x="21" y="1" width="1" height="7" fill="#F5ECFF" />
    <rect x="18" y="4" width="7" height="1" fill="#F5ECFF" />
    <rect x="20" y="3" width="3" height="3" fill="#FCEBFF" />
  </svg>
);

/* Tiny 4x4 Glowing Pixel Particle */
const PixelParticle = ({ color = "#B9A0FF", size = 5 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 4 4"
    fill="none"
    shapeRendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="1" y="0" width="2" height="4" fill={color} />
    <rect x="0" y="1" width="4" height="2" fill={color} />
  </svg>
);

const ChatSkyDecorations = ({ isDark }) => {
  return (
    <div className="ym-sky-layer" aria-hidden="true">
      {/* DAYTIME ELEMENTS (Light Mode) */}
      <div className={`ym-sky-group ${isDark ? "is-hidden" : "is-visible"}`}>
        {/* Small Pulsing Sun (Top-Right Corner) */}
        <div className="ym-sky-item ym-day-sun">
          <PixelSun />
        </div>

        {/* Two Slow Drifting Clouds (Edges) */}
        <div className="ym-sky-item ym-day-cloud-1">
          <PixelCloud width={60} />
        </div>
        <div className="ym-sky-item ym-day-cloud-2">
          <PixelCloud width={48} />
        </div>

        {/* Tiny Seamless Looping Birds (Upper Sky Edge) */}
        <div className="ym-sky-item ym-day-bird ym-day-bird-1">
          <PixelBird width={20} />
        </div>
        <div className="ym-sky-item ym-day-bird ym-day-bird-2">
          <PixelBird width={16} />
        </div>
        <div className="ym-sky-item ym-day-bird ym-day-bird-3">
          <PixelBird width={14} />
        </div>

        {/* Subtle Sparkles (Corners/Edges) */}
        <div className="ym-sky-item ym-sparkle-a">
          <PixelSparkle color="#FFF9FD" size={12} />
        </div>
        <div className="ym-sky-item ym-sparkle-b">
          <PixelSparkle color="#F9D58C" size={10} />
        </div>
        <div className="ym-sky-item ym-sparkle-c">
          <PixelSparkle color="#FFE2F3" size={11} />
        </div>
      </div>

      {/* NIGHTTIME ELEMENTS (Dark Mode) */}
      <div className={`ym-sky-group ${isDark ? "is-visible" : "is-hidden"}`}>
        {/* Stationary Crescent Moon (Top-Right Corner) */}
        <div className="ym-sky-item ym-night-moon">
          <PixelCrescentMoon />
        </div>

        {/* Handful of Gently Twinkling Stars (Edges & Corners) */}
        <div className="ym-sky-item ym-night-star ym-night-star-1">
          <PixelSparkle color="#F5ECFF" size={12} />
        </div>
        <div className="ym-sky-item ym-night-star ym-night-star-2">
          <PixelSparkle color="#B9A0FF" size={10} />
        </div>
        <div className="ym-sky-item ym-night-star ym-night-star-3">
          <PixelSparkle color="#F08BCB" size={9} />
        </div>
        <div className="ym-sky-item ym-night-star ym-night-star-4">
          <PixelSparkle color="#819FEF" size={11} />
        </div>
        <div className="ym-sky-item ym-night-star ym-night-star-5">
          <PixelSparkle color="#F5ECFF" size={8} />
        </div>

        {/* Occasional Shooting Star */}
        <div className="ym-sky-item ym-shooting-star">
          <PixelShootingStar />
        </div>

        {/* Slow Glowing Particles (Corners/Edges) */}
        <div className="ym-sky-item ym-particle ym-particle-1">
          <PixelParticle color="#B9A0FF" size={5} />
        </div>
        <div className="ym-sky-item ym-particle ym-particle-2">
          <PixelParticle color="#F08BCB" size={4} />
        </div>
        <div className="ym-sky-item ym-particle ym-particle-3">
          <PixelParticle color="#819FEF" size={5} />
        </div>
      </div>
    </div>
  );
};

export default ChatSkyDecorations;
