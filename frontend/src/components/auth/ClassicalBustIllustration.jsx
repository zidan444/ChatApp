import React from "react";

/**
 * Custom cel-shaded classical Greek marble bust wearing oversized 8-bit pixel-art headphones.
 * Matches the Y2K vaporwave pastel palette (#9FC5F9, #C8A0E8, #EBA5D5, #F8C18D, #F9D58C, #29233A).
 */
const ClassicalBustIllustration = ({ className = "" }) => {
  return (
    <svg
      viewBox="0 0 360 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Classical Greek bust wearing retro pixel-art headphones"
    >
      <defs>
        <linearGradient id="bustWarmLight" x1="170" y1="70" x2="290" y2="390" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0D6" />
          <stop offset="45%" stopColor="#F9D58C" />
          <stop offset="100%" stopColor="#F8C18D" />
        </linearGradient>
        <linearGradient id="bustCoolShadow" x1="90" y1="80" x2="195" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8E7AD6" />
          <stop offset="55%" stopColor="#725DB8" />
          <stop offset="100%" stopColor="#5B499C" />
        </linearGradient>
        <linearGradient id="bustMidLavender" x1="120" y1="90" x2="240" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D9C5FA" />
          <stop offset="55%" stopColor="#EBA5D5" />
          <stop offset="100%" stopColor="#C99BEF" />
        </linearGradient>
        <linearGradient id="pedestalGrad" x1="100" y1="360" x2="260" y2="430" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A9B8F5" />
          <stop offset="50%" stopColor="#C8A0E8" />
          <stop offset="100%" stopColor="#F8C18D" />
        </linearGradient>
      </defs>

      {/* SOFT GROUND SHADOW */}
      <ellipse cx="184" cy="422" rx="92" ry="12" fill="#29233A" fillOpacity="0.18" />

      {/* PEDESTAL BASE */}
      <g stroke="#29233A" strokeWidth="2.5" strokeLinejoin="round">
        {/* Bottom plinth */}
        <path d="M102 406 L180 422 L258 406 L252 392 L180 404 L108 392 Z" fill="url(#pedestalGrad)" />
        <path d="M102 406 L180 422 L180 404 L108 392 Z" fill="#7C6AC4" />
        {/* Upper pedestal ring */}
        <path d="M122 384 C140 396 220 396 238 384 L232 368 C210 378 150 378 128 368 Z" fill="#D9C5FA" />
        <path d="M122 384 C140 396 178 396 182 393 L182 375 C160 376 138 372 128 368 Z" fill="#8B78CE" />
        <path d="M182 393 C206 394 226 390 238 384 L232 368 C216 375 198 376 182 375 Z" fill="#F9D58C" />
      </g>

      {/* SHOULDERS & CHEST */}
      <g stroke="#29233A" strokeWidth="2.5" strokeLinejoin="round">
        {/* Main torso silhouette */}
        <path
          d="M118 368 C108 340 100 318 106 294 C112 274 134 264 152 256 L216 256 C236 264 256 276 260 298 C264 322 250 348 236 370 C206 382 152 382 118 368 Z"
          fill="url(#bustWarmLight)"
        />
        {/* Cool purple left-side cel shadow on chest */}
        <path
          d="M118 368 C108 340 100 318 106 294 C112 274 134 264 152 256 L176 256 C172 288 184 322 192 377 C164 380 136 376 118 368 Z"
          fill="url(#bustCoolShadow)"
        />
        {/* Lavender midtone chest plane */}
        <path
          d="M150 282 C164 294 196 296 218 282 C210 308 198 338 192 376 C176 352 162 320 150 282 Z"
          fill="url(#bustMidLavender)"
          stroke="none"
        />
        {/* Sculpted collarbone & chest crease */}
        <path d="M126 286 C146 296 168 296 182 288" fill="none" stroke="#29233A" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M186 288 C202 296 226 294 242 284" fill="none" stroke="#29233A" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M152 316 C168 332 196 334 218 318" fill="none" stroke="#29233A" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* NECK */}
      <g stroke="#29233A" strokeWidth="2.5" strokeLinejoin="round">
        <path
          d="M152 260 C154 240 154 222 150 206 L212 206 C208 228 210 246 216 262 C196 274 168 274 152 260 Z"
          fill="url(#bustWarmLight)"
        />
        {/* Neck shadow */}
        <path
          d="M152 260 C154 240 154 222 150 206 L182 206 C178 228 178 248 184 268 C170 269 158 265 152 260 Z"
          fill="url(#bustCoolShadow)"
        />
        {/* Under-chin cast shadow */}
        <path
          d="M152 214 C166 228 194 228 208 214 L208 206 L150 206 Z"
          fill="#5B499C"
          stroke="none"
        />
        {/* Sternocleidomastoid line */}
        <path d="M158 222 C164 240 172 254 180 264" fill="none" stroke="#29233A" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* HEAD & FACE */}
      <g stroke="#29233A" strokeWidth="2.5" strokeLinejoin="round">
        {/* Base head contour */}
        <path
          d="M138 134 C136 168 140 194 154 210 C166 224 196 226 210 210 C224 194 228 166 226 132 C224 104 204 86 182 86 C158 86 140 104 138 134 Z"
          fill="url(#bustWarmLight)"
        />
        {/* Cool purple left-half face shadow */}
        <path
          d="M138 134 C136 168 140 194 154 210 C163 220 175 224 186 223 L184 188 L176 172 L183 142 L175 118 L184 86 C158 86 140 104 138 134 Z"
          fill="url(#bustCoolShadow)"
          stroke="none"
        />
        {/* Soft pink/lavender cheek & temple midtone */}
        <path
          d="M184 136 C198 140 208 156 202 178 C198 192 188 202 182 214 L176 190 L183 160 Z"
          fill="#EBA5D5"
          fillOpacity="0.65"
          stroke="none"
        />
        {/* Re-stroke head outline cleanly */}
        <path
          d="M138 134 C136 168 140 194 154 210 C166 224 196 226 210 210 C224 194 228 166 226 132"
          fill="none"
          stroke="#29233A"
          strokeWidth="2.5"
        />

        {/* FACIAL FEATURES */}
        {/* Brow ridge */}
        <path d="M148 138 C158 133 170 135 178 140" fill="none" stroke="#29233A" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M186 140 C196 135 208 133 216 138" fill="none" stroke="#29233A" strokeWidth="2.6" strokeLinecap="round" />

        {/* Eye sockets & classical marble eyes */}
        <path d="M153 148 C159 144 169 144 174 148 C169 152 159 152 153 148 Z" fill="#D9C5FA" stroke="#29233A" strokeWidth="2" />
        <circle cx="164" cy="148" r="2.2" fill="#29233A" stroke="none" />

        <path d="M190 148 C196 144 206 144 212 148 C206 152 196 152 190 148 Z" fill="#FFF0D6" stroke="#29233A" strokeWidth="2" />
        <circle cx="201" cy="148" r="2.2" fill="#29233A" stroke="none" />

        {/* Nose bridge & tip */}
        <path
          d="M182 140 L186 168 L179 174 L173 171"
          fill="none"
          stroke="#29233A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Nose shadow */}
        <path d="M181 142 L175 171 L183 172 Z" fill="#5B499C" fillOpacity="0.65" stroke="none" />

        {/* Classical sculpted lips */}
        <path d="M168 188 C175 184 180 186 183 187 C186 186 191 184 198 188" fill="none" stroke="#29233A" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M170 189 C178 194 188 194 196 189" fill="#EBA5D5" stroke="#29233A" strokeWidth="2" strokeLinecap="round" />
        {/* Chin cleft / shadow */}
        <path d="M176 204 C181 206 186 206 191 204" fill="none" stroke="#29233A" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* CLASSICAL CURLY MARBLE HAIR */}
      <g stroke="#29233A" strokeWidth="2.4" strokeLinejoin="round">
        {/* Back/left curls */}
        <path
          d="M138 144 C126 138 122 122 130 110 C122 98 130 82 146 80 C152 66 172 60 186 68 C202 62 220 70 222 86 C236 90 242 106 234 120 C242 130 236 144 226 148 C224 130 218 118 206 112 C194 106 174 106 160 114 C148 120 140 130 138 144 Z"
          fill="#C8A0E8"
        />
        {/* Warm golden-yellow right hair highlights */}
        <path
          d="M184 68 C202 62 220 70 222 86 C236 90 242 106 234 120 C242 130 236 144 226 148 C224 130 218 118 206 112 C196 106 186 104 180 96 C178 84 180 74 184 68 Z"
          fill="#F9D58C"
        />
        {/* Cool purple left hair curls */}
        <path
          d="M138 144 C126 138 122 122 130 110 C122 98 130 82 146 80 C150 72 158 67 166 66 C164 82 162 98 158 114 C148 120 140 130 138 144 Z"
          fill="#7C6AC4"
        />
        {/* Curl line details */}
        <path d="M144 92 C152 86 164 88 168 96" fill="none" stroke="#29233A" strokeWidth="2" strokeLinecap="round" />
        <path d="M170 78 C180 74 192 78 194 88" fill="none" stroke="#29233A" strokeWidth="2" strokeLinecap="round" />
        <path d="M198 84 C208 82 218 90 216 100" fill="none" stroke="#29233A" strokeWidth="2" strokeLinecap="round" />
        <path d="M134 114 C142 108 152 110 154 118" fill="none" stroke="#29233A" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* OVERSIZED 8-BIT PIXEL-ART HEADPHONES */}
      <g shapeRendering="crispEdges">
        {/* Pixel Headband Arch - Dark Outline */}
        <rect x="148" y="42" width="68" height="8" fill="#29233A" />
        <rect x="132" y="50" width="24" height="8" fill="#29233A" />
        <rect x="208" y="50" width="24" height="8" fill="#29233A" />
        <rect x="120" y="58" width="20" height="8" fill="#29233A" />
        <rect x="224" y="58" width="20" height="8" fill="#29233A" />
        <rect x="112" y="66" width="16" height="16" fill="#29233A" />
        <rect x="236" y="66" width="16" height="16" fill="#29233A" />
        <rect x="104" y="82" width="16" height="44" fill="#29233A" />
        <rect x="244" y="82" width="16" height="44" fill="#29233A" />

        {/* Pixel Headband Inner Fill (Pink / White / Lavender) */}
        <rect x="152" y="48" width="60" height="10" fill="#F7C4DE" />
        <rect x="160" y="48" width="44" height="5" fill="#FFFFFF" />
        <rect x="136" y="56" width="22" height="10" fill="#EBA5D5" />
        <rect x="206" y="56" width="22" height="10" fill="#EBA5D5" />
        <rect x="124" y="64" width="16" height="12" fill="#F7C4DE" />
        <rect x="224" y="64" width="16" height="12" fill="#F7C4DE" />
        <rect x="116" y="74" width="12" height="14" fill="#C99BEF" />
        <rect x="236" y="74" width="12" height="14" fill="#C99BEF" />
        <rect x="108" y="86" width="10" height="36" fill="#EBA5D5" />
        <rect x="246" y="86" width="10" height="36" fill="#EBA5D5" />

        {/* LEFT PIXEL EARCUP */}
        {/* Outer dark border */}
        <rect x="86" y="122" width="44" height="68" fill="#29233A" />
        <rect x="78" y="130" width="60" height="52" fill="#29233A" />
        {/* Pink/coral shell */}
        <rect x="90" y="128" width="36" height="56" fill="#F7C4DE" />
        <rect x="84" y="134" width="48" height="44" fill="#EBA5D5" />
        {/* White pixel highlight */}
        <rect x="92" y="134" width="12" height="6" fill="#FFFFFF" />
        <rect x="88" y="140" width="6" height="14" fill="#FFFFFF" />
        {/* Inner cushion / dark purple grille */}
        <rect x="114" y="134" width="16" height="44" fill="#5B499C" />
        <rect x="122" y="138" width="8" height="36" fill="#29233A" />
        {/* Pixel emblem on earcup */}
        <rect x="96" y="150" width="12" height="12" fill="#C99BEF" />
        <rect x="98" y="152" width="8" height="8" fill="#FFF0D6" />

        {/* RIGHT PIXEL EARCUP */}
        {/* Outer dark border */}
        <rect x="234" y="122" width="44" height="68" fill="#29233A" />
        <rect x="226" y="130" width="60" height="52" fill="#29233A" />
        {/* Pink/coral shell */}
        <rect x="238" y="128" width="36" height="56" fill="#F7C4DE" />
        <rect x="232" y="134" width="48" height="44" fill="#EBA5D5" />
        {/* White pixel highlight */}
        <rect x="256" y="134" width="12" height="6" fill="#FFFFFF" />
        <rect x="266" y="140" width="6" height="14" fill="#FFFFFF" />
        {/* Inner cushion / dark purple grille */}
        <rect x="234" y="134" width="16" height="44" fill="#5B499C" />
        <rect x="234" y="138" width="8" height="36" fill="#29233A" />
        {/* Pixel emblem on earcup */}
        <rect x="256" y="150" width="12" height="12" fill="#C99BEF" />
        <rect x="258" y="152" width="8" height="8" fill="#FFF0D6" />
      </g>
    </svg>
  );
};

export default ClassicalBustIllustration;
