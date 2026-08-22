import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import svgPaths from "../../imports/AskImpact-2/svg-zv6lmah7cu";
import imgAvatar from "../../imports/AskImpact-2/d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";

type ExplorePhase = "initial" | "analyze" | "understand" | "build";

interface ExploreAIModalProps {
  onClose: () => void;
  onBuildDashboard: () => void;
}

const SUGGESTION_LABELS: Record<Exclude<ExplorePhase, "initial">, string> = {
  analyze: "Analyze this further",
  understand: "Help me understand this",
  build: "Build a dashboard",
};

const D = {
  bg: "#18191d",
  surface: "#22242a",
  border: "#2e3340",
  textPrimary: "#e4e5e8",
  textMuted: "#a7a7a7",
  textDim: "#606672",
  bubble: "#252830",
  inputBg: "#252830",
  inputBorder: "#3a3f4e",
  btnBlue: "#3b5fc4",
};

// ── Shared atoms ──────────────────────────────────────────────────────────────

function SparkleIcon() {
  return (
    <div style={{ position: "relative", flexShrink: 0, width: 16, height: 16 }}>
      <div style={{ position: "absolute", inset: "1.79% 0" }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} fill="none" viewBox="0 0 16 15.4281">
          <path d={svgPaths.p3e48f100} fill="#625DF5" />
          <path d={svgPaths.p6cf9500} fill="#625DF5" />
        </svg>
      </div>
    </div>
  );
}

function ArrowIcon({ color = D.textMuted }: { color?: string }) {
  return (
    <div style={{ width: 16, height: 16, flexShrink: 0, overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", inset: "7.81% 12.84% 7.81% 11.98%" }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} fill="none" viewBox="0 0 12.0283 13.4999">
          <path d={svgPaths.p2706da80} fill={color} />
        </svg>
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div style={{ width: 32, height: 32, borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
      <img alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} src={imgAvatar} />
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-start", justifyContent: "flex-end", width: "100%", flexShrink: 0 }}>
      <div style={{
        background: D.bubble, borderRadius: "8px 8px 8px 2px", padding: "12px 16px",
        maxWidth: 355, fontFamily: "Sarabun, sans-serif", fontSize: 14,
        color: D.textPrimary, lineHeight: "24px",
      }}>
        {text}
      </div>
      <Avatar />
    </div>
  );
}

function ThinkingOrbSpinner() {
  return (
    <div style={{ padding: 4, borderRadius: 9999, border: "1px solid #625DF5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        style={{ width: 16, height: 16, position: "relative" }}
      >
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} fill="none" viewBox="0 0 16 16">
          <path d={svgPaths.p36ca9a00} fill="url(#exploreThinkGrad)" />
          <path d={svgPaths.p1bc6f400} fill="white" />
          <defs>
            <linearGradient id="exploreThinkGrad" x1="0" x2="16" y1="8" y2="8" gradientUnits="userSpaceOnUse">
              <stop offset="0.2" stopColor="#625DF5" />
              <stop offset="1" stopColor="#06D1A3" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
}

function ThinkingIndicator() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
      <ThinkingOrbSpinner />
      <span style={{ fontFamily: "Sarabun, sans-serif", fontWeight: 600, fontSize: 14, color: D.textDim }}>Thinking...</span>
    </div>
  );
}

// ── Header ────────────────────────────────────────────────────────────────────

function Header({ onClose }: { onClose: () => void }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: 4, flexShrink: 0 }}>
      {/* Title */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <SparkleIcon />
        <span style={{ fontFamily: "Sarabun, sans-serif", fontWeight: 700, fontSize: 16, color: D.textPrimary, whiteSpace: "nowrap" }}>ask impact</span>
      </div>
      {/* Action buttons */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {/* Help */}
        <button style={{ width: 32, height: 32, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 9999, padding: 0 }}>
          <svg fill="none" height="16" viewBox="0 0 16 16" width="16">
            <path clipRule="evenodd" d={svgPaths.p22921500} fill={D.textMuted} fillRule="evenodd" />
          </svg>
        </button>
        {/* New chat */}
        <button style={{ width: 32, height: 32, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 9999, padding: 0 }}>
          <svg fill="none" height="16" viewBox="0 0 16 16" width="16">
            <path d={svgPaths.p3674cd00} fill={D.textMuted} />
            <path d={svgPaths.p2dc9480} fill={D.textMuted} />
          </svg>
        </button>
        {/* Dock */}
        <button style={{ width: 32, height: 32, background: D.surface, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 9999, padding: 0 }}>
          <svg fill="none" height="16.6" viewBox="0 0 16.6 16.6" width="16.6">
            <path d={svgPaths.p3fffe260} fill={D.textMuted} stroke={D.textMuted} strokeWidth="0.2" />
            <path d={svgPaths.p1928d200} fill={D.textMuted} stroke={D.textMuted} strokeWidth="0.2" />
            <path d={svgPaths.p3508fb80} fill={D.textMuted} stroke={D.textMuted} strokeWidth="0.3" />
          </svg>
        </button>
        {/* Close */}
        <button onClick={onClose} style={{ width: 32, height: 32, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 9999, padding: 0 }}>
          <svg fill="none" height="12" viewBox="0 0 12 12" width="12">
            <path clipRule="evenodd" d={svgPaths.p1d40f000} fill={D.textMuted} fillRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ── Suggestions list ──────────────────────────────────────────────────────────

function SuggestionButton({ label, onClick }: { label: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: 40, width: "100%", background: hovered ? D.surface : "transparent",
        border: "none", cursor: "pointer", borderRadius: 9999,
        display: "flex", alignItems: "center", padding: "0 16px", gap: 8,
        transition: "background 0.15s",
      }}
    >
      <ArrowIcon color={D.textMuted} />
      <span style={{ fontFamily: "Sarabun, sans-serif", fontWeight: 600, fontSize: 14, color: D.textPrimary, whiteSpace: "nowrap" }}>{label}</span>
    </button>
  );
}

function SuggestionsBlock({ onSelect }: { onSelect: (phase: Exclude<ExplorePhase, "initial">) => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%", flexShrink: 0 }}>
      <span style={{ fontFamily: "Sarabun, sans-serif", fontWeight: 700, fontSize: 16, color: D.textPrimary, lineHeight: "24px" }}>What would you like to do</span>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <SuggestionButton label="Analyze this further" onClick={() => onSelect("analyze")} />
        <SuggestionButton label="Help me understand this" onClick={() => onSelect("understand")} />
        <SuggestionButton label="Build a dashboard" onClick={() => onSelect("build")} />
      </div>
    </div>
  );
}

// ── Input bar ─────────────────────────────────────────────────────────────────

function InputBar() {
  return (
    <div style={{
      background: D.inputBg, borderRadius: 16, border: `1px solid ${D.inputBorder}`,
      padding: 16, display: "flex", flexDirection: "column", gap: 16, flexShrink: 0,
    }}>
      <span style={{ fontFamily: "Sarabun, sans-serif", fontSize: 14, color: D.textMuted, lineHeight: "24px" }}>
        Ask me anything...
      </span>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button style={{
          width: 40, height: 40, borderRadius: "50%", background: D.btnBlue,
          border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="16" height="13" fill="none" viewBox="0 0 16 13">
            <path d={svgPaths.p38205e80} fill="#8ab0e8" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function Transparency() {
  return (
    <p style={{ fontFamily: "Sarabun, sans-serif", fontSize: 12, color: D.textDim, textAlign: "center", lineHeight: "15px", margin: 0 }}>
      This feature is powered by AI and can make mistakes. Check important info and{" "}
      <span style={{ fontWeight: 700, textDecoration: "underline", cursor: "pointer" }}>share feedback</span>
      {" "}to help us improve.{" "}
      <span style={{ fontWeight: 700, textDecoration: "underline", cursor: "pointer" }}>Learn more</span>
      {" "}about features, best practices and tips & tricks.
    </p>
  );
}

// ── Main modal ────────────────────────────────────────────────────────────────

export function ExploreAIModal({ onClose, onBuildDashboard }: ExploreAIModalProps) {
  const [phase, setPhase] = useState<ExplorePhase>("initial");
  const buildTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSelect = (selected: Exclude<ExplorePhase, "initial">) => {
    setPhase(selected);
    if (selected === "build") {
      buildTimer.current = setTimeout(() => {
        onBuildDashboard();
      }, 3000);
    }
  };

  useEffect(() => {
    return () => {
      if (buildTimer.current) clearTimeout(buildTimer.current);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
      style={{ position: "fixed", bottom: 16, right: 16, zIndex: 200, width: 502 }}
    >
      {/* Gradient border shell */}
      <div style={{ borderRadius: 16, padding: 2, background: "linear-gradient(90deg, #625DF5 0%, #06D1A3 100%)" }}>
        <div style={{ background: D.bg, borderRadius: 14, height: 778, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Scrollable chat area */}
          <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 24, minHeight: 0 }}>
            <Header onClose={onClose} />

            {/* Chat messages */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
              <UserBubble text="Program Performance - Explore with AI" />
              <SuggestionsBlock onSelect={handleSelect} />

              <AnimatePresence>
                {phase !== "initial" && (
                  <motion.div
                    key="second-message"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: "flex", flexDirection: "column", gap: 16 }}
                  >
                    <UserBubble text={SUGGESTION_LABELS[phase as Exclude<ExplorePhase, "initial">]} />
                    <ThinkingIndicator />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Pinned bottom */}
          <div style={{ padding: "0 16px 16px", display: "flex", flexDirection: "column", gap: 8, flexShrink: 0, background: D.bg }}>
            <InputBar />
            <Transparency />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
