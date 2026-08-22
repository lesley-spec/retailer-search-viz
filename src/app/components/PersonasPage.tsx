const tokens = {
  background: "#FFFFFF",
  backgroundSubdued: "#F9FBFF",
  foreground: "#25282F",
  muted: "#F0F1F3",
  accent: "#0077DB",
  borderDefault: "#E0E9F0",
  textSubdued: "#8A959D",
  surfaceHover: "#EDF1F9",
  aishaBg: "#D6EBFF", aishaFg: "#1D66DE", aishaAccent: "#0077DB",
  priyaBg: "#CFF7F0", priyaFg: "#047857", priyaAccent: "#0EA5A4",
  marcusBg: "#EDE4FF", marcusFg: "#4B3296", marcusAccent: "#8A63D2",
};

type PersonaColor = "aisha" | "priya" | "marcus";

const PALETTE: Record<PersonaColor, { bg: string; fg: string; accent: string; gradientEnd: string }> = {
  aisha:  { bg: tokens.aishaBg,  fg: tokens.aishaFg,  accent: tokens.aishaAccent,  gradientEnd: "#4E9AE8" },
  priya:  { bg: tokens.priyaBg,  fg: tokens.priyaFg,  accent: tokens.priyaAccent,  gradientEnd: "#3FCBC1" },
  marcus: { bg: tokens.marcusBg, fg: tokens.marcusFg, accent: tokens.marcusAccent, gradientEnd: "#B59CE6" },
};

interface Persona {
  color: PersonaColor;
  emoji: string;
  name: string;
  title: string;
  badge: string;
  meta: { value: string; label: string }[];
  quote: string;
  jobs: string[];
  pains: string[];
  motivations: string[];
  need: string;
}

const PERSONAS: Persona[] = [
  {
    color: "aisha",
    emoji: "👩🏾",
    name: "Aisha Thompson",
    title: "Senior Affiliate & Creator\nPartnerships Manager",
    badge: "🛒 Walmart — Age 34",
    meta: [
      { value: "148", label: "Partners" },
      { value: "34", label: "Creators" },
      { value: "5+", label: "Programs" },
      { value: "Daily", label: "Login" },
    ],
    quote: "I know something's wrong before I even open the platform — I just can't find where the problem is fast enough.",
    jobs: [
      "⚡ Daily portfolio scan across all programs",
      "📅 Partner check-in prep",
      "🎬 Creator campaign monitoring",
      "🔍 Identifying at-risk partners early",
    ],
    pains: [
      "Has to toggle between programs — loses context every time",
      "Misses performance dips until they're already problems",
      "No unified view across her affiliate + creator portfolio",
    ],
    motivations: ["Hit quarterly revenue", "Retain top partners", "Spot dips early"],
    need: "Give her a unified daily scan view across all programs — no toggling, proactive alerts surfaced before she has to look.",
  },
  {
    color: "priya",
    emoji: "👩🏽",
    name: "Priya Nguyen",
    title: "Creator & Affiliate\nPartnerships Lead",
    badge: "🐾 Chewy — Age 28",
    meta: [
      { value: "62", label: "Partners" },
      { value: "80+", label: "Creators" },
      { value: "2", label: "Programs" },
      { value: "Always", label: "Login" },
    ],
    quote: "I shouldn't have to go to two different places just because one partner is an affiliate and another posts on TikTok. My job is the same.",
    jobs: [
      "🔍 Recruit new affiliate & creator partners",
      "📈 Monitor creator content performance",
      "🎁 Spot and lock in rising talent fast",
      "✉️ Manage outreach and invite pipeline",
    ],
    pains: [
      "Affiliate and creator workflows feel like two separate products",
      "No proactive partner recommendations — has to hunt manually",
      "Loses deals to competitors because discovery is too slow",
    ],
    motivations: ["Grow creator roster", "Max content ROI", "First to rising talent"],
    need: "Merge affiliate and creator into one unified workflow. Surface proactive partner recommendations with fit scores so she can recruit before competitors do.",
  },
  {
    color: "marcus",
    emoji: "👨🏽",
    name: "Marcus Delgado",
    title: "Affiliate Program Manager",
    badge: "💄 Fenty Beauty — Age 31",
    meta: [
      { value: "94", label: "Partners" },
      { value: "20", label: "VIP Partners" },
      { value: "Weekly", label: "Review" },
      { value: "Bi-wkly", label: "Check-ins" },
    ],
    quote: "I spend 45 minutes pulling data before every partner call. By the time I'm ready, I'm already behind on everything else.",
    jobs: [
      "📅 Prepare for bi-weekly partner check-ins",
      "📊 Weekly portfolio performance review (Mondays)",
      "🤝 Nurture and retain top 20 VIP partners",
      "🎁 Issue bonuses to high performers",
    ],
    pains: [
      "Check-in prep is fully manual — pulls data from multiple screens",
      "No single partner performance brief he can walk into a call with",
      "Has to remember to issue bonuses — no proactive prompts",
    ],
    motivations: ["Retain top partners", "Grow revenue", "Run tight check-ins"],
    need: "Auto-generate a partner check-in brief when a calendar event is detected. Surface bonus recommendations proactively so he never misses rewarding a top performer.",
  },
];

function PersonaCard({ persona }: { persona: Persona }) {
  const p = PALETTE[persona.color];
  return (
    <div style={{
      background: tokens.background,
      borderRadius: 12,
      border: `1px solid ${tokens.borderDefault}`,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      boxShadow: "0px 1px 2px rgba(0,0,0,0.05)",
    }}>
      {/* Card top */}
      <div style={{ padding: "28px 24px 20px", borderBottom: `1px solid ${tokens.borderDefault}`, position: "relative" }}>
        {/* Accent bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${p.accent}, ${p.gradientEnd})` }} />

        {/* Avatar + name */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 12, background: p.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>
            {persona.emoji}
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: tokens.foreground, letterSpacing: "-0.2px", marginBottom: 3 }}>{persona.name}</div>
            <div style={{ fontSize: 12, color: tokens.textSubdued, fontWeight: 500, lineHeight: 1.4, whiteSpace: "pre-line" }}>{persona.title}</div>
          </div>
        </div>

        {/* Brand badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 9999, fontSize: 12, fontWeight: 600, background: p.bg, color: p.fg }}>
          {persona.badge}
        </div>

        {/* Meta row */}
        <div style={{ display: "flex", gap: 18, marginTop: 16 }}>
          {persona.meta.map(({ value, label }) => (
            <div key={label} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: tokens.foreground, letterSpacing: "-0.2px" }}>{value}</div>
              <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: tokens.textSubdued }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: "20px 24px", flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
        {/* Quote */}
        <div>
          <SectionLabel>In their own words</SectionLabel>
          <div style={{ fontSize: 13, fontStyle: "italic", color: tokens.foreground, lineHeight: 1.6, paddingLeft: 12, borderLeft: `3px solid ${p.accent}` }}>
            "{persona.quote}"
          </div>
        </div>

        {/* Jobs */}
        <div>
          <SectionLabel>Primary Jobs</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {persona.jobs.map(job => (
              <div key={job} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: tokens.foreground, fontWeight: 500 }}>
                {job}
              </div>
            ))}
          </div>
        </div>

        {/* Pains */}
        <div>
          <SectionLabel>Pain Points</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {persona.pains.map(pain => (
              <div key={pain} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 12, color: tokens.foreground, lineHeight: 1.4 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: p.accent, marginTop: 5, flexShrink: 0 }} />
                {pain}
              </div>
            ))}
          </div>
        </div>

        {/* Motivations */}
        <div>
          <SectionLabel>Motivations</SectionLabel>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {persona.motivations.map(m => (
              <span key={m} style={{ padding: "4px 10px", borderRadius: 9999, fontSize: 11, fontWeight: 600, background: p.bg, color: p.fg }}>
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card footer */}
      <div style={{ padding: "16px 24px", background: tokens.backgroundSubdued, borderTop: `1px solid ${tokens.borderDefault}` }}>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: tokens.textSubdued, marginBottom: 6 }}>
          What impact.com needs to do
        </div>
        <div style={{ fontSize: 12, color: tokens.foreground, fontWeight: 500, lineHeight: 1.5 }}>{persona.need}</div>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: tokens.textSubdued, marginBottom: 8 }}>
      {children}
    </div>
  );
}

export function PersonasPage() {
  return (
    <div style={{ fontFamily: "'Sarabun', sans-serif", background: tokens.backgroundSubdued, minHeight: "100vh", padding: "48px 32px", WebkitFontSmoothing: "antialiased" }}>
      {/* Page header */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "1.2px", textTransform: "uppercase", color: tokens.accent, marginBottom: 8 }}>
          impact.com · Brand UI Redesign
        </div>
        <div style={{ fontSize: 28, fontWeight: 700, color: tokens.foreground, letterSpacing: "-0.4px", marginBottom: 8 }}>
          Affiliate Creator Manager
        </div>
        <div style={{ fontSize: 14, color: tokens.textSubdued, maxWidth: 560, margin: "0 auto", lineHeight: 1.6 }}>
          Three personas grounding the jobs-to-be-done redesign. Each represents a real pattern of how affiliate and creator managers operate across different brand sizes and verticals.
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, maxWidth: 1100, margin: "0 auto" }}>
        {PERSONAS.map(p => <PersonaCard key={p.name} persona={p} />)}
      </div>
    </div>
  );
}
