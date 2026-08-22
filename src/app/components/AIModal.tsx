import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import svgPathsAI from "../../imports/AskImpact/svg-lyn4mut6v6";
import svgPathsThink from "../../imports/AskImpact-1/svg-qtpocv8pnf";
import imgPartnerProfilePicture from "../../imports/AskImpact/d0cda803bc1739a5c652fddaacbdaacfae8595c6.png";
import imgPage1 from "../../imports/AskImpact/2b80f3837e159fcceaad3675b212a8c15f62f7e5.png";

export type DockMode = "floating" | "sidebar" | "fullscreen";

interface AIModalProps {
  onClose: () => void;
  onViewDashboard: () => void;
  dockMode?: DockMode;
  onDockChange?: (mode: DockMode) => void;
}

const CHAT_MESSAGE = "Build a dashboard of my top performing partners";
const THINKING_DURATION = 10000;
type Phase = "typing" | "thinking" | "preview";

const DARK = {
  bg: "#18191d",
  surface: "#22242a",
  border: "#2e3340",
  textPrimary: "#e4e5e8",
  textMuted: "#a7a7a7",
  textDim: "#606672",
  bubble: "#2d3240",
  inputBg: "#252830",
  inputBorder: "#3a3f4e",
  btnBlue: "#1d66de",
};

const MOCK_CHATS = [
  "Build a dashboard of my top performing partners",
  "Analyse top partners in my category",
  "Find US creators in health & wellness",
  "Partner engagement by platform Q1",
  "Revenue breakdown by affiliate type",
  "Top TikTok partners this month",
  "Compare Instagram vs YouTube AOV",
  "Partners with highest click-through",
  "Seasonal performance trends 2025",
  "New partner onboarding metrics",
];

// ── Icons ─────────────────────────────────────────────────────────────────

function SparkleIcon() {
  return (
    <div style={{ width: 16, height: 16, position: "relative", flexShrink: 0 }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} fill="none" viewBox="0 0 16 15.4281">
        <path d={svgPathsThink.p3e48f100} fill="#625DF5" />
        <path d={svgPathsThink.p6cf9500} fill="#625DF5" />
      </svg>
    </div>
  );
}

function IconBtn({ children, onClick, active }: { children: React.ReactNode; onClick?: () => void; active?: boolean }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 32, height: 32, background: active ? "rgba(98,93,245,0.15)" : "none",
        border: "none", cursor: "pointer", display: "flex", alignItems: "center",
        justifyContent: "center", borderRadius: 9999, padding: 0, flexShrink: 0,
      }}
    >
      {children}
    </button>
  );
}

function DockIcon() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
      <rect x="1" y="1" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="9" y="1" width="6" height="14" rx="1" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

// ── Dock dropdown ─────────────────────────────────────────────────────────

function DockDropdown({ current, onChange, onClose }: { current: DockMode; onChange: (m: DockMode) => void; onClose: () => void }) {
  const options: { mode: DockMode; label: string; icon: React.ReactNode }[] = [
    {
      mode: "floating",
      label: "Floating",
      icon: (
        <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
          <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" fill="none" />
          <path d="M1 1h3v3H1z" fill="currentColor" opacity="0.4" />
        </svg>
      ),
    },
    {
      mode: "sidebar",
      label: "Sidebar",
      icon: (
        <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
          <rect x="1" y="1" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4" fill="none" />
          <rect x="8" y="1" width="5" height="12" rx="1" fill="currentColor" opacity="0.5" />
        </svg>
      ),
    },
    {
      mode: "fullscreen",
      label: "Full screen",
      icon: (
        <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
          <rect x="1" y="1" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4" fill="none" />
          <rect x="1" y="1" width="12" height="12" rx="1.5" fill="currentColor" opacity="0.12" />
        </svg>
      ),
    },
  ];

  return (
    <div
      style={{
        position: "absolute", top: "calc(100% + 6px)", right: 0, zIndex: 300,
        background: "#22242a", border: `1px solid ${DARK.border}`,
        borderRadius: 10, padding: 4, minWidth: 150,
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
      }}
    >
      {options.map(({ mode, label, icon }) => (
        <button
          key={mode}
          onClick={() => { onChange(mode); onClose(); }}
          style={{
            width: "100%", display: "flex", alignItems: "center", gap: 10,
            padding: "8px 12px", background: "none", border: "none",
            borderRadius: 7, cursor: "pointer",
            color: mode === current ? "#e4e5e8" : DARK.textMuted,
          }}
        >
          <span style={{ color: mode === current ? "#625DF5" : DARK.textMuted, flexShrink: 0 }}>{icon}</span>
          <span style={{ fontFamily: "Sarabun, sans-serif", fontSize: 13, flex: 1, textAlign: "left" }}>{label}</span>
          {mode === current && (
            <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
              <path d="M2 6l3 3 5-5" stroke="#625DF5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      ))}
    </div>
  );
}

// ── Header ─────────────────────────────────────────────────────────────────

function ChatHeader({
  onClose, dockMode, onDockChange,
}: {
  onClose: () => void;
  dockMode: DockMode;
  onDockChange: (m: DockMode) => void;
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [dropdownOpen]);

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: 4, flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <SparkleIcon />
        <span style={{ fontFamily: "Sarabun, sans-serif", fontWeight: 700, fontSize: 16, color: DARK.textPrimary, whiteSpace: "nowrap" }}>
          ask impact
        </span>
        <span style={{
          fontSize: 11, fontFamily: "Sarabun, sans-serif", fontWeight: 600,
          color: "#625DF5", background: "rgba(98,93,245,0.12)", borderRadius: 4,
          padding: "2px 7px",
        }}>
          Beta
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <IconBtn>
          <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
            <path clipRule="evenodd" d={svgPathsThink.p22921500} fill={DARK.textMuted} fillRule="evenodd" />
          </svg>
        </IconBtn>
        <IconBtn>
          <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
            <path d={svgPathsThink.p3674cd00} fill={DARK.textMuted} />
            <path d={svgPathsThink.p2dc9480} fill={DARK.textMuted} />
          </svg>
        </IconBtn>
        {/* Dock toggle */}
        <div ref={dropRef} style={{ position: "relative" }}>
          <IconBtn onClick={() => setDropdownOpen(v => !v)} active={dropdownOpen}>
            <span style={{ color: DARK.textMuted }}><DockIcon /></span>
          </IconBtn>
          {dropdownOpen && (
            <DockDropdown current={dockMode} onChange={onDockChange} onClose={() => setDropdownOpen(false)} />
          )}
        </div>
        <IconBtn onClick={onClose}>
          <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
            <path clipRule="evenodd" d={svgPathsThink.p1d40f000} fill={DARK.textMuted} fillRule="evenodd" />
          </svg>
        </IconBtn>
      </div>
    </div>
  );
}

// ── User message ──────────────────────────────────────────────────────────

function UserMessage({ text, showCursor }: { text: string; showCursor: boolean }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-start", justifyContent: "flex-end", width: "100%", flexShrink: 0 }}>
      <div style={{
        background: DARK.bubble, borderRadius: "8px 8px 8px 2px", padding: "12px 16px",
        maxWidth: 303, fontFamily: "Sarabun, sans-serif", fontSize: 14,
        color: DARK.textPrimary, lineHeight: "24px",
      }}>
        {text}
        {showCursor && (
          <span style={{
            display: "inline-block", width: 2, height: 14, background: DARK.textPrimary,
            marginLeft: 2, verticalAlign: "middle", animation: "aiBlink 0.7s step-end infinite",
          }} />
        )}
      </div>
      <div style={{ width: 32, height: 32, borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
        <img src={imgPartnerProfilePicture} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
  );
}

// ── Thinking ──────────────────────────────────────────────────────────────

const THINKING_STEPS: { badge: string; badgeColor: string; text: string; delay: number }[] = [
  { badge: "ANALYZE", badgeColor: "#3b4bbd", text: "Analyzing your partner performance data…", delay: 600 },
  { badge: "ANALYZE", badgeColor: "#3b4bbd", text: "Identifying top performing partners by revenue and clicks", delay: 1800 },
  { badge: "BUILD",   badgeColor: "#1a6b3a", text: "Building KPI summary row — Revenue, Clicks, Actions, AOV", delay: 3200 },
  { badge: "BUILD",   badgeColor: "#1a6b3a", text: "Generating trend over time chart (Jan–Mar 2026)", delay: 4600 },
  { badge: "BUILD",   badgeColor: "#1a6b3a", text: "Creating partner efficiency scatter plot", delay: 6000 },
  { badge: "BUILD",   badgeColor: "#1a6b3a", text: "Compiling partner performance table (255 partners)", delay: 7200 },
  { badge: "CREATE",  badgeColor: "#1a6b3a", text: "Finalizing dashboard layout and formatting", delay: 8600 },
];

function ThinkingOrb() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  useEffect(() => {
    const timers = THINKING_STEPS.map((step, i) =>
      setTimeout(() => setVisibleSteps(prev => [...prev, i]), step.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
        <div style={{ padding: 4, borderRadius: 9999, border: "1px solid #625DF5", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            style={{ width: 16, height: 16, position: "relative" }}>
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} fill="none" viewBox="0 0 16 16">
              <path d={svgPathsThink.p36ca9a00} fill="url(#thinkGrad)" />
              <path d={svgPathsThink.p1bc6f400} fill="white" />
              <defs>
                <linearGradient id="thinkGrad" x1="0" x2="16" y1="8" y2="8" gradientUnits="userSpaceOnUse">
                  <stop offset="0.2" stopColor="#625DF5" />
                  <stop offset="1" stopColor="#06D1A3" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </div>
        <span style={{ fontFamily: "Sarabun, sans-serif", fontWeight: 600, fontSize: 14, color: DARK.textDim }}>
          Thinking...
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingLeft: 4 }}>
        <AnimatePresence>
          {THINKING_STEPS.map((step, i) =>
            visibleSteps.includes(i) ? (
              <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <span style={{
                  fontSize: 11, fontWeight: 700, color: step.badgeColor,
                  background: step.badgeColor + "22", borderRadius: 4, padding: "2px 6px",
                  flexShrink: 0, letterSpacing: "0.04em", fontFamily: "Sarabun, sans-serif",
                }}>
                  {step.badge}
                </span>
                <span style={{
                  fontFamily: "Sarabun, sans-serif", fontSize: 13, lineHeight: "20px",
                  color: i === visibleSteps[visibleSteps.length - 1] ? DARK.textPrimary : DARK.textMuted,
                }}>
                  {step.text}
                </span>
              </motion.div>
            ) : null
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ── AI response ───────────────────────────────────────────────────────────

function AIResponse({ onViewDashboard }: { onViewDashboard: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
      style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%", flexShrink: 0 }}>
      <p style={{ fontFamily: "Sarabun, sans-serif", fontSize: 14, color: DARK.textPrimary, lineHeight: "24px", margin: 0 }}>
        I have created your dashboard. Here is a sneak peak. View the dashboard and make edits or ask me to help you refine the report.
      </p>
      <div style={{ borderRadius: 8, overflow: "hidden", border: `1px solid ${DARK.border}`, flexShrink: 0, aspectRatio: "470 / 244" }}>
        <img src={imgPage1} alt="Dashboard preview" style={{ width: "100%", display: "block" }} />
      </div>
      <button onClick={onViewDashboard} style={{
        background: DARK.btnBlue, color: "white", border: "none", borderRadius: 9999,
        padding: "10px 24px", fontSize: 14, fontFamily: "Sarabun, sans-serif",
        fontWeight: 600, cursor: "pointer", alignSelf: "flex-start",
      }}>
        View Dashboard
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <IconBtn>
          <svg width="16" height="14" fill="none" viewBox="0 0 15.4003 13.2995">
            <path d={svgPathsAI.p3eb15f00} fill={DARK.textMuted} />
          </svg>
        </IconBtn>
        <IconBtn>
          <svg width="16" height="14" fill="none" viewBox="0 0 15.4003 13.3003">
            <path d={svgPathsAI.pce7e600} fill={DARK.textMuted} />
          </svg>
        </IconBtn>
        <IconBtn>
          <svg width="15" height="17" fill="none" viewBox="0 0 14.2501 16.2502">
            <path d={svgPathsAI.p1f556df2} fill={DARK.textMuted} />
            <path d={svgPathsAI.p224f4100} fill={DARK.textMuted} />
            <path d={svgPathsAI.p279ae380} fill={DARK.textMuted} />
            <path d={svgPathsAI.p2cc52f00} fill={DARK.textMuted} />
            <path d={svgPathsAI.p32d01c00} fill={DARK.textMuted} />
            <path d={svgPathsAI.pece9a00} fill={DARK.textMuted} />
            <path d={svgPathsAI.p1018f000} fill={DARK.textMuted} />
          </svg>
        </IconBtn>
      </div>
    </motion.div>
  );
}

// ── Input bar ─────────────────────────────────────────────────────────────

function AskInput() {
  return (
    <div style={{
      background: DARK.inputBg, borderRadius: 16, border: `1px solid ${DARK.inputBorder}`,
      padding: 16, display: "flex", flexDirection: "column", gap: 16, flexShrink: 0,
    }}>
      <span style={{ fontFamily: "Sarabun, sans-serif", fontSize: 14, color: DARK.textMuted, lineHeight: "24px" }}>
        Ask me anything...
      </span>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button style={{
          width: 40, height: 40, borderRadius: "50%", background: "#2a3550",
          border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="16" height="13" fill="none" viewBox="0 0 16 13">
            <path d={svgPathsThink.p38205e80} fill="#4a6090" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function Transparency() {
  return (
    <p style={{ fontFamily: "Sarabun, sans-serif", fontSize: 12, color: DARK.textDim, textAlign: "center", lineHeight: "15px", margin: 0 }}>
      This feature is powered by AI and can make mistakes. Check important info and{" "}
      <span style={{ fontWeight: 700, textDecoration: "underline", cursor: "pointer" }}>share feedback</span>
      {" "}to help us improve.{" "}
      <span style={{ fontWeight: 700, textDecoration: "underline", cursor: "pointer" }}>Learn more</span>
      {" "}about features, best practices and tips & tricks.
    </p>
  );
}

// ── Chat content (shared across all dock modes) ───────────────────────────

function ChatContent({
  phase, displayedText, onClose, onViewDashboard, dockMode, onDockChange,
}: {
  phase: Phase;
  displayedText: string;
  onClose: () => void;
  onViewDashboard: () => void;
  dockMode: DockMode;
  onDockChange: (m: DockMode) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      {/* Scrollable body */}
      <div className="bg-[#00000005] bg-[#0000000a] bg-[#00000014] bg-[#00000063] bg-[#00000069] bg-[#0000006e] bg-[#00000087] bg-[#00000094] bg-[#000000a3] bg-[#000000c2] bg-[#000000e3] bg-[#00000000]" style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 24, minHeight: 0 }}>
        <ChatHeader onClose={onClose} dockMode={dockMode} onDockChange={onDockChange} />
        <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
          <UserMessage text={displayedText} showCursor={phase === "typing"} />
          <AnimatePresence mode="wait">
            {phase === "thinking" && (
              <motion.div key="thinking" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <ThinkingOrb />
              </motion.div>
            )}
            {phase === "preview" && (
              <motion.div key="preview">
                <AIResponse onViewDashboard={onViewDashboard} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      {/* Pinned bottom */}
      <div style={{ padding: "0 16px 16px", display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
        <AskInput />
        <Transparency />
      </div>
    </div>
  );
}

// ── Full screen: chat history sidebar ─────────────────────────────────────

function ChatHistorySidebar({ onClose }: { onClose: () => void }) {
  return (
    <div style={{
      width: 260, background: DARK.surface, borderRight: `1px solid ${DARK.border}`,
      display: "flex", flexDirection: "column", flexShrink: 0,
    }}>
      {/* Header */}
      <div style={{ padding: "20px 16px 12px", borderBottom: `1px solid ${DARK.border}` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <SparkleIcon />
            <span style={{ fontFamily: "Sarabun, sans-serif", fontWeight: 700, fontSize: 15, color: DARK.textPrimary }}>ask impact</span>
          </div>
          <IconBtn onClick={onClose}>
            <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPathsThink.p1d40f000} fill={DARK.textMuted} fillRule="evenodd" />
            </svg>
          </IconBtn>
        </div>
        <button style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
          background: DARK.inputBg, border: `1px solid ${DARK.border}`, borderRadius: 9999,
          padding: "8px 16px", cursor: "pointer", color: DARK.textPrimary,
          fontFamily: "Sarabun, sans-serif", fontSize: 13,
        }}>
          <span>New Chat</span>
          <kbd style={{ fontSize: 11, color: DARK.textDim, background: "none", border: "none" }}>⌘N</kbd>
        </button>
      </div>
      {/* Search */}
      <div style={{ padding: "12px 16px", borderBottom: `1px solid ${DARK.border}` }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8, background: DARK.inputBg,
          border: `1px solid ${DARK.border}`, borderRadius: 9999, padding: "7px 14px",
        }}>
          <svg width="13" height="13" fill="none" viewBox="0 0 16 16">
            <path clipRule="evenodd" d={svgPathsAI.p22921500 || "M11.742 10.344a6.5 6.5 0 10-1.397 1.398l3.85 3.85a1 1 0 001.415-1.414l-3.868-3.834z"} fill={DARK.textDim} fillRule="evenodd" />
          </svg>
          <span style={{ flex: 1, fontFamily: "Sarabun, sans-serif", fontSize: 13, color: DARK.textDim }}>Search</span>
          <kbd style={{ fontSize: 11, color: DARK.textDim, background: "none", border: "none" }}>⌘K</kbd>
        </div>
      </div>
      {/* Chat list */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ padding: "12px 16px 6px" }}>
          <span style={{ fontSize: 11, fontFamily: "Sarabun, sans-serif", color: DARK.textDim, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Your Chats
          </span>
        </div>
        {MOCK_CHATS.map((chat, i) => (
          <button
            key={i}
            style={{
              width: "100%", padding: "9px 16px", background: i === 0 ? "rgba(98,93,245,0.1)" : "none",
              border: "none", cursor: "pointer", textAlign: "left",
              borderLeft: i === 0 ? "2px solid #625DF5" : "2px solid transparent",
            }}
          >
            <span style={{
              fontFamily: "Sarabun, sans-serif", fontSize: 13,
              color: i === 0 ? DARK.textPrimary : DARK.textMuted,
              display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>
              {chat}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────

export function AIModal({ onClose, onViewDashboard, dockMode = "floating", onDockChange }: AIModalProps) {
  const [phase, setPhase] = useState<Phase>("typing");
  const [displayedText, setDisplayedText] = useState("");
  const thinkTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Nav offsets for fullscreen mode — matches DlAi design (top nav 64px, side nav 64px at 1440px)
  const NAV_SIZE = 64; // both top nav height and side nav width in design px
  const [navOffset, setNavOffset] = useState(() => {
    const scale = window.innerWidth / 1440;
    return Math.round(NAV_SIZE * scale);
  });
  useEffect(() => {
    const update = () => setNavOffset(Math.round(NAV_SIZE * (window.innerWidth / 1440)));
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const handleDockChange = (mode: DockMode) => {
    onDockChange?.(mode);
  };

  // Typewriter
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setDisplayedText(CHAT_MESSAGE.slice(0, i));
      if (i >= CHAT_MESSAGE.length) {
        clearInterval(iv);
        setTimeout(() => setPhase("thinking"), 300);
      }
    }, 40);
    return () => clearInterval(iv);
  }, []);

  // Thinking → preview
  useEffect(() => {
    if (phase === "thinking") {
      thinkTimer.current = setTimeout(() => setPhase("preview"), THINKING_DURATION);
    }
    return () => { if (thinkTimer.current) clearTimeout(thinkTimer.current); };
  }, [phase]);

  const chatContent = (
    <ChatContent
      phase={phase}
      displayedText={displayedText}
      onClose={onClose}
      onViewDashboard={onViewDashboard}
      dockMode={dockMode}
      onDockChange={handleDockChange}
    />
  );

  // ── Fullscreen ──
  // Positioned to expose the top nav (64px) and side nav (64px) of the report behind it.
  if (dockMode === "fullscreen") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.22 }}
        style={{
          position: "fixed",
          top: navOffset,
          left: navOffset,
          right: 0,
          bottom: 0,
          zIndex: 200,
          background: DARK.bg,
          display: "flex",
          borderRadius: "12px 0 0 0",
          overflow: "hidden",
          boxShadow: "-4px -4px 32px rgba(0,0,0,0.5)",
        }}
      >
        <ChatHistorySidebar onClose={onClose} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", borderLeft: `1px solid ${DARK.border}` }}>
          {chatContent}
        </div>
        <style>{`@keyframes aiBlink { 50% { opacity: 0; } }`}</style>
      </motion.div>
    );
  }

  // ── Sidebar ──
  if (dockMode === "sidebar") {
    return (
      <motion.div
        initial={{ x: 360, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 360, opacity: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 30 }}
        style={{
          position: "fixed", right: 0, top: 0, bottom: 0, zIndex: 200,
          width: 360, background: DARK.bg,
          borderLeft: "2px solid",
          borderImageSource: "linear-gradient(180deg, #625DF5 0%, #06D1A3 100%)",
          borderImageSlice: 1,
          boxShadow: "-4px 0 32px rgba(0,0,0,0.4)",
        }}
      >
        {chatContent}
        <style>{`@keyframes aiBlink { 50% { opacity: 0; } }`}</style>
      </motion.div>
    );
  }

  // ── Floating (default) ──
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
        <div style={{ background: DARK.bg, borderRadius: 14, height: 778, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {chatContent}
        </div>
      </div>
      <style>{`@keyframes aiBlink { 50% { opacity: 0; } }`}</style>
    </motion.div>
  );
}
