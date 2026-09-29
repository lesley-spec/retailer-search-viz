import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  ExternalLink,
  Globe2,
  Heart,
  Info,
  Link2,
  Tag,
  X,
} from "lucide-react";
import adidasLogo from "../../assets/products/adidas-logo.png";
import productImgMain from "../../assets/products/ultraboost-main.png";
import productImg2 from "../../assets/products/ultraboost-thumb2.png";
import productImg3 from "../../assets/products/ultraboost-thumb3.png";
import productImg4 from "../../assets/products/ultraboost-thumb4.png";
import {
  ChartCard,
  surfaceCardStyle,
  widgetTitleStyle,
  chartTokens,
} from "../components/ReportPageShell";
import {
  TvrInsightInjection,
  aiAssistedCommerceInsights,
  journeyMixPartnerInsights,
  productsCategoriesInsights,
  type TvrInsight,
  type TvrInsightAction,
} from "../components/TvrInsightInjection";
import { Button } from "../components/ui/button";
import { MeasurementShell } from "./measurements/MeasurementChrome.v3";
import {
  AIC_CATEGORIES,
  AIC_ECONOMICS,
  AIC_KPIS,
  AIC_MEDIA_MIX,
  AIC_OVERLAP,
  AIC_PARTNERS,
  AIC_PATHS,
  AIC_PRODUCTS,
  AIC_TREND,
  type CommercePartner,
  type CommercePath,
  type CommerceProduct,
  type PathStep,
  type PathStepTone,
} from "../data/aiAssistedCommerce";

type CommerceView = "overview" | "journey-mix" | "products";
type JourneyTab = "media" | "partners";
type TrendMetric = "revenue" | "conversions" | "share";

const STEP_STYLES: Record<PathStepTone, { bg: string; fg: string; dot: string }> = {
  ai: { bg: "var(--ai-background)", fg: "var(--ai-foreground)", dot: "var(--ai-accent)" },
  affiliate: {
    bg: "var(--info-bg, #DBEAFE)",
    fg: "var(--text-interactive, #0077DB)",
    dot: chartTokens.primary,
  },
  direct: {
    bg: "var(--background-dimmed)",
    fg: "var(--text-default)",
    dot: chartTokens.secondary,
  },
  purchase: {
    bg: "var(--success-bg)",
    fg: "var(--success-default)",
    dot: chartTokens.success,
  },
  paid: {
    bg: "var(--caution-bg, #FEF3C7)",
    fg: "var(--caution, #92400E)",
    dot: chartTokens.caution,
  },
  organic: {
    bg: "var(--success-bg)",
    fg: "var(--success-default)",
    dot: chartTokens.tertiary,
  },
  other: {
    bg: "var(--background-dimmed)",
    fg: "var(--text-subdued)",
    dot: "var(--chart-4)",
  },
};

const EVIDENCE_STYLE: Record<
  CommercePartner["evidence"],
  { bg: string; fg: string }
> = {
  High: { bg: "var(--success-bg)", fg: "var(--success-default)" },
  Medium: { bg: "var(--info-bg, #DBEAFE)", fg: "var(--text-interactive, #0077DB)" },
  Low: { bg: "var(--caution-bg)", fg: "var(--caution)" },
  Insufficient: { bg: "var(--background-dimmed)", fg: "var(--text-subdued)" },
};

function chartRoleColor(role: "primary" | "secondary" | "tertiary") {
  if (role === "secondary") return chartTokens.secondary;
  if (role === "tertiary") return chartTokens.tertiary;
  return chartTokens.primary;
}

function PathPill({ step }: { step: PathStep }) {
  const s = STEP_STYLES[step.tone];
  return (
    <span
      className="inline-flex items-center gap-[6px] px-[10px] h-[28px] font-['Sarabun',sans-serif] shrink-0"
      style={{
        borderRadius: "var(--radius-button)",
        background: s.bg,
        color: s.fg,
        fontSize: "var(--text-sm)",
        fontWeight: 600,
        lineHeight: 1,
      }}
    >
      <span className="size-[6px] rounded-full shrink-0" style={{ background: s.dot }} aria-hidden />
      {step.label}
    </span>
  );
}

function DeltaPill({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-[4px] h-[22px] px-[8px] font-['Sarabun',sans-serif] shrink-0"
      style={{
        borderRadius: "var(--radius-button)",
        background: chartTokens.successBg,
        color: chartTokens.success,
        fontSize: "12px",
        fontWeight: 600,
      }}
    >
      <span aria-hidden>↑</span>
      {children}
    </span>
  );
}

function EvidenceBadge({ level }: { level: CommercePartner["evidence"] }) {
  const s = EVIDENCE_STYLE[level];
  return (
    <span
      className="inline-flex h-[22px] items-center px-[8px] font-['Sarabun',sans-serif]"
      style={{
        borderRadius: "var(--radius-button)",
        background: s.bg,
        color: s.fg,
        fontSize: 11,
        fontWeight: 700,
      }}
    >
      {level}
    </span>
  );
}

function SlideoutShell({
  open,
  onClose,
  title,
  eyebrow,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Close slideout overlay"
        className="fixed inset-0 z-[200]"
        style={{ background: "color-mix(in srgb, var(--background-default) 45%, transparent)" }}
        onClick={onClose}
      />
      <aside
        className="fixed top-0 right-0 bottom-0 z-[201] flex w-full max-w-[480px] flex-col overflow-hidden bg-card"
        style={{
          borderLeft: "1px solid var(--border-default)",
          boxShadow: "var(--elevation-lg, -8px 0 32px rgba(0,0,0,0.18))",
          animation: "aicSlideIn 180ms ease-out",
        }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <style>{`@keyframes aicSlideIn { from { transform: translateX(24px); opacity: 0.7; } to { transform: translateX(0); opacity: 1; } }`}</style>
        <div
          className="flex items-start justify-between gap-[12px] px-[20px] py-[16px]"
          style={{ borderBottom: "1px solid var(--border-default)" }}
        >
          <div className="min-w-0 flex flex-col gap-[4px]">
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: 12, fontWeight: 600 }}
            >
              {eyebrow}
            </span>
            <h2
              className="m-0 font-['Sarabun',sans-serif] text-foreground"
              style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2 }}
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-[36px] items-center justify-center rounded-[var(--radius-button)] text-muted-foreground hover:bg-[color:var(--background-hover)]"
            aria-label="Close"
          >
            <X className="size-[18px]" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-[20px] py-[16px] flex flex-col gap-[16px]">
          {children}
        </div>
      </aside>
    </>
  );
}

function PathSlideout({
  path,
  onClose,
}: {
  path: CommercePath | null;
  onClose: () => void;
}) {
  if (!path) return null;
  return (
    <SlideoutShell
      open
      onClose={onClose}
      eyebrow="Path detail · sample journey"
      title={path.steps.map((s) => s.label).join(" → ")}
    >
      <div className="flex items-center gap-[10px] flex-wrap">
        <span
          className="font-['Sarabun',sans-serif] text-foreground"
          style={{ fontSize: 14, fontWeight: 700 }}
        >
          {path.share}% of AI-assisted
        </span>
        <span className="text-muted-foreground">·</span>
        <span
          className="font-['Sarabun',sans-serif] text-foreground"
          style={{ fontSize: 14, fontWeight: 700 }}
        >
          {path.revenue}
        </span>
      </div>

      <p
        className="m-0 font-['Sarabun',sans-serif] text-muted-foreground"
        style={{ fontSize: 13, lineHeight: 1.5 }}
      >
        One normalized sample from this path. Partner credit tags show who was present vs currently
        attributed — not a recommendation to change last-click rules.
      </p>

      <div className="flex flex-col gap-[8px]">
        <span className="text-foreground" style={widgetTitleStyle}>
          Partners in this sample
        </span>
        {path.sample.partners.map((p) => (
          <div
            key={p.name + p.role}
            className="flex items-start justify-between gap-[12px] p-[12px]"
            style={{
              borderRadius: "var(--radius)",
              border: "1px solid var(--border-default)",
              background: "var(--background-dimmed)",
            }}
          >
            <div className="min-w-0 flex flex-col gap-[2px]">
              <span
                className="font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: 14, fontWeight: 700 }}
              >
                {p.name}
              </span>
              <span
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: 12 }}
              >
                {p.role}
              </span>
            </div>
            <span
              className="shrink-0 inline-flex h-[22px] items-center px-[8px] font-['Sarabun',sans-serif]"
              style={{
                borderRadius: "var(--radius-button)",
                fontSize: 11,
                fontWeight: 700,
                background:
                  p.credit === "Credited"
                    ? "var(--success-bg)"
                    : p.credit === "Present only"
                      ? "var(--info-bg, #DBEAFE)"
                      : "var(--background-on-surface)",
                color:
                  p.credit === "Credited"
                    ? "var(--success-default)"
                    : p.credit === "Present only"
                      ? "var(--text-interactive)"
                      : "var(--text-subdued)",
                border: "1px solid var(--border-default)",
              }}
            >
              {p.credit}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-[8px]">
        <span className="text-foreground" style={widgetTitleStyle}>
          Timeline
        </span>
        <ol className="m-0 flex list-none flex-col gap-[0] p-0">
          {path.sample.timeline.map((step, i) => (
            <li key={step.t + step.label} className="flex gap-[12px]">
              <div className="flex w-[18px] flex-col items-center">
                <span
                  className="mt-[6px] size-[10px] rounded-full shrink-0"
                  style={{ background: STEP_STYLES[step.tone].dot }}
                />
                {i < path.sample.timeline.length - 1 && (
                  <span
                    className="w-[2px] flex-1 min-h-[28px]"
                    style={{ background: "var(--border-default)" }}
                  />
                )}
              </div>
              <div className="pb-[16px] min-w-0 flex-1">
                <div className="flex items-center gap-[8px] flex-wrap">
                  <PathPill step={{ label: step.label, tone: step.tone }} />
                  <span
                    className="font-['Sarabun',sans-serif] text-muted-foreground"
                    style={{ fontSize: 12 }}
                  >
                    {step.t}
                  </span>
                </div>
                <p
                  className="mt-[6px] mb-0 font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: 13, lineHeight: 1.45 }}
                >
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div
        className="p-[14px] flex flex-col gap-[8px]"
        style={{
          borderRadius: "var(--radius)",
          background: "var(--ai-background)",
          border: "1px solid var(--ai-border)",
        }}
      >
        <span
          className="font-['Sarabun',sans-serif]"
          style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.04em", color: "var(--ai-foreground)" }}
        >
          SUGGESTED ACTION
        </span>
        <p
          className="m-0 font-['Sarabun',sans-serif]"
          style={{ fontSize: 13, lineHeight: 1.45, color: "var(--ai-foreground)" }}
        >
          Use this path as evidence of observed AI participation. If an affiliate is Present only,
          open Partner Participation to compare presence vs credit — do not reattribute from a single
          sample.
        </p>
      </div>
    </SlideoutShell>
  );
}

function PartnerEvidenceSlideout({
  partner,
  onClose,
}: {
  partner: CommercePartner | null;
  onClose: () => void;
}) {
  if (!partner) return null;
  const rows: [string, string, string][] = [
    ["Observed presence", `${partner.present.toLocaleString()} (${partner.presencePct}%)`, "AI-assisted journeys where partner appeared"],
    ["Currently credited", `${partner.credited.toLocaleString()} (${partner.creditedSharePct}%)`, "Attributed under current last-click rules"],
    ["AI-assisted revenue", `$${partner.revK}K`, "On journeys with this partner present"],
    ["Commission paid", `$${partner.commissionK}K`, "On currently attributed conversions only"],
    ["Enrichment", `${partner.enrich.toFixed(1)}×`, "Over-representation in AI paths vs baseline"],
    ["Estimated influence", partner.estRange, partner.estRevRange === "—" ? "Not estimated for this evidence level" : `${partner.estRevRange} · modeled, not attributed`],
    ["Top product", partner.topProd, partner.topCat],
    ["Retrieval signal", partner.evidence, partner.retrieval],
    ["Brand / product match", partner.match.split("—")[0]?.trim() || partner.match, partner.match],
  ];

  return (
    <SlideoutShell
      open
      onClose={onClose}
      eyebrow="Partner evidence detail"
      title={partner.name}
    >
      <div className="flex items-center gap-[8px] flex-wrap">
        <EvidenceBadge level={partner.evidence} />
        <span
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: 12 }}
        >
          {partner.type}
        </span>
      </div>

      <p
        className="m-0 font-['Sarabun',sans-serif] text-foreground"
        style={{ fontSize: 14, lineHeight: 1.5 }}
      >
        {partner.name}{" "}
        {partner.enrich >= 2.5
          ? `over-indexes in AI-assisted journeys (${partner.enrich.toFixed(1)}× enrichment).`
          : partner.evidence === "Insufficient"
            ? "has weak AI retrieval / linkage — shown for awareness, not bonus-eligible."
            : "participates in AI-assisted journeys; compare presence vs current credit before acting."}{" "}
        Position split first / mid / last: {partner.split.join(" / ")}%.
      </p>

      <div className="flex flex-col">
        {rows.map(([label, status, notes]) => (
          <div
            key={label}
            className="flex flex-col gap-[4px] py-[10px]"
            style={{ borderBottom: "1px solid var(--border-default)" }}
          >
            <div className="flex items-start justify-between gap-[12px]">
              <span
                className="font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: 13, fontWeight: 700 }}
              >
                {label}
              </span>
              <span
                className="font-['Sarabun',sans-serif] text-foreground text-right"
                style={{ fontSize: 13, fontWeight: 700 }}
              >
                {status}
              </span>
            </div>
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: 12, lineHeight: 1.4 }}
            >
              {notes}
            </span>
          </div>
        ))}
      </div>

      <div
        className="p-[14px] flex flex-col gap-[8px]"
        style={{
          borderRadius: "var(--radius)",
          background: "var(--background-dimmed)",
          border: "1px solid var(--border-default)",
        }}
      >
        <span
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.04em" }}
        >
          SUGGESTED BRAND ACTION
        </span>
        <p
          className="m-0 font-['Sarabun',sans-serif] text-foreground"
          style={{ fontSize: 14, lineHeight: 1.45 }}
        >
          {partner.enrich >= 2.5 && partner.evidence !== "Insufficient"
            ? `Consider a GEO / content brief with ${partner.name} on ${partner.topProd}. Do not activate an AI influence bonus on Modeled ranges alone.`
            : partner.evidence === "Insufficient"
              ? `Keep monitoring ${partner.name}. Encourage retrieval telemetry before reconsidering eligibility.`
              : `Use ${partner.name} detail for investigation. Compare to enrichment leaders before changing contracts.`}
        </p>
      </div>
    </SlideoutShell>
  );
}

type OpportunityFlowId =
  | "lookalike-content"
  | "invite-review-publishers"
  | "recruit-content-partners"
  | "find-running-reviewers"
  | "geo-brief"
  | "send-geo-brief"
  | "brief-running-skus"
  | "keep-coupon-terms"
  | "compare-content-partners";

type OpportunityFlowState = {
  flow: OpportunityFlowId;
  insight: TvrInsight;
} | null;

const LOOKALIKE_CANDIDATES = [
  {
    name: "Outside Online",
    type: "Content & review",
    why: "Running + outdoor gear · 82% topic overlap with Runner's World",
    audience: "4.1M monthly",
    score: 94,
  },
  {
    name: "Competitor · Women's Running",
    type: "Content & review",
    why: "SKU match on Ultraboost / Adizero · strong AI citation rate",
    audience: "1.8M monthly",
    score: 91,
  },
  {
    name: "GearJunkie",
    type: "Content & review",
    why: "High retrieval on trail footwear · mid-funnel briefs",
    audience: "2.6M monthly",
    score: 88,
  },
  {
    name: "Believe in the Run",
    type: "Review",
    why: "Deep Ultraboost product reviews · affiliate-ready",
    audience: "920K monthly",
    score: 86,
  },
];

const RUNNING_REVIEWERS = [
  {
    name: "Men's Health Gear Lab",
    type: "Content & review",
    why: "Already co-occurs in 18% of Running Shoes AI paths",
    audience: "6.2M monthly",
    score: 93,
  },
  {
    name: "Runner's World",
    type: "Content & review",
    why: "Seed partner · 3.5× enrichment · invite lookalikes from this",
    audience: "12M monthly",
    score: 99,
  },
  {
    name: "Fleet Feet editorial",
    type: "Retail + content",
    why: "Store + review hybrid · strong Adizero Boston coverage",
    audience: "1.1M monthly",
    score: 84,
  },
];

function OpportunityFlowSlideout({
  state,
  onClose,
  onOpenPartner,
  onGoPartners,
}: {
  state: OpportunityFlowState;
  onClose: () => void;
  onOpenPartner: (id: string) => void;
  onGoPartners: () => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    setSelected([]);
    setSent(false);
    setNote("");
  }, [state?.flow, state?.insight.steerId]);

  if (!state) return null;

  const { flow, insight } = state;
  const toggle = (name: string) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    );
  };

  const isDiscover =
    flow === "lookalike-content" ||
    flow === "invite-review-publishers" ||
    flow === "recruit-content-partners" ||
    flow === "find-running-reviewers";

  const isBrief =
    flow === "geo-brief" || flow === "send-geo-brief" || flow === "brief-running-skus";

  const candidates =
    flow === "find-running-reviewers" ? RUNNING_REVIEWERS : LOOKALIKE_CANDIDATES;

  const eyebrow =
    flow === "keep-coupon-terms"
      ? "Contracting · confirm stance"
      : flow === "compare-content-partners"
        ? "Compare · enrichment leaders"
        : isBrief
          ? "Relationship · draft brief"
          : "Discover · lookalike partners";

  const title =
    flow === "keep-coupon-terms"
      ? "Keep current coupon terms"
      : flow === "compare-content-partners"
        ? "Content vs coupon partners"
        : flow === "geo-brief" || flow === "send-geo-brief"
          ? "GEO content brief"
          : flow === "brief-running-skus"
            ? "Brief running partners on top SKUs"
            : flow === "find-running-reviewers"
              ? "Find more running reviewers"
              : flow === "invite-review-publishers"
                ? "Invite similar review publishers"
                : flow === "recruit-content-partners"
                  ? "Recruit similar content partners"
                  : "Find lookalike content partners";

  return (
    <SlideoutShell open onClose={onClose} eyebrow={eyebrow} title={title}>
      <p
        className="m-0 font-['Sarabun',sans-serif] text-muted-foreground"
        style={{ fontSize: 13, lineHeight: 1.5 }}
      >
        From insight · <span style={{ fontWeight: 600, color: "var(--text-default)" }}>{insight.headline}</span>
      </p>

      {isDiscover && (
        <>
          <p
            className="m-0 font-['Sarabun',sans-serif] text-foreground"
            style={{ fontSize: 14, lineHeight: 1.5 }}
          >
            Select partners to invite or shortlist. Matches are scored on topic overlap with Runner&apos;s
            World / Hypebeast enrichment leaders — not a payout recommendation.
          </p>
          <div className="flex flex-col gap-[8px]">
            {candidates.map((c) => {
              const checked = selected.includes(c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => toggle(c.name)}
                  className="flex w-full items-start gap-[12px] p-[12px] text-left"
                  style={{
                    borderRadius: "var(--radius)",
                    border: checked
                      ? "1.5px solid var(--text-interactive, #0077DB)"
                      : "1px solid var(--border-default)",
                    background: checked
                      ? "color-mix(in srgb, var(--accent, #0077DB) 6%, var(--background-on-surface))"
                      : "var(--background-dimmed)",
                  }}
                >
                  <span
                    className="mt-[2px] inline-flex size-[18px] shrink-0 items-center justify-center rounded-[4px]"
                    style={{
                      border: "1px solid var(--border-default)",
                      background: checked ? "var(--interactive-default, #0077DB)" : "var(--background-on-surface)",
                      color: checked ? "#fff" : "transparent",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                    aria-hidden
                  >
                    ✓
                  </span>
                  <div className="min-w-0 flex-1 flex flex-col gap-[4px]">
                    <div className="flex items-center justify-between gap-[8px]">
                      <span
                        className="font-['Sarabun',sans-serif] text-foreground"
                        style={{ fontSize: 14, fontWeight: 700 }}
                      >
                        {c.name}
                      </span>
                      <span
                        className="font-['Sarabun',sans-serif] text-[color:var(--text-interactive)]"
                        style={{ fontSize: 12, fontWeight: 700 }}
                      >
                        {c.score}% match
                      </span>
                    </div>
                    <span
                      className="font-['Sarabun',sans-serif] text-muted-foreground"
                      style={{ fontSize: 12 }}
                    >
                      {c.type} · {c.audience}
                    </span>
                    <span
                      className="font-['Sarabun',sans-serif] text-foreground"
                      style={{ fontSize: 13, lineHeight: 1.4 }}
                    >
                      {c.why}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          {sent ? (
            <div
              className="p-[14px] flex flex-col gap-[6px]"
              style={{
                borderRadius: "var(--radius)",
                background: "var(--success-bg)",
                border: "1px solid var(--border-default)",
              }}
            >
              <span
                className="font-['Sarabun',sans-serif]"
                style={{ fontSize: 14, fontWeight: 700, color: "var(--success-default)" }}
              >
                Invites queued
              </span>
              <p
                className="m-0 font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: 13, lineHeight: 1.45 }}
              >
                {selected.length} partner{selected.length === 1 ? "" : "s"} added to Discover shortlist.
                Outreach drafts open in Partner Intelligence (prototype).
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-[8px] mt-auto">
              <Button
                className="h-[36px] rounded-button px-[14px]"
                disabled={selected.length === 0}
                onClick={() => setSent(true)}
              >
                Invite selected ({selected.length})
              </Button>
              <Button
                variant="secondary"
                className="h-[36px] rounded-button px-[14px]"
                onClick={() => {
                  setSelected(candidates.map((c) => c.name));
                }}
              >
                Select all
              </Button>
            </div>
          )}
        </>
      )}

      {isBrief && (
        <>
          <div
            className="p-[12px] flex flex-col gap-[6px]"
            style={{
              borderRadius: "var(--radius)",
              background: "var(--background-dimmed)",
              border: "1px solid var(--border-default)",
            }}
          >
            <span className="text-foreground" style={widgetTitleStyle}>
              Recipients
            </span>
            <span
              className="font-['Sarabun',sans-serif] text-foreground"
              style={{ fontSize: 14 }}
            >
              {flow === "brief-running-skus"
                ? "Runner's World · Men's Health · Believe in the Run"
                : "Runner's World · Hypebeast"}
            </span>
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: 12 }}
            >
              {flow === "brief-running-skus"
                ? "Focus SKUs: Ultraboost 5 · Adizero Boston 12"
                : "Focus: AI-citable product pages + retrieval-friendly FAQs"}
            </span>
          </div>
          <label className="flex flex-col gap-[6px]">
            <span className="text-foreground" style={widgetTitleStyle}>
              Brief notes
            </span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={5}
              placeholder={
                flow === "brief-running-skus"
                  ? "Ask partners to cover Ultraboost 5 and Adizero Boston 12 with structured specs AI assistants can cite…"
                  : "Ask partners to publish GEO-ready reviews (clear product names, specs, FAQs) that AI crawlers can retrieve…"
              }
              className="w-full resize-y rounded-[var(--radius)] px-[12px] py-[10px] font-['Sarabun',sans-serif] text-foreground"
              style={{
                fontSize: 14,
                lineHeight: 1.45,
                border: "1px solid var(--border-default)",
                background: "var(--background-on-surface)",
              }}
            />
          </label>
          {sent ? (
            <div
              className="p-[14px] flex flex-col gap-[6px]"
              style={{
                borderRadius: "var(--radius)",
                background: "var(--success-bg)",
                border: "1px solid var(--border-default)",
              }}
            >
              <span
                className="font-['Sarabun',sans-serif]"
                style={{ fontSize: 14, fontWeight: 700, color: "var(--success-default)" }}
              >
                Brief drafted
              </span>
              <p
                className="m-0 font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: 13, lineHeight: 1.45 }}
              >
                Message saved as a draft in Partner Messages. No contract or payout change was made.
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-[8px]">
              <Button className="h-[36px] rounded-button px-[14px]" onClick={() => setSent(true)}>
                Send draft brief
              </Button>
              <Button
                variant="secondary"
                className="h-[36px] rounded-button px-[14px]"
                onClick={() => onOpenPartner("rw")}
              >
                Preview Runner&apos;s World
              </Button>
            </div>
          )}
        </>
      )}

      {flow === "keep-coupon-terms" && (
        <>
          <p
            className="m-0 font-['Sarabun',sans-serif] text-foreground"
            style={{ fontSize: 14, lineHeight: 1.5 }}
          >
            RetailMeNot and Rakuten show ~1.0× AI enrichment with Insufficient evidence. Keeping current
            coupon / loyalty terms avoids over-paying on last-click while you invest in content partners
            that over-index in AI journeys.
          </p>
          <div className="flex flex-col gap-[8px]">
            {[
              ["RetailMeNot", "Credited heavy · enrich 1.0× · Insufficient"],
              ["Rakuten", "Credited heavy · enrich 1.0× · Insufficient"],
            ].map(([name, detail]) => (
              <div
                key={name}
                className="flex items-center justify-between gap-[12px] p-[12px]"
                style={{
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--border-default)",
                  background: "var(--background-dimmed)",
                }}
              >
                <div className="flex flex-col gap-[2px]">
                  <span
                    className="font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 14, fontWeight: 700 }}
                  >
                    {name}
                  </span>
                  <span
                    className="font-['Sarabun',sans-serif] text-muted-foreground"
                    style={{ fontSize: 12 }}
                  >
                    {detail}
                  </span>
                </div>
                <span
                  className="shrink-0 inline-flex h-[22px] items-center px-[8px] font-['Sarabun',sans-serif]"
                  style={{
                    borderRadius: "var(--radius-button)",
                    fontSize: 11,
                    fontWeight: 700,
                    background: "var(--background-on-surface)",
                    border: "1px solid var(--border-default)",
                    color: "var(--text-subdued)",
                  }}
                >
                  No change
                </span>
              </div>
            ))}
          </div>
          {sent ? (
            <div
              className="p-[14px]"
              style={{
                borderRadius: "var(--radius)",
                background: "var(--success-bg)",
                border: "1px solid var(--border-default)",
              }}
            >
              <p
                className="m-0 font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: 13, lineHeight: 1.45 }}
              >
                Stance logged: keep coupon terms. Steer marked complete for this period.
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-[8px]">
              <Button className="h-[36px] rounded-button px-[14px]" onClick={() => setSent(true)}>
                Confirm keep terms
              </Button>
              <Button
                variant="secondary"
                className="h-[36px] rounded-button px-[14px]"
                onClick={onGoPartners}
              >
                Review partners table
              </Button>
            </div>
          )}
        </>
      )}

      {flow === "compare-content-partners" && (
        <>
          <p
            className="m-0 font-['Sarabun',sans-serif] text-foreground"
            style={{ fontSize: 14, lineHeight: 1.5 }}
          >
            Side-by-side enrichment: content partners over-index in AI paths; coupon partners take
            credited share without AI signal. Use this before any bonus discussion.
          </p>
          <div className="flex flex-col gap-[8px]">
            {[
              {
                name: "Runner's World",
                enrich: "3.5×",
                role: "Content · High evidence",
                tone: "good" as const,
              },
              {
                name: "Hypebeast",
                enrich: "2.9×",
                role: "Content · Medium evidence",
                tone: "good" as const,
              },
              {
                name: "RetailMeNot",
                enrich: "1.0×",
                role: "Coupon · Insufficient",
                tone: "warn" as const,
              },
              {
                name: "Rakuten",
                enrich: "1.0×",
                role: "Loyalty · Insufficient",
                tone: "warn" as const,
              },
            ].map((row) => (
              <button
                key={row.name}
                type="button"
                onClick={() => {
                  const id =
                    row.name === "Runner's World"
                      ? "rw"
                      : row.name === "Hypebeast"
                        ? "hb"
                        : row.name === "RetailMeNot"
                          ? "rmn"
                          : "rak";
                  onOpenPartner(id);
                }}
                className="flex w-full items-center justify-between gap-[12px] p-[12px] text-left"
                style={{
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--border-default)",
                  background: "var(--background-dimmed)",
                }}
              >
                <div className="flex flex-col gap-[2px]">
                  <span
                    className="font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 14, fontWeight: 700 }}
                  >
                    {row.name}
                  </span>
                  <span
                    className="font-['Sarabun',sans-serif] text-muted-foreground"
                    style={{ fontSize: 12 }}
                  >
                    {row.role}
                  </span>
                </div>
                <span
                  className="font-['Sarabun',sans-serif]"
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color:
                      row.tone === "good"
                        ? "var(--success-default)"
                        : "var(--caution, #92400E)",
                  }}
                >
                  {row.enrich}
                </span>
              </button>
            ))}
          </div>
          <Button className="h-[36px] rounded-button px-[14px] self-start" onClick={onGoPartners}>
            Open full partners table
          </Button>
        </>
      )}
    </SlideoutShell>
  );
}

function ProductSlideout({
  product,
  products,
  onClose,
  onOpenPartner,
  onSelectProduct,
}: {
  product: CommerceProduct | null;
  products: CommerceProduct[];
  onClose: () => void;
  onOpenPartner: (name: string) => void;
  onSelectProduct: (p: CommerceProduct) => void;
}) {
  const [tab, setTab] = useState<"details" | "ad-code" | "link">("details");
  const [thumb, setThumb] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setTab("details");
    setThumb(0);
    setSaved(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;

  const idx = products.findIndex((p) => p.id === product.id);
  const prev = idx > 0 ? products[idx - 1] : null;
  const next = idx >= 0 && idx < products.length - 1 ? products[idx + 1] : null;
  const thumbs = [productImgMain, productImg2, productImg3, productImg4];
  const price = product.aov.replace(/^\$/, "");
  const marketplaceMetrics = [
    { label: "Est Payout", value: `$${(Number(product.aov.replace(/[^0-9.]/g, "")) * 0.015 || 2.5).toFixed(2)}` },
    { label: "Payout", value: "1.50%" },
    { label: "EPC", value: "$0.06" },
    { label: "Conversion Rate", value: "0.50%" },
  ];
  const aiMetrics = [
    { label: "AI revenue", value: product.aiRev },
    { label: "AI conv.", value: product.aiConv.toLocaleString() },
    { label: "Share", value: `${product.share}%` },
    { label: "AOV", value: product.aov },
  ];
  const detailRows: {
    label: string;
    value: ReactNode;
  }[] = [
    {
      label: "Availability",
      value: (
        <span className="inline-flex items-center gap-[6px]">
          <span className="size-[8px] rounded-full" style={{ background: "var(--success-default)" }} />
          In Stock
        </span>
      ),
    },
    { label: "Last Updated", value: "Jan 31, 2026" },
    {
      label: "Category",
      value: (
        <span className="text-[color:var(--text-interactive)]">{product.category}</span>
      ),
    },
    {
      label: "Program",
      value: (
        <span className="text-[color:var(--text-interactive)]">Adidas Performance</span>
      ),
    },
    {
      label: "Catalog",
      value: (
        <span className="text-[color:var(--text-interactive)]">AI-Assisted Commerce</span>
      ),
    },
    {
      label: "Top partner",
      value: (
        <button
          type="button"
          onClick={() => onOpenPartner(product.topPartner)}
          className="text-[color:var(--text-interactive)] hover:underline text-left"
        >
          {product.topPartner}
        </button>
      ),
    },
    { label: "Manufacturer", value: <span className="text-[color:var(--text-interactive)]">adidas</span> },
    { label: "SKU", value: `AD-${product.id.toUpperCase()}-2026` },
    {
      label: "Landing Page",
      value: (
        <a
          href={`https://www.adidas.com/us/${product.id}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-[4px] text-[color:var(--text-interactive)] hover:underline"
        >
          adidas.com/…/{product.id}
          <ExternalLink className="size-[12px]" aria-hidden />
        </a>
      ),
    },
    {
      label: "Labels",
      value: (
        <div className="flex flex-wrap gap-[4px]">
          {[product.category, "Sneaker", "AI-assisted"].map((label) => (
            <span
              key={label}
              className="inline-flex h-[24px] items-center px-[12px] font-['Sarabun',sans-serif]"
              style={{
                borderRadius: "var(--radius-button)",
                background: "var(--background-dimmed)",
                fontSize: 12,
                color: "var(--text-default)",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      ),
    },
    { label: "EAN Number", value: `40593-${product.id.toUpperCase()}-01` },
  ];

  return (
    <>
      <button
        type="button"
        aria-label="Close product slideout"
        className="fixed inset-0 z-[200]"
        style={{ background: "color-mix(in srgb, var(--background-default) 45%, transparent)" }}
        onClick={onClose}
      />
      <aside
        className="fixed top-0 right-0 bottom-0 z-[201] flex w-full max-w-[min(1120px,96vw)] flex-col overflow-hidden bg-card"
        style={{
          borderLeft: "1px solid var(--border-default)",
          boxShadow: "var(--elevation-lg, -8px 0 32px rgba(0,0,0,0.18))",
          animation: "aicSlideIn 180ms ease-out",
          borderTopLeftRadius: 8,
          borderBottomLeftRadius: 8,
        }}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
      >
        <style>{`@keyframes aicSlideIn { from { transform: translateX(24px); opacity: 0.7; } to { transform: translateX(0); opacity: 1; } }`}</style>

        {/* Top bar — Figma Marketplace product slideout */}
        <div className="flex items-center justify-between px-[20px] py-[12px] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-[36px] items-center justify-center rounded-[var(--radius-button)] text-muted-foreground hover:bg-[color:var(--background-hover)]"
            aria-label="Close"
          >
            <X className="size-[18px]" />
          </button>
          <div className="flex items-center gap-[4px]">
            <button
              type="button"
              disabled={!prev}
              onClick={() => prev && onSelectProduct(prev)}
              className="inline-flex size-[36px] items-center justify-center rounded-[var(--radius-button)] text-muted-foreground hover:bg-[color:var(--background-hover)] disabled:opacity-30"
              aria-label="Previous product"
            >
              <ChevronLeft className="size-[18px]" />
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && onSelectProduct(next)}
              className="inline-flex size-[36px] items-center justify-center rounded-[var(--radius-button)] text-muted-foreground hover:bg-[color:var(--background-hover)] disabled:opacity-30"
              aria-label="Next product"
            >
              <ChevronRight className="size-[18px]" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-[24px] pb-[28px]">
          <div className="flex flex-col gap-[24px] lg:flex-row lg:gap-[28px]">
            {/* Image gallery */}
            <div className="flex w-full flex-col gap-[12px] lg:w-[52%] lg:min-w-0">
              <div
                className="relative flex aspect-[605/520] w-full items-center justify-center overflow-hidden rounded-[8px]"
                style={{
                  background: "var(--background-dimmed)",
                  border: "1px solid var(--border-default)",
                }}
              >
                <img
                  src={thumbs[thumb] ?? productImgMain}
                  alt={product.name}
                  className="max-h-[85%] max-w-[90%] object-contain"
                />
                <button
                  type="button"
                  onClick={() => setSaved((v) => !v)}
                  className="absolute top-[12px] right-[12px] inline-flex size-[32px] items-center justify-center rounded-full"
                  style={{
                    background: "var(--background-on-surface)",
                    color: saved ? "var(--error-default)" : "var(--text-subdued)",
                    border: "1px solid var(--border-default)",
                  }}
                  aria-label={saved ? "Remove from wishlist" : "Save product"}
                  aria-pressed={saved}
                >
                  <Heart className="size-[16px]" fill={saved ? "currentColor" : "none"} />
                </button>
              </div>
              <div className="flex gap-[10px] overflow-x-auto">
                {thumbs.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setThumb(i)}
                    className="relative size-[64px] shrink-0 overflow-hidden rounded-[8px]"
                    style={{
                      border:
                        thumb === i
                          ? "1.5px solid var(--text-default)"
                          : "1px solid var(--border-default)",
                      background: "var(--background-dimmed)",
                    }}
                    aria-label={`Product image ${i + 1}`}
                    aria-pressed={thumb === i}
                  >
                    <img src={src} alt="" className="size-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product info */}
            <div className="flex min-w-0 flex-1 flex-col gap-[16px]">
              <div className="flex flex-col gap-[8px]">
                <div className="flex flex-wrap items-center justify-between gap-[8px]">
                  <button
                    type="button"
                    className="inline-flex items-center gap-[8px] font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 14 }}
                  >
                    <img
                      src={adidasLogo}
                      alt=""
                      className="size-[24px] rounded-[8px] object-contain bg-white"
                    />
                    Visit the Adidas Store
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-[4px] font-['Sarabun',sans-serif] text-muted-foreground"
                    style={{ fontSize: 14 }}
                  >
                    Share Product Info
                    <Link2 className="size-[16px]" aria-hidden />
                  </button>
                </div>
                <h2
                  className="m-0 font-['Sarabun',sans-serif] text-foreground capitalize"
                  style={{ fontSize: 24, fontWeight: 700, lineHeight: "33px" }}
                >
                  {product.name}
                </h2>
                <p
                  className="m-0 font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: 18, lineHeight: "23px" }}
                >
                  ${price.includes(".") ? price : `${price}.00`}
                </p>
                <p
                  className="m-0 font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: 12 }}
                >
                  {product.aiConv >= 1000 ? "1k+" : `${product.aiConv}+`} sold in the last 28 days
                </p>
              </div>

              <button
                type="button"
                className="inline-flex h-[40px] w-full items-center justify-center font-['Sarabun',sans-serif] text-white"
                style={{
                  borderRadius: "var(--radius-button)",
                  background: "var(--interactive-default, #1d66de)",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                Apply to Brand
              </button>

              <div
                className="inline-flex w-full gap-[4px] p-[4px]"
                style={{
                  borderRadius: "var(--radius-button)",
                  background: "var(--background-dimmed)",
                }}
                role="tablist"
                aria-label="Product sections"
              >
                {(
                  [
                    ["details", "Details"],
                    ["ad-code", "Ad Code"],
                    ["link", "Link"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={tab === id}
                    onClick={() => setTab(id)}
                    className="flex-1 h-[32px] font-['Sarabun',sans-serif]"
                    style={{
                      borderRadius: "var(--radius-button)",
                      background: tab === id ? "var(--background-on-surface)" : "transparent",
                      color: "var(--text-default)",
                      fontSize: 14,
                      fontWeight: 600,
                      boxShadow:
                        tab === id ? "var(--elevation-sm, 0 1px 2px rgba(0,0,0,0.08))" : "none",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {tab === "details" && (
                <>
                  <div className="grid grid-cols-2 gap-x-[16px] gap-y-[14px] sm:grid-cols-4">
                    {marketplaceMetrics.map((m) => (
                      <div key={m.label} className="flex flex-col gap-[2px]">
                        <span
                          className="font-['Sarabun',sans-serif] text-muted-foreground"
                          style={{ fontSize: 12 }}
                        >
                          {m.label}
                        </span>
                        <span
                          className="font-['Sarabun',sans-serif] text-foreground"
                          style={{ fontSize: 14, fontWeight: 700 }}
                        >
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div
                    className="grid grid-cols-2 gap-x-[16px] gap-y-[14px] sm:grid-cols-4 pt-[12px]"
                    style={{ borderTop: "1px solid var(--border-default)" }}
                  >
                    {aiMetrics.map((m) => (
                      <div key={m.label} className="flex flex-col gap-[2px]">
                        <span
                          className="font-['Sarabun',sans-serif] text-muted-foreground"
                          style={{ fontSize: 12 }}
                        >
                          {m.label}
                        </span>
                        <span
                          className="font-['Sarabun',sans-serif] text-foreground"
                          style={{ fontSize: 14, fontWeight: 700 }}
                        >
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div
                    className="flex flex-col gap-[16px] pt-[16px]"
                    style={{ borderTop: "1px solid var(--border-default)" }}
                  >
                    {detailRows.map((row) => (
                      <div key={row.label} className="flex gap-[16px] items-start">
                        <span
                          className="w-[112px] shrink-0 font-['Sarabun',sans-serif] text-foreground"
                          style={{ fontSize: 16, fontWeight: 700, lineHeight: "24px" }}
                        >
                          {row.label}
                        </span>
                        <div
                          className="min-w-0 flex-1 font-['Sarabun',sans-serif] text-foreground"
                          style={{ fontSize: 14, lineHeight: "24px" }}
                        >
                          {row.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {tab === "ad-code" && (
                <div
                  className="rounded-[8px] p-[16px] font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{
                    border: "1px solid var(--border-default)",
                    background: "var(--background-dimmed)",
                    fontSize: 13,
                    lineHeight: 1.5,
                  }}
                >
                  Ad code for <strong className="text-foreground">{product.name}</strong> will appear
                  here after you apply to brand. Tracking parameters use the AI-assisted catalog
                  SKU <code className="text-foreground">AD-{product.id.toUpperCase()}-2026</code>.
                </div>
              )}

              {tab === "link" && (
                <div
                  className="rounded-[8px] p-[16px] flex flex-col gap-[10px]"
                  style={{
                    border: "1px solid var(--border-default)",
                    background: "var(--background-dimmed)",
                  }}
                >
                  <span
                    className="font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 14, fontWeight: 700 }}
                  >
                    Tracking link
                  </span>
                  <code
                    className="break-all font-['Roboto_Mono',monospace] text-muted-foreground"
                    style={{ fontSize: 12, lineHeight: 1.5 }}
                  >
                    {`https://go.impact.com/adidas/${product.id}?subId1=ai-assisted`}
                  </code>
                  <button
                    type="button"
                    className="self-start inline-flex h-[32px] items-center px-[14px] font-['Sarabun',sans-serif] text-white"
                    style={{
                      borderRadius: "var(--radius-button)",
                      background: "var(--interactive-default, #1d66de)",
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                    onClick={() => {
                      void navigator.clipboard?.writeText(
                        `https://go.impact.com/adidas/${product.id}?subId1=ai-assisted`,
                      );
                    }}
                  >
                    Copy link
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function PathsTable({
  onSelect,
  compact,
}: {
  onSelect: (path: CommercePath) => void;
  compact?: boolean;
}) {
  const maxShare = Math.max(...AIC_PATHS.map((p) => p.share));
  return (
    <div className="flex flex-col">
      {!compact && (
        <div
          className="flex items-center gap-[16px] py-[8px] px-[4px]"
          style={{ borderBottom: "1px solid var(--border-default)" }}
        >
          <span
            className="flex-[1.4] font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: 12, fontWeight: 700 }}
          >
            Path
          </span>
          <span
            className="w-[220px] font-['Sarabun',sans-serif] text-muted-foreground text-right"
            style={{ fontSize: 12, fontWeight: 700 }}
          >
            Share · Revenue
          </span>
        </div>
      )}
      {AIC_PATHS.map((row) => (
        <button
          key={row.id}
          type="button"
          onClick={() => onSelect(row)}
          className="flex items-center gap-[16px] py-[12px] w-full text-left hover:bg-[color:var(--background-hover)] transition-colors px-[4px] -mx-[4px] rounded-[var(--radius)]"
          style={{ borderBottom: "1px solid var(--border-default)" }}
        >
          <div className="flex items-center gap-[6px] flex-wrap min-w-0 flex-[1.4]">
            {row.steps.map((step, i) => (
              <span key={`${step.label}-${i}`} className="inline-flex items-center gap-[6px]">
                {i > 0 && (
                  <span className="text-muted-foreground" aria-hidden>
                    →
                  </span>
                )}
                <PathPill step={step} />
              </span>
            ))}
          </div>
          <div className="flex items-center gap-[12px] shrink-0 w-[220px]">
            <div
              className="flex-1 h-[8px] overflow-hidden"
              style={{
                background: "var(--background-dimmed)",
                borderRadius: "var(--radius-button)",
              }}
            >
              <div
                className="h-full"
                style={{
                  width: `${(row.share / maxShare) * 100}%`,
                  background: row.muted ? chartTokens.tertiary : chartTokens.primary,
                  borderRadius: "var(--radius-button)",
                }}
              />
            </div>
            <span
              className="font-['Sarabun',sans-serif] text-foreground w-[36px] text-right"
              style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}
            >
              {row.share}%
            </span>
            <span
              className="font-['Sarabun',sans-serif] text-foreground w-[52px] text-right"
              style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}
            >
              {row.revenue}
            </span>
            <ChevronRight className="size-[14px] text-muted-foreground" aria-hidden />
          </div>
        </button>
      ))}
    </div>
  );
}

function OverviewBody({
  onOpenJourneyMix,
  onOpenPath,
}: {
  onOpenJourneyMix: () => void;
  onOpenPath: (path: CommercePath) => void;
}) {
  const [selectedMetric, setSelectedMetric] = useState<(typeof AIC_KPIS)[number]["id"]>("revenue");
  const [trendMetric, setTrendMetric] = useState<TrendMetric>("revenue");
  const trend = AIC_TREND[trendMetric];

  return (
    <>
      <div className="flex gap-[12px] w-full flex-wrap">
        {AIC_KPIS.map((metric) => {
          const selected = selectedMetric === metric.id;
          const Icon =
            metric.id === "revenue"
              ? DollarSign
              : metric.id === "conversions"
                ? CheckCircle2
                : metric.id === "share"
                  ? BarChart3
                  : Tag;
          return (
            <button
              key={metric.id}
              type="button"
              onClick={() => {
                setSelectedMetric(metric.id);
                if (metric.id !== "aov") setTrendMetric(metric.id);
              }}
              className="flex-1 min-w-[200px] text-left p-[16px] flex flex-col gap-[8px] relative"
              style={{
                ...surfaceCardStyle,
                border: selected
                  ? "1.5px solid var(--text-interactive, #0077DB)"
                  : "1px solid var(--border-default)",
              }}
              aria-pressed={selected}
            >
              {selected && (
                <span
                  className="absolute top-[12px] right-[12px] size-[10px] rounded-full"
                  style={{ background: "var(--text-interactive, #0077DB)" }}
                />
              )}
              <div className="flex items-center gap-[8px] pr-[16px]">
                <Icon className="size-[16px] text-muted-foreground" aria-hidden />
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}
                >
                  {metric.label}
                </span>
              </div>
              <span
                className="font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em" }}
              >
                {metric.value}
              </span>
              <div className="flex items-center gap-[8px] flex-wrap">
                <DeltaPill>{metric.delta}</DeltaPill>
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: 12 }}
                >
                  {metric.deltaSuffix}
                </span>
              </div>
              <span
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: 12, lineHeight: 1.35 }}
              >
                {metric.helper}
              </span>
            </button>
          );
        })}
      </div>

      <p
        className="flex items-start gap-[8px] w-full font-['Sarabun',sans-serif] text-muted-foreground"
        style={{ fontSize: "var(--text-sm)", lineHeight: 1.5 }}
      >
        <Info className="size-[14px] shrink-0 mt-[2px]" aria-hidden />
        <span>
          Methodology AIC v0.1 · Complete data · Partner estimates available when evidence is High /
          Medium. Modeled ranges are directional — not attributed payouts.
        </span>
      </p>

      <div className="flex gap-[12px] w-full flex-col xl:flex-row">
        <div className="flex-[2] min-w-0 p-[20px] flex flex-col gap-[14px]" style={surfaceCardStyle}>
          <div className="flex items-start justify-between gap-[12px] flex-wrap">
            <div className="flex flex-col gap-[8px] min-w-0">
              <span className="text-foreground" style={widgetTitleStyle}>
                {trend.title}
              </span>
              <div className="flex items-center gap-[8px] flex-wrap">
                <span
                  className="font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: 22, fontWeight: 700 }}
                >
                  {trend.value}
                </span>
                <DeltaPill>{trend.delta}</DeltaPill>
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: 12 }}
                >
                  {trend.prior}
                </span>
              </div>
            </div>
            <div
              className="inline-flex p-[3px]"
              style={{
                borderRadius: "var(--radius-button)",
                background: "var(--background-dimmed)",
                border: "1px solid var(--border-default)",
              }}
              role="tablist"
            >
              {(
                [
                  ["revenue", "Revenue"],
                  ["conversions", "Conversions"],
                  ["share", "Share"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={trendMetric === id}
                  onClick={() => {
                    setTrendMetric(id);
                    setSelectedMetric(id);
                  }}
                  className="h-[28px] px-[10px] font-['Sarabun',sans-serif]"
                  style={{
                    borderRadius: "calc(var(--radius-button) - 2px)",
                    background: trendMetric === id ? "var(--background-on-surface)" : "transparent",
                    color: trendMetric === id ? "var(--text-default)" : "var(--text-subdued)",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={[...trend.data]} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="aicTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={chartTokens.primary} stopOpacity={0.18} />
                  <stop offset="100%" stopColor={chartTokens.primary} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray={chartTokens.gridDash}
                stroke={chartTokens.gridStroke}
                vertical={false}
              />
              <XAxis
                dataKey="week"
                tick={chartTokens.axisTick}
                axisLine={chartTokens.axisLine}
                tickLine={false}
              />
              <YAxis
                tick={chartTokens.axisTick}
                axisLine={false}
                tickLine={false}
                tickFormatter={trend.format}
              />
              <Tooltip
                contentStyle={chartTokens.tooltipStyle}
                labelStyle={chartTokens.tooltipLabelStyle}
                itemStyle={chartTokens.tooltipItemStyle}
                formatter={(value: number, name: string) => [
                  trend.format(value),
                  name === "current" ? "This period" : "Prior period",
                ]}
              />
              <Area
                type="monotone"
                dataKey="current"
                stroke="none"
                fill="url(#aicTrendFill)"
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="prior"
                name="prior"
                stroke={chartTokens.secondary}
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="current"
                name="current"
                stroke={chartTokens.primary}
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: chartTokens.primary, strokeWidth: 0 }}
              />
            </ComposedChart>
          </ResponsiveContainer>

          <div className="flex items-center gap-[16px]">
            <span
              className="inline-flex items-center gap-[6px] font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: 12 }}
            >
              <span
                className="w-[16px] h-[2px] rounded-full"
                style={{ background: chartTokens.primary }}
              />
              This period · primary
            </span>
            <span
              className="inline-flex items-center gap-[6px] font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: 12 }}
            >
              <span
                className="w-[16px] h-0 border-t-[2px] border-dashed"
                style={{ borderColor: chartTokens.secondary }}
              />
              Prior · secondary reference
            </span>
          </div>
        </div>

        <div className="flex-1 min-w-[280px] p-[20px] flex flex-col gap-[14px]" style={surfaceCardStyle}>
          <div className="flex flex-col gap-[4px]">
            <span className="text-foreground" style={widgetTitleStyle}>
              AI + Affiliate overlap
            </span>
            <p
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-sm)", lineHeight: 1.4 }}
            >
              Mutually exclusive split of AI-assisted revenue.
            </p>
          </div>
          <div
            className="flex w-full h-[14px] overflow-hidden"
            style={{ borderRadius: "var(--radius-button)" }}
          >
            <div style={{ width: "61%", background: chartTokens.primary }} />
            <div style={{ width: "39%", background: chartTokens.secondary }} />
          </div>
          {AIC_OVERLAP.map((seg) => (
            <div key={seg.id} className="flex items-center gap-[10px] py-[6px]">
              <span
                className="size-[10px] rounded-[2px] shrink-0"
                style={{
                  background: seg.id === "with-affiliate" ? chartTokens.primary : chartTokens.secondary,
                }}
              />
              <span className="flex-1 min-w-0 flex flex-col gap-[2px]">
                <span
                  className="font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}
                >
                  {seg.label}
                </span>
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: 12 }}
                >
                  {seg.detail}
                </span>
              </span>
              <span
                className="font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: "var(--text-sm)", fontWeight: 700 }}
              >
                {seg.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full p-[20px] flex flex-col gap-[16px]" style={surfaceCardStyle}>
        <div className="flex flex-col gap-[6px]">
          <span className="text-foreground" style={widgetTitleStyle}>
            Affiliate economics in AI-assisted journeys
          </span>
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-sm)", lineHeight: 1.5, maxWidth: 920 }}
          >
            Existing affiliate participation and payouts within AI-assisted journeys. These do not
            assign commission to the AI touchpoint.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[12px]">
          {AIC_ECONOMICS.map((item, i) => (
            <div
              key={item.label}
              className="flex flex-col gap-[8px] p-[14px]"
              style={{
                borderRadius: "var(--radius)",
                border: "1px solid var(--border-default)",
                background: "var(--background-dimmed)",
              }}
            >
              <div className="flex items-center gap-[8px]">
                {i === 0 ? (
                  <Globe2 className="size-[16px]" style={{ color: chartTokens.primary }} />
                ) : i === 1 ? (
                  <CheckCircle2 className="size-[16px]" style={{ color: chartTokens.secondary }} />
                ) : i === 2 ? (
                  <Tag className="size-[16px]" style={{ color: chartTokens.tertiary }} />
                ) : (
                  <DollarSign className="size-[16px]" style={{ color: chartTokens.primary }} />
                )}
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: 12, fontWeight: 600 }}
                >
                  {item.label}
                </span>
              </div>
              <span
                className="font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: 24, fontWeight: 700 }}
              >
                {item.value}
              </span>
              <span
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: 12 }}
              >
                {item.caption}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ChartCard
        title="Most common AI-assisted paths"
        actions={
          <button
            type="button"
            onClick={onOpenJourneyMix}
            className="font-['Sarabun',sans-serif] text-[color:var(--text-interactive)] hover:underline"
            style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}
          >
            Open Journey Mix ›
          </button>
        }
      >
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground mb-[14px]"
          style={{ fontSize: "var(--text-sm)", lineHeight: 1.4 }}
        >
          Normalized media sequences before conversion. Click a path to inspect a sample journey.
        </p>
        <PathsTable onSelect={onOpenPath} />
      </ChartCard>
    </>
  );
}

function JourneyMixBody({
  tab,
  onTab,
  onOpenPath,
  onOpenPartner,
}: {
  tab: JourneyTab;
  onTab: (t: JourneyTab) => void;
  onOpenPath: (path: CommercePath) => void;
  onOpenPartner: (p: CommercePartner) => void;
}) {
  return (
    <>
      <div
        className="inline-flex p-[3px] self-start"
        style={{
          borderRadius: "var(--radius-button)",
          background: "var(--background-dimmed)",
          border: "1px solid var(--border-default)",
        }}
        role="tablist"
        aria-label="Journey Mix sections"
      >
        {(
          [
            ["media", "Media & paths"],
            ["partners", "Partners"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => onTab(id)}
            className="h-[32px] px-[14px] font-['Sarabun',sans-serif]"
            style={{
              borderRadius: "calc(var(--radius-button) - 2px)",
              background: tab === id ? "var(--background-on-surface)" : "transparent",
              color: tab === id ? "var(--text-default)" : "var(--text-subdued)",
              fontSize: 13,
              fontWeight: 600,
              boxShadow: tab === id ? "var(--elevation-sm, 0 1px 2px rgba(0,0,0,0.06))" : "none",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "media" && (
        <>
          <div className="flex gap-[12px] w-full flex-col xl:flex-row">
            <ChartCard title="Media composition in AI-assisted journeys">
              <p
                className="font-['Sarabun',sans-serif] text-muted-foreground mb-[12px]"
                style={{ fontSize: 13, lineHeight: 1.4 }}
              >
                Share of touchpoints across AI-assisted conversions. Colors follow Styleguide V2
                primary / secondary / tertiary.
              </p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={AIC_MEDIA_MIX} layout="vertical" margin={{ left: 8, right: 16 }}>
                  <CartesianGrid
                    strokeDasharray={chartTokens.gridDash}
                    stroke={chartTokens.gridStroke}
                    horizontal={false}
                  />
                  <XAxis type="number" tick={chartTokens.axisTick} unit="%" />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={88}
                    tick={chartTokens.axisTick}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={chartTokens.tooltipStyle}
                    formatter={(v: number) => [`${v}%`, "Share"]}
                  />
                  <Bar dataKey="share" radius={[0, 4, 4, 0]} maxBarSize={22}>
                    {AIC_MEDIA_MIX.map((m) => (
                      <Cell key={m.name} fill={chartRoleColor(m.role)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-[8px] flex flex-wrap gap-[12px]">
                {(
                  [
                    ["Primary", chartTokens.primary],
                    ["Secondary", chartTokens.secondary],
                    ["Tertiary", chartTokens.tertiary],
                  ] as const
                ).map(([label, color]) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-[6px] font-['Sarabun',sans-serif] text-muted-foreground"
                    style={{ fontSize: 12 }}
                  >
                    <span className="size-[8px] rounded-[2px]" style={{ background: color }} />
                    {label}
                  </span>
                ))}
              </div>
            </ChartCard>
            <div className="flex-1 min-w-[280px] p-[20px] flex flex-col gap-[10px]" style={surfaceCardStyle}>
              <span className="text-foreground" style={widgetTitleStyle}>
                Anomaly flags
              </span>
              <div
                className="p-[12px] flex flex-col gap-[6px]"
                style={{
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--caution-border, #FCD34D)",
                  background: "var(--caution-bg)",
                }}
              >
                <span
                  className="font-['Sarabun',sans-serif]"
                  style={{ fontSize: 13, fontWeight: 700, color: "var(--caution)" }}
                >
                  AI → Direct is the largest path (29%)
                </span>
                <p
                  className="m-0 font-['Sarabun',sans-serif]"
                  style={{ fontSize: 12, lineHeight: 1.45, color: "var(--caution)" }}
                >
                  No affiliate in the modal path — $720K may be unpaid partner influence. Open path
                  detail, then compare Partners tab enrichment.
                </p>
              </div>
              <div
                className="p-[12px] flex flex-col gap-[6px]"
                style={{
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--info-border, #BFDBFE)",
                  background: "var(--info-bg, #DBEAFE)",
                }}
              >
                <span
                  className="font-['Sarabun',sans-serif]"
                  style={{ fontSize: 13, fontWeight: 700, color: "var(--text-interactive)" }}
                >
                  AI → Affiliate is #2 (24% · $610K)
                </span>
                <p
                  className="m-0 font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: 12, lineHeight: 1.45 }}
                >
                  Strong co-occurrence — good place to brief enrichment leaders without changing
                  attribution.
                </p>
              </div>
            </div>
          </div>

          <ChartCard title="Most common AI-assisted paths">
            <p
              className="font-['Sarabun',sans-serif] text-muted-foreground mb-[14px]"
              style={{ fontSize: "var(--text-sm)", lineHeight: 1.4 }}
            >
              Click any row for a sample journey slideout (partners present vs credited + timeline).
            </p>
            <PathsTable onSelect={onOpenPath} />
          </ChartCard>
        </>
      )}

      {tab === "partners" && (
        <>
          <ChartCard title="Partners by AI path presence">
            <p
              className="font-['Sarabun',sans-serif] text-muted-foreground mb-[14px]"
              style={{ fontSize: "var(--text-sm)", lineHeight: 1.4 }}
            >
              Present = appeared in an AI-assisted journey. Credited = current attribution rules.
              Estimated range is modeled when evidence allows — not a payout.
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[920px] border-collapse">
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border-default)" }}>
                    {[
                      "Partner",
                      "Type",
                      "Present",
                      "Credited",
                      "AI rev",
                      "Est. influence",
                      "Evidence",
                      "Enrich",
                      "",
                    ].map((h) => (
                      <th
                        key={h || "a"}
                        className="px-[8px] py-[10px] text-left font-['Sarabun',sans-serif] text-muted-foreground"
                        style={{ fontSize: 12, fontWeight: 700 }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {AIC_PARTNERS.map((p) => (
                    <tr
                      key={p.id}
                      className="cursor-pointer hover:bg-[color:var(--background-hover)]"
                      style={{ borderBottom: "1px solid var(--border-default)" }}
                      onClick={() => onOpenPartner(p)}
                    >
                      <td className="px-[8px] py-[12px]">
                        <span
                          className="font-['Sarabun',sans-serif] text-foreground"
                          style={{ fontSize: 14, fontWeight: 700 }}
                        >
                          {p.name}
                        </span>
                      </td>
                      <td
                        className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-muted-foreground"
                        style={{ fontSize: 13 }}
                      >
                        {p.type}
                      </td>
                      <td
                        className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-foreground"
                        style={{ fontSize: 13, fontWeight: 600 }}
                      >
                        {p.present.toLocaleString()}
                      </td>
                      <td
                        className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-foreground"
                        style={{ fontSize: 13, fontWeight: 600 }}
                      >
                        {p.credited.toLocaleString()}
                      </td>
                      <td
                        className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-foreground"
                        style={{ fontSize: 13, fontWeight: 600 }}
                      >
                        ${p.revK}K
                      </td>
                      <td
                        className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-foreground"
                        style={{ fontSize: 13, fontWeight: 600 }}
                      >
                        {p.estRange}
                      </td>
                      <td className="px-[8px] py-[12px]">
                        <EvidenceBadge level={p.evidence} />
                      </td>
                      <td
                        className="px-[8px] py-[12px] font-['Sarabun',sans-serif]"
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color:
                            p.enrich >= 2.5
                              ? chartTokens.success
                              : p.enrich <= 1.1
                                ? "var(--caution)"
                                : "var(--foreground)",
                        }}
                      >
                        {p.enrich.toFixed(1)}×
                      </td>
                      <td className="px-[8px] py-[12px]">
                        <ChevronRight className="size-[14px] text-muted-foreground" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ChartCard>
        </>
      )}
    </>
  );
}

function ProductsBody({
  onOpenProduct,
  onOpenPartnerByName,
}: {
  onOpenProduct: (p: CommerceProduct) => void;
  onOpenPartnerByName: (name: string) => void;
}) {
  return (
    <>
      <div className="flex gap-[12px] w-full flex-col xl:flex-row">
        <ChartCard title="AI-assisted revenue by category">
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground mb-[12px]"
            style={{ fontSize: 13, lineHeight: 1.4 }}
          >
            Where AI-assisted demand concentrates in the catalog. Primary / secondary / tertiary fills
            from Styleguide V2 reporting.
          </p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={AIC_CATEGORIES} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray={chartTokens.gridDash}
                stroke={chartTokens.gridStroke}
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={chartTokens.axisTick}
                axisLine={chartTokens.axisLine}
                tickLine={false}
                interval={0}
                angle={-18}
                textAnchor="end"
                height={60}
              />
              <YAxis
                tick={chartTokens.axisTick}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={chartTokens.tooltipStyle}
                formatter={(v: number, _n, item) => {
                  const row = item?.payload as (typeof AIC_CATEGORIES)[number] | undefined;
                  return [`${v}% · ${row?.rev ?? ""}`, "Share"];
                }}
              />
              <Bar dataKey="share" radius={[4, 4, 0, 0]} maxBarSize={40}>
                {AIC_CATEGORIES.map((c) => (
                  <Cell key={c.name} fill={chartRoleColor(c.role)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="flex-1 min-w-[260px] p-[20px] flex flex-col gap-[10px]" style={surfaceCardStyle}>
          <span className="text-foreground" style={widgetTitleStyle}>
            Category callouts
          </span>
          {AIC_CATEGORIES.slice(0, 3).map((c) => (
            <div
              key={c.name}
              className="flex items-start gap-[10px] py-[8px]"
              style={{ borderBottom: "1px solid var(--border-default)" }}
            >
              <span
                className="mt-[4px] size-[8px] rounded-[2px] shrink-0"
                style={{ background: chartRoleColor(c.role) }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-[8px]">
                  <span
                    className="font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 14, fontWeight: 700 }}
                  >
                    {c.name}
                  </span>
                  <span
                    className="font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 13, fontWeight: 700 }}
                  >
                    {c.share}%
                  </span>
                </div>
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: 12 }}
                >
                  {c.rev} AI-assisted
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ChartCard title="Top products in AI-assisted journeys">
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground mb-[14px]"
          style={{ fontSize: "var(--text-sm)", lineHeight: 1.4 }}
        >
          Ranked by AI-assisted revenue. Click a product for detail. Top partner is the enrichment
          leader most often present — not necessarily the credited last click.
        </p>
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-default)" }}>
                {["Product", "Category", "AI revenue", "AI conv.", "Share", "AOV", "Top partner"].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-[8px] py-[10px] text-left font-['Sarabun',sans-serif] text-muted-foreground"
                      style={{ fontSize: 12, fontWeight: 700 }}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {AIC_PRODUCTS.map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid var(--border-default)" }}>
                  <td className="px-[8px] py-[12px]">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(p)}
                      className="font-['Sarabun',sans-serif] text-left text-[color:var(--text-interactive)] hover:underline"
                      style={{ fontSize: 14, fontWeight: 700 }}
                    >
                      {p.name}
                    </button>
                  </td>
                  <td
                    className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-muted-foreground"
                    style={{ fontSize: 13 }}
                  >
                    {p.category}
                  </td>
                  <td
                    className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 13, fontWeight: 600 }}
                  >
                    {p.aiRev}
                  </td>
                  <td
                    className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 13, fontWeight: 600 }}
                  >
                    {p.aiConv.toLocaleString()}
                  </td>
                  <td
                    className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 13, fontWeight: 600 }}
                  >
                    {p.share}%
                  </td>
                  <td
                    className="px-[8px] py-[12px] font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: 13, fontWeight: 600 }}
                  >
                    {p.aov}
                  </td>
                  <td className="px-[8px] py-[12px]">
                    <button
                      type="button"
                      onClick={() => onOpenPartnerByName(p.topPartner)}
                      className="font-['Sarabun',sans-serif] text-left text-[color:var(--text-interactive)] hover:underline"
                      style={{ fontSize: 13, fontWeight: 600 }}
                    >
                      {p.topPartner}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </>
  );
}

export function AiAssistedCommerceReportPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const view: CommerceView = location.pathname.includes("/products-categories")
    ? "products"
    : location.pathname.includes("/journey-mix")
      ? "journey-mix"
      : "overview";

  const journeyTab = (params.get("tab") as JourneyTab) || "media";
  const partnerId = params.get("partner");

  const [pathId, setPathId] = useState<string | null>(null);
  const [partnerOpenId, setPartnerOpenId] = useState<string | null>(partnerId);
  const [productId, setProductId] = useState<string | null>(null);
  const [opportunityFlow, setOpportunityFlow] = useState<OpportunityFlowState>(null);

  useEffect(() => {
    setPartnerOpenId(partnerId);
  }, [partnerId]);

  const selectedPath = useMemo(
    () => AIC_PATHS.find((p) => p.id === pathId) ?? null,
    [pathId],
  );
  const selectedPartner = useMemo(
    () => AIC_PARTNERS.find((p) => p.id === partnerOpenId) ?? null,
    [partnerOpenId],
  );
  const selectedProduct = useMemo(
    () => AIC_PRODUCTS.find((p) => p.id === productId) ?? null,
    [productId],
  );

  const openJourneyMix = () => {
    navigate("/optimize/measurements/journey-mix");
  };

  const setJourneyTab = (tab: JourneyTab) => {
    const nextParams = new URLSearchParams(params);
    if (tab === "media") nextParams.delete("tab");
    else nextParams.set("tab", tab);
    if (tab !== "partners") nextParams.delete("partner");
    setParams(nextParams, { replace: true });
  };

  const goPartnersTable = () => {
    setOpportunityFlow(null);
    if (view === "journey-mix") {
      setJourneyTab("partners");
    } else {
      navigate("/optimize/measurements/journey-mix?tab=partners");
    }
  };

  const openPartner = (p: CommercePartner) => {
    setOpportunityFlow(null);
    setProductId(null);
    setPartnerOpenId(p.id);
    if (view === "products") {
      // Stay on Products & Categories — open partner evidence in place
      return;
    }
    if (view === "journey-mix") {
      const nextParams = new URLSearchParams(params);
      nextParams.set("tab", "partners");
      nextParams.set("partner", p.id);
      setParams(nextParams, { replace: true });
    } else {
      navigate(`/optimize/measurements/journey-mix?tab=partners&partner=${p.id}`);
    }
  };

  const openPartnerById = (id: string) => {
    const partner = AIC_PARTNERS.find((p) => p.id === id);
    if (partner) openPartner(partner);
  };

  const openPartnerByName = (name: string) => {
    const partner = AIC_PARTNERS.find((p) => p.name === name);
    if (partner) openPartner(partner);
  };

  const openProduct = (p: CommerceProduct) => {
    setOpportunityFlow(null);
    setPartnerOpenId(null);
    setProductId(p.id);
  };

  const closePartner = () => {
    setPartnerOpenId(null);
    const nextParams = new URLSearchParams(params);
    nextParams.delete("partner");
    setParams(nextParams, { replace: true });
  };

  const handleInsightAction = (action: TvrInsightAction, insight: TvrInsight) => {
    const flow = action.flow;
    if (flow === "open-journey-mix") {
      navigate("/optimize/measurements/journey-mix");
      return;
    }
    if (flow === "open-partner-enrichment") {
      navigate("/optimize/measurements/journey-mix?tab=partners");
      return;
    }
    if (flow === "open-partner-rw") {
      openPartnerById("rw");
      return;
    }
    if (
      flow === "lookalike-content" ||
      flow === "invite-review-publishers" ||
      flow === "recruit-content-partners" ||
      flow === "find-running-reviewers" ||
      flow === "geo-brief" ||
      flow === "send-geo-brief" ||
      flow === "brief-running-skus" ||
      flow === "keep-coupon-terms" ||
      flow === "compare-content-partners"
    ) {
      setPartnerOpenId(null);
      setOpportunityFlow({ flow, insight });
      return;
    }
    if (action.href) {
      navigate(action.href);
      return;
    }
  };

  const title =
    view === "overview"
      ? "AI-Assisted Commerce"
      : view === "journey-mix"
        ? "Journey Mix"
        : "Products & Categories";

  const subtitle =
    view === "overview"
      ? "AI-assisted journeys, partner overlap, and path mix"
      : view === "journey-mix"
        ? journeyTab === "partners"
          ? "Partners — presence, credit, enrichment, and modeled ranges"
          : "Media & paths — composition and common AI-assisted sequences"
        : "Where AI-assisted demand concentrates in catalog";

  const bottomInsights =
    view === "overview"
      ? aiAssistedCommerceInsights()
      : view === "journey-mix"
        ? journeyTab === "partners"
          ? journeyMixPartnerInsights()
          : aiAssistedCommerceInsights().slice(0, 1)
        : productsCategoriesInsights();

  return (
    <MeasurementShell title={title} subtitle={subtitle}>
      {view === "overview" && (
        <OverviewBody onOpenJourneyMix={openJourneyMix} onOpenPath={(p) => setPathId(p.id)} />
      )}

      {view === "journey-mix" && (
        <JourneyMixBody
          tab={journeyTab === "partners" ? "partners" : "media"}
          onTab={setJourneyTab}
          onOpenPath={(p) => setPathId(p.id)}
          onOpenPartner={openPartner}
        />
      )}

      {view === "products" && (
        <ProductsBody onOpenProduct={openProduct} onOpenPartnerByName={openPartnerByName} />
      )}

      <TvrInsightInjection
        insights={bottomInsights}
        surfaceLabel="Insights & Recommendations"
        onAction={handleInsightAction}
      />

      <PathSlideout path={selectedPath} onClose={() => setPathId(null)} />
      <PartnerEvidenceSlideout partner={selectedPartner} onClose={closePartner} />
      <ProductSlideout
        product={selectedProduct}
        products={AIC_PRODUCTS}
        onClose={() => setProductId(null)}
        onOpenPartner={openPartnerByName}
        onSelectProduct={openProduct}
      />
      <OpportunityFlowSlideout
        state={opportunityFlow}
        onClose={() => setOpportunityFlow(null)}
        onOpenPartner={openPartnerById}
        onGoPartners={goPartnersTable}
      />
    </MeasurementShell>
  );
}
