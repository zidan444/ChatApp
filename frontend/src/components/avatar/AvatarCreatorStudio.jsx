import React, { useState } from "react";
import PixelAvatar from "./PixelAvatar";
import {
  SKIN_TONES,
  FACE_SHAPES,
  EYE_STYLES,
  EYE_COLORS,
  EYEBROW_STYLES,
  NOSE_STYLES,
  MOUTH_STYLES,
  FACIAL_HAIR_STYLES,
  FRECKLE_STYLES,
  BLUSH_STYLES,
  HAIRSTYLES,
  HAIR_COLORS,
  OUTFITS,
  OUTFIT_COLORS,
  ACCESSORIES,
  AVATAR_BACKGROUNDS,
  EXPRESSIONS,
  AVATAR_BORDERS,
  NAMEPLATES,
  PROFILE_BADGES,
  DEFAULT_AVATAR_CONFIG,
  randomizeAvatarConfig,
} from "../../utils/avatarConfig";
import { playBeepSound } from "../../utils/retroAudio";
import "../../styles/avatarStudio.css";

const TABS = [
  { id: "face", label: "Skin & Face" },
  { id: "eyes", label: "Eyes & Mood" },
  { id: "hair", label: "Hair" },
  { id: "outfit", label: "Clothing" },
  { id: "accessories", label: "Accessories" },
  { id: "backdrop", label: "Backdrop & Flair" },
];

const AvatarCreatorStudio = ({
  initialConfig,
  initialBorder = "classic",
  initialNameplate = "classic",
  initialBadges = ["early-user", "convo-starter"],
  onSave,
  onClose,
  saving = false,
}) => {
  const [config, setConfig] = useState(() => ({
    ...DEFAULT_AVATAR_CONFIG,
    ...(initialConfig || {}),
  }));
  const [border, setBorder] = useState(initialBorder || "classic");
  const [nameplate, setNameplate] = useState(initialNameplate || "classic");
  const [badges, setBadges] = useState(
    Array.isArray(initialBadges) && initialBadges.length > 0
      ? initialBadges
      : ["early-user", "convo-starter"]
  );
  const [activeTab, setActiveTab] = useState("face");

  const updateField = (key, value) => {
    playBeepSound(980);
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const toggleAccessory = (accId) => {
    playBeepSound(1050);
    setConfig((prev) => {
      const current = prev.accessories || [];
      const exists = current.includes(accId);
      return {
        ...prev,
        accessories: exists
          ? current.filter((x) => x !== accId)
          : [...current, accId],
      };
    });
  };

  const toggleBadge = (badgeId) => {
    playBeepSound(1050);
    setBadges((prev) => {
      const exists = prev.includes(badgeId);
      if (exists) return prev.filter((b) => b !== badgeId);
      if (prev.length >= 3) return [...prev.slice(1), badgeId];
      return [...prev, badgeId];
    });
  };

  return (
    <div className="studio-backdrop" onClick={onClose}>
      <div className="studio-window" onClick={(e) => e.stopPropagation()}>
        <div className="studio-titlebar">
          <span className="studio-title">DreamChat // Avatar_Creator.exe</span>
          <button
            type="button"
            className="ym-icon-btn"
            onClick={onClose}
            aria-label="Close Avatar Creator"
          >
            ×
          </button>
        </div>

        <div className="studio-grid">
          {/* LEFT: Live Character Preview Stage */}
          <div className="studio-preview-col">
            <div className="studio-stage-box">
              <PixelAvatar
                config={config}
                borderStyle={border}
                size={172}
              />
            </div>

            <div className="studio-preview-actions">
              <button
                type="button"
                className="studio-mini-btn"
                onClick={() => {
                  playBeepSound(1150);
                  setConfig(randomizeAvatarConfig());
                }}
              >
                Randomize
              </button>
              <button
                type="button"
                className="studio-mini-btn"
                onClick={() => {
                  playBeepSound(780);
                  setConfig({ ...DEFAULT_AVATAR_CONFIG });
                }}
              >
                Reset
              </button>
            </div>

            <div style={{ width: "100%" }}>
              <p className="studio-group-label">Expression</p>
              <div className="studio-chip-grid">
                {EXPRESSIONS.map((exp) => (
                  <button
                    key={exp.id}
                    type="button"
                    className={`studio-chip ${
                      config.expression === exp.id ? "active" : ""
                    }`}
                    style={{ fontSize: 10, padding: "4px 8px" }}
                    onClick={() => updateField("expression", exp.id)}
                  >
                    {exp.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="studio-save-btn"
              disabled={saving}
              onClick={() => {
                playBeepSound(1250);
                onSave({
                  avatarConfig: config,
                  avatarBorder: border,
                  nameplate,
                  badges,
                });
              }}
            >
              {saving ? "Saving Character..." : "Save Pixel Avatar"}
            </button>
          </div>

          {/* RIGHT: Tabbed Customisation Controls */}
          <div className="studio-controls-col">
            <div className="studio-tabs" role="tablist">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={`studio-tab ${activeTab === t.id ? "active" : ""}`}
                  onClick={() => {
                    playBeepSound(950);
                    setActiveTab(t.id);
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="studio-panel-scroll">
              {activeTab === "face" && (
                <>
                  <div>
                    <p className="studio-group-label">
                      <span>Skin Tone</span>
                      <span>Custom Shade</span>
                    </p>
                    <div className="studio-swatch-row">
                      {SKIN_TONES.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          title={s.name}
                          className={`studio-swatch ${
                            config.skinTone.toLowerCase() === s.hex.toLowerCase()
                              ? "active"
                              : ""
                          }`}
                          style={{ background: s.hex }}
                          onClick={() => updateField("skinTone", s.hex)}
                        />
                      ))}
                      <input
                        type="color"
                        className="studio-color-input"
                        value={config.skinTone}
                        onChange={(e) => updateField("skinTone", e.target.value)}
                        title="Pick custom skin tone"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">Face Shape</p>
                    <div className="studio-chip-grid">
                      {FACE_SHAPES.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          className={`studio-chip ${
                            config.faceShape === f.id ? "active" : ""
                          }`}
                          onClick={() => updateField("faceShape", f.id)}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">Freckles</p>
                    <div className="studio-chip-grid">
                      {FRECKLE_STYLES.map((fr) => (
                        <button
                          key={fr.id}
                          type="button"
                          className={`studio-chip ${
                            config.freckles === fr.id ? "active" : ""
                          }`}
                          onClick={() => updateField("freckles", fr.id)}
                        >
                          {fr.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">Blush</p>
                    <div className="studio-chip-grid">
                      {BLUSH_STYLES.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          className={`studio-chip ${
                            config.blush === b.id ? "active" : ""
                          }`}
                          onClick={() => updateField("blush", b.id)}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === "eyes" && (
                <>
                  <div>
                    <p className="studio-group-label">Eye Style</p>
                    <div className="studio-chip-grid">
                      {EYE_STYLES.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          className={`studio-chip ${
                            config.eyes === e.id ? "active" : ""
                          }`}
                          onClick={() => updateField("eyes", e.id)}
                        >
                          {e.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">
                      <span>Eye Colour</span>
                      <span>Custom</span>
                    </p>
                    <div className="studio-swatch-row">
                      {EYE_COLORS.map((ec) => (
                        <button
                          key={ec.id}
                          type="button"
                          title={ec.name}
                          className={`studio-swatch ${
                            config.eyeColor.toLowerCase() === ec.hex.toLowerCase()
                              ? "active"
                              : ""
                          }`}
                          style={{ background: ec.hex }}
                          onClick={() => updateField("eyeColor", ec.hex)}
                        />
                      ))}
                      <input
                        type="color"
                        className="studio-color-input"
                        value={config.eyeColor}
                        onChange={(e) => updateField("eyeColor", e.target.value)}
                        title="Custom eye color"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">Eyebrows</p>
                    <div className="studio-chip-grid">
                      {EYEBROW_STYLES.map((eb) => (
                        <button
                          key={eb.id}
                          type="button"
                          className={`studio-chip ${
                            config.eyebrows === eb.id ? "active" : ""
                          }`}
                          onClick={() => updateField("eyebrows", eb.id)}
                        >
                          {eb.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">Nose</p>
                    <div className="studio-chip-grid">
                      {NOSE_STYLES.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          className={`studio-chip ${
                            config.nose === n.id ? "active" : ""
                          }`}
                          onClick={() => updateField("nose", n.id)}
                        >
                          {n.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">Mouth</p>
                    <div className="studio-chip-grid">
                      {MOUTH_STYLES.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          className={`studio-chip ${
                            config.mouth === m.id ? "active" : ""
                          }`}
                          onClick={() => updateField("mouth", m.id)}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">Facial Hair</p>
                    <div className="studio-chip-grid">
                      {FACIAL_HAIR_STYLES.map((fh) => (
                        <button
                          key={fh.id}
                          type="button"
                          className={`studio-chip ${
                            config.facialHair === fh.id ? "active" : ""
                          }`}
                          onClick={() => updateField("facialHair", fh.id)}
                        >
                          {fh.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === "hair" && (
                <>
                  <div>
                    <p className="studio-group-label">Hairstyle (14 Styles)</p>
                    <div className="studio-chip-grid">
                      {HAIRSTYLES.map((h) => (
                        <button
                          key={h.id}
                          type="button"
                          className={`studio-chip ${
                            config.hairstyle === h.id ? "active" : ""
                          }`}
                          onClick={() => updateField("hairstyle", h.id)}
                        >
                          {h.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">
                      <span>Hair Colour</span>
                      <span>Custom</span>
                    </p>
                    <div className="studio-swatch-row">
                      {HAIR_COLORS.map((hc) => (
                        <button
                          key={hc.id}
                          type="button"
                          title={hc.name}
                          className={`studio-swatch ${
                            config.hairColor.toLowerCase() === hc.hex.toLowerCase()
                              ? "active"
                              : ""
                          }`}
                          style={{ background: hc.hex }}
                          onClick={() => updateField("hairColor", hc.hex)}
                        />
                      ))}
                      <input
                        type="color"
                        className="studio-color-input"
                        value={config.hairColor}
                        onChange={(e) => updateField("hairColor", e.target.value)}
                        title="Custom hair color"
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTab === "outfit" && (
                <>
                  <div>
                    <p className="studio-group-label">Clothing Style</p>
                    <div className="studio-chip-grid">
                      {OUTFITS.map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          className={`studio-chip ${
                            config.outfit === o.id ? "active" : ""
                          }`}
                          onClick={() => updateField("outfit", o.id)}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">
                      <span>Outfit Colour</span>
                      <span>Custom</span>
                    </p>
                    <div className="studio-swatch-row">
                      {OUTFIT_COLORS.map((oc) => (
                        <button
                          key={oc.id}
                          type="button"
                          title={oc.name}
                          className={`studio-swatch ${
                            config.outfitColor.toLowerCase() === oc.hex.toLowerCase()
                              ? "active"
                              : ""
                          }`}
                          style={{ background: oc.hex }}
                          onClick={() => updateField("outfitColor", oc.hex)}
                        />
                      ))}
                      <input
                        type="color"
                        className="studio-color-input"
                        value={config.outfitColor}
                        onChange={(e) => updateField("outfitColor", e.target.value)}
                        title="Custom outfit color"
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTab === "accessories" && (
                <div>
                  <p className="studio-group-label">
                    <span>Accessories (Mix &amp; Match)</span>
                    <span>{(config.accessories || []).length} Equipped</span>
                  </p>
                  <div className="studio-chip-grid">
                    {ACCESSORIES.map((acc) => {
                      const active = (config.accessories || []).includes(acc.id);
                      return (
                        <button
                          key={acc.id}
                          type="button"
                          className={`studio-chip ${active ? "active" : ""}`}
                          onClick={() => toggleAccessory(acc.id)}
                        >
                          {active ? "✓ " : ""}
                          {acc.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === "backdrop" && (
                <>
                  <div>
                    <p className="studio-group-label">Avatar Background</p>
                    <div className="studio-chip-grid">
                      {AVATAR_BACKGROUNDS.map((bg) => (
                        <button
                          key={bg.id}
                          type="button"
                          className={`studio-chip ${
                            config.background === bg.id ? "active" : ""
                          }`}
                          onClick={() => updateField("background", bg.id)}
                        >
                          {bg.label}
                        </button>
                      ))}
                    </div>
                    {config.background === "custom" && (
                      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 11 }}>Background Color:</span>
                        <input
                          type="color"
                          className="studio-color-input"
                          value={config.backgroundColor || "#E6D5FF"}
                          onChange={(e) => updateField("backgroundColor", e.target.value)}
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="studio-group-label">Animated Avatar Border</p>
                    <div className="studio-chip-grid">
                      {AVATAR_BORDERS.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          className={`studio-chip ${border === b.id ? "active" : ""}`}
                          onClick={() => {
                            playBeepSound(1000);
                            setBorder(b.id);
                          }}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">Decorative Nameplate</p>
                    <div className="studio-chip-grid">
                      {NAMEPLATES.map((np) => (
                        <button
                          key={np.id}
                          type="button"
                          className={`studio-chip ${nameplate === np.id ? "active" : ""}`}
                          onClick={() => {
                            playBeepSound(1000);
                            setNameplate(np.id);
                          }}
                        >
                          {np.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="studio-group-label">
                      <span>Profile Badges (Up to 3)</span>
                      <span>{badges.length}/3</span>
                    </p>
                    <div className="studio-chip-grid">
                      {PROFILE_BADGES.map((bg) => {
                        const active = badges.includes(bg.id);
                        return (
                          <button
                            key={bg.id}
                            type="button"
                            className={`studio-chip ${active ? "active" : ""}`}
                            onClick={() => toggleBadge(bg.id)}
                          >
                            {bg.icon} {bg.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvatarCreatorStudio;
