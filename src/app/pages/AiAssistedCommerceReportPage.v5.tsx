import { useState, type ReactNode } from "react";
import {
  Area,
  CartesianGrid,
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
  ChevronRight,
  DollarSign,
  Globe2,
  Info,
  Tag,
} from "lucide-react";
import {
  ReportPageShell,
  ReportSelect,
  ReportFilterButton,
  ChartCard,
  surfaceCardStyle,
  widgetTitleStyle,
  chartTokens,
} from "../components/ReportPageShell";

/**
 * AI-Assisted Commerce — Brand shell port of Claude mock
 * https://claude.ai/design/p/ff723752-3f47-400d-b55d-33243f08b746?via=share&file=AIAssistedCommerce.dc.html
 * Overview metrics/paths/copy extracted from the live mock screenshot. (verified)
 */

type CommerceView = "overview" | "journey-mix" | "products";
type TrendMetric = "revenue" | "conversions" | "share";

type PathStep = {
  label: string;
  tone: "ai" | "affiliate" | "direct" | "purchase" | "paid" | "organic" | "other";
};

type PathRow = {
  steps: PathStep[];
  share: number;
  revenue: string;
  muted?: boolean;
};

/** Top Overview selectable metric cards. */
const TOP_METRICS = [
  {
    id: "revenue" as const,
    label: "AI-Assisted Revenue",
    value: "$2.48M",
    delta: "+18.4%",
    deltaSuffix: "vs. prior 30 days",
    icon: DollarSign,
  },
  {
    id: "conversions" as const,
    label: "AI-Assisted Conversions",
    value: "9,840",
    delta: "+14.2%",
    deltaSuffix: "vs. prior 30 days",
    icon: CheckCircle2,
  },
  {
    id: "share" as const,
    label: "AI-Assisted Share of Tracked Revenue",
    value: "7.2%",
    delta: "+1.1 pts",
    deltaSuffix: "of total tracked revenue",
    icon: BarChart3,
  },
  {
    id: "aov" as const,
    label: "AI-Assisted Average Order Value",
    value: "$252",
    delta: "+3.7%",
    deltaSuffix: "observed diff vs. all tracked",
    icon: Tag,
  },
] as const;

const TREND_BY_METRIC: Record<
  TrendMetric,
  {
    title: string;
    value: string;
    delta: string;
    prior: string;
    data: { week: string; current: number; prior: number }[];
    format: (v: number) => string;
  }
> = {
  revenue: {
    title: "AI-Assisted Revenue trend",
    value: "$2.48M",
    delta: "+18.4%",
    prior: "vs. prior $2.09M",
    data: [
      { week: "W1", current: 268, prior: 242 },
      { week: "W2", current: 282, prior: 248 },
      { week: "W3", current: 295, prior: 251 },
      { week: "W4", current: 308, prior: 255 },
      { week: "W5", current: 318, prior: 258 },
      { week: "W6", current: 332, prior: 262 },
      { week: "W7", current: 348, prior: 265 },
      { week: "W8", current: 362, prior: 268 },
    ],
    format: (v) => `$${v}K`,
  },
  conversions: {
    title: "AI-Assisted Conversions trend",
    value: "9,840",
    delta: "+14.2%",
    prior: "vs. prior 8,617",
    data: [
      { week: "W1", current: 1080, prior: 980 },
      { week: "W2", current: 1120, prior: 1000 },
      { week: "W3", current: 1165, prior: 1020 },
      { week: "W4", current: 1210, prior: 1040 },
      { week: "W5", current: 1245, prior: 1055 },
      { week: "W6", current: 1290, prior: 1070 },
      { week: "W7", current: 1340, prior: 1085 },
      { week: "W8", current: 1390, prior: 1100 },
    ],
    format: (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)),
  },
  share: {
    title: "AI-Assisted Revenue share trend",
    value: "7.2%",
    delta: "+1.1 pts",
    prior: "vs. prior 6.1%",
    data: [
      { week: "W1", current: 5.8, prior: 5.4 },
      { week: "W2", current: 6.0, prior: 5.5 },
      { week: "W3", current: 6.2, prior: 5.6 },
      { week: "W4", current: 6.5, prior: 5.7 },
      { week: "W5", current: 6.7, prior: 5.8 },
      { week: "W6", current: 6.9, prior: 5.9 },
      { week: "W7", current: 7.1, prior: 6.0 },
      { week: "W8", current: 7.2, prior: 6.1 },
    ],
    format: (v) => `${v.toFixed(1)}%`,
  },
};

const OVERLAP_SEGMENTS = [
  {
    id: "with-affiliate",
    label: "AI + Affiliate",
    detail: "AI + at least one affiliate touchpoint",
    value: "$1.51M (61%)",
    color: "var(--chart-1)",
    width: "61%",
  },
  {
    id: "without-affiliate",
    label: "AI without Affiliate",
    detail: "AI touchpoint, no affiliate observed",
    value: "$970K (39%)",
    color: "var(--chart-3)",
    width: "39%",
  },
] as const;

/** Affiliate economics in AI-assisted journeys. */
const AFFILIATE_ECONOMICS = [
  {
    label: "Revenue with AI + Affiliate touchpoints",
    value: "$1.51M",
    caption: "61% of AI-assisted revenue",
    icon: "partner" as const,
  },
  {
    label: "Affiliate-attributed conversions",
    value: "4,120",
    caption: "in AI-assisted journeys",
    icon: "check" as const,
  },
  {
    label: "Affiliate commission paid",
    value: "$124K",
    caption: "on those attributed conversions",
    icon: "tag" as const,
  },
  {
    label: "AI-assisted revenue without affiliate",
    value: "$970K",
    caption: "no affiliate touchpoint observed",
    icon: "globe" as const,
  },
] as const;

/** Mock “Most common AI-assisted paths” rows. */
const AI_ASSISTED_PATHS: PathRow[] = [
  {
    steps: [
      { label: "AI", tone: "ai" },
      { label: "Direct", tone: "direct" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 29,
    revenue: "$720K",
  },
  {
    steps: [
      { label: "AI", tone: "ai" },
      { label: "Affiliate", tone: "affiliate" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 24,
    revenue: "$610K",
  },
  {
    steps: [
      { label: "Affiliate", tone: "affiliate" },
      { label: "AI", tone: "ai" },
      { label: "Direct", tone: "direct" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 18,
    revenue: "$470K",
  },
  {
    steps: [
      { label: "Paid search", tone: "paid" },
      { label: "AI", tone: "ai" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 12,
    revenue: "$290K",
  },
  {
    steps: [
      { label: "AI", tone: "ai" },
      { label: "Organic search", tone: "organic" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 9,
    revenue: "$220K",
  },
  {
    steps: [{ label: "All other paths", tone: "other" }],
    share: 8,
    revenue: "$170K",
    muted: true,
  },
];

const STEP_STYLES: Record<
  PathStep["tone"],
  { bg: string; fg: string; dot: string }
> = {
  ai: {
    bg: "var(--ai-background)",
    fg: "var(--ai-foreground)",
    dot: "var(--ai-accent)",
  },
  affiliate: {
    bg: "var(--info-bg, #DBEAFE)",
    fg: "var(--text-interactive, #0077DB)",
    dot: "var(--chart-1)",
  },
  direct: {
    bg: "var(--background-dimmed)",
    fg: "var(--text-default)",
    dot: "var(--chart-3)",
  },
  purchase: {
    bg: "var(--background-dimmed)",
    fg: "var(--text-default)",
    dot: "var(--chart-2)",
  },
  paid: {
    bg: "var(--caution-bg, #FEF3C7)",
    fg: "var(--caution, #92400E)",
    dot: "var(--caution, #F59E0B)",
  },
  organic: {
    bg: "var(--success-bg)",
    fg: "var(--success-default)",
    dot: "var(--success-border, #10B981)",
  },
  other: {
    bg: "var(--background-dimmed)",
    fg: "var(--text-subdued)",
    dot: "var(--chart-4)",
  },
};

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
      <span
        className="size-[6px] rounded-full shrink-0"
        style={{ background: s.dot }}
        aria-hidden
      />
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

function PartnerMark() {
  return (
    <span
      className="inline-flex items-center justify-center size-[18px] rounded-[4px] shrink-0 font-['Sarabun',sans-serif]"
      style={{
        background: "var(--text-interactive, #0077DB)",
        color: "#fff",
        fontSize: "10px",
        fontWeight: 700,
      }}
      aria-hidden
    >
      P
    </span>
  );
}

function EconomicsIcon({ kind }: { kind: (typeof AFFILIATE_ECONOMICS)[number]["icon"] }) {
  if (kind === "partner") return <PartnerMark />;
  if (kind === "check") {
    return <CheckCircle2 className="size-[16px] shrink-0" style={{ color: "var(--text-interactive, #0077DB)" }} aria-hidden />;
  }
  if (kind === "tag") {
    return <Tag className="size-[16px] shrink-0" style={{ color: "var(--text-interactive, #0077DB)" }} aria-hidden />;
  }
  return <Globe2 className="size-[16px] shrink-0" style={{ color: "var(--text-interactive, #0077DB)" }} aria-hidden />;
}

function TopMetricCard({
  metric,
  selected,
  onSelect,
}: {
  metric: (typeof TOP_METRICS)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = metric.icon;
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex-1 min-w-[200px] text-left p-[16px] flex flex-col gap-[10px] relative transition-colors"
      style={{
        ...surfaceCardStyle,
        border: selected
          ? "1.5px solid var(--text-interactive, #0077DB)"
          : "1px solid var(--border-default)",
        background: "var(--background-on-surface)",
      }}
      aria-pressed={selected}
    >
      {selected && (
        <span
          className="absolute top-[12px] right-[12px] size-[10px] rounded-full"
          style={{ background: "var(--text-interactive, #0077DB)" }}
          aria-hidden
        />
      )}
      <div className="flex items-center gap-[8px] pr-[16px]">
        <Icon
          className="size-[16px] shrink-0"
          style={{ color: "var(--icon-default, var(--muted-foreground))" }}
          aria-hidden
        />
        <span
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: "var(--text-sm)", fontWeight: 600, lineHeight: "1.3" }}
        >
          {metric.label}
        </span>
      </div>
      <span
        className="font-['Sarabun',sans-serif] text-foreground"
        style={{ fontSize: "26px", fontWeight: 700, lineHeight: "1.2", letterSpacing: "-0.02em" }}
      >
        {metric.value}
      </span>
      <div className="flex items-center gap-[8px] flex-wrap">
        <DeltaPill>{metric.delta}</DeltaPill>
        <span
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: "12px", lineHeight: "1.3" }}
        >
          {metric.deltaSuffix}
        </span>
      </div>
    </button>
  );
}

function OverviewBody({ onOpenJourneyMix }: { onOpenJourneyMix: () => void }) {
  const [selectedMetric, setSelectedMetric] = useState<(typeof TOP_METRICS)[number]["id"]>("revenue");
  const [trendMetric, setTrendMetric] = useState<TrendMetric>("revenue");
  const maxShare = Math.max(...AI_ASSISTED_PATHS.map((p) => p.share));
  const trend = TREND_BY_METRIC[trendMetric];

  return (
    <>
      {/* Top metric cards */}
      <div className="flex gap-[12px] w-full flex-wrap">
        {TOP_METRICS.map((metric) => (
          <TopMetricCard
            key={metric.id}
            metric={metric}
            selected={selectedMetric === metric.id}
            onSelect={() => {
              setSelectedMetric(metric.id);
              if (metric.id === "revenue" || metric.id === "conversions" || metric.id === "share") {
                setTrendMetric(metric.id);
              }
            }}
          />
        ))}
      </div>

      <p
        className="flex items-start gap-[8px] w-full font-['Sarabun',sans-serif] text-muted-foreground"
        style={{ fontSize: "var(--text-sm)", lineHeight: "1.5" }}
      >
        <Info className="size-[14px] shrink-0 mt-[2px]" aria-hidden />
        <span>
          AI-Assisted = at least one observed AI-origin touchpoint appeared before conversion. This is
          observed participation — not a causal, incremental, or attributed measure.
        </span>
      </p>

      {/* Trend + Overlap */}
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
                  style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.02em" }}
                >
                  {trend.value}
                </span>
                <DeltaPill>{trend.delta}</DeltaPill>
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: "12px" }}
                >
                  {trend.prior}
                </span>
              </div>
            </div>
            <div
              className="inline-flex p-[3px] shrink-0"
              style={{
                borderRadius: "var(--radius-button)",
                background: "var(--background-dimmed)",
                border: "1px solid var(--border-default)",
              }}
              role="tablist"
              aria-label="Trend metric"
            >
              {(
                [
                  ["revenue", "Revenue"],
                  ["conversions", "Conversions"],
                  ["share", "Revenue share"],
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
                  className="h-[28px] px-[10px] font-['Sarabun',sans-serif] transition-colors"
                  style={{
                    borderRadius: "calc(var(--radius-button) - 2px)",
                    background: trendMetric === id ? "var(--background-on-surface)" : "transparent",
                    color: trendMetric === id ? "var(--text-default)" : "var(--text-subdued)",
                    fontSize: "12px",
                    fontWeight: 600,
                    boxShadow: trendMetric === id ? "var(--elevation-sm, 0 1px 2px rgba(0,0,0,0.06))" : "none",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={trend.data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="aicTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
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
                stroke="var(--chart-4, #C4C7CE)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                activeDot={{ r: 3, strokeWidth: 0 }}
              />
              <Line
                type="monotone"
                dataKey="current"
                name="current"
                stroke="var(--chart-1)"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: "var(--chart-1)", strokeWidth: 0 }}
                activeDot={{ r: 5, strokeWidth: 0, fill: "var(--chart-1)" }}
              />
            </ComposedChart>
          </ResponsiveContainer>

          <div className="flex items-center gap-[16px]">
            <span className="inline-flex items-center gap-[6px] font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: "12px" }}>
              <span className="w-[16px] h-[2px] rounded-full" style={{ background: "var(--chart-1)" }} aria-hidden />
              This period
            </span>
            <span className="inline-flex items-center gap-[6px] font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: "12px" }}>
              <span
                className="w-[16px] h-0 border-t-[2px] border-dashed"
                style={{ borderColor: "var(--chart-4, #C4C7CE)" }}
                aria-hidden
              />
              Prior period
            </span>
          </div>
        </div>

        <div className="flex-1 min-w-[280px] p-[20px] flex flex-col gap-[14px]" style={surfaceCardStyle}>
          <div className="flex flex-col gap-[4px]">
            <div className="flex items-center gap-[8px]">
              <PartnerMark />
              <span className="text-foreground" style={widgetTitleStyle}>
                AI + Affiliate overlap
              </span>
            </div>
            <p
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-sm)", lineHeight: "1.4" }}
            >
              Mutually exclusive split of AI-assisted revenue.
            </p>
          </div>

          <div
            className="flex w-full h-[14px] overflow-hidden"
            style={{ borderRadius: "var(--radius-button)" }}
            role="img"
            aria-label="AI-assisted revenue overlap: 61% with affiliate, 39% without"
          >
            <div style={{ width: "61%", background: "var(--chart-1)" }} />
            <div
              style={{
                width: "39%",
                background: "linear-gradient(90deg, var(--chart-1) 0%, var(--chart-3) 100%)",
              }}
            />
          </div>

          <div className="flex flex-col gap-[4px]">
            {OVERLAP_SEGMENTS.map((seg) => (
              <button
                key={seg.id}
                type="button"
                className="flex items-center gap-[10px] py-[10px] px-[4px] -mx-[4px] rounded-[var(--radius)] text-left hover:bg-[color:var(--background-hover)] transition-colors"
              >
                <span
                  className="size-[10px] rounded-[2px] shrink-0"
                  style={{ background: seg.color }}
                  aria-hidden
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
                    style={{ fontSize: "12px", lineHeight: "1.3" }}
                  >
                    {seg.detail}
                  </span>
                </span>
                <span
                  className="font-['Sarabun',sans-serif] text-foreground shrink-0"
                  style={{ fontSize: "var(--text-sm)", fontWeight: 700 }}
                >
                  {seg.value}
                </span>
                <ChevronRight className="size-[14px] shrink-0 text-muted-foreground" aria-hidden />
              </button>
            ))}
          </div>

          <div
            className="mt-auto flex items-start gap-[8px] p-[12px]"
            style={{
              borderRadius: "var(--radius)",
              background: "var(--info-bg, #DBEAFE)",
              border: "1px solid var(--info-border, #BFDBFE)",
            }}
          >
            <Info className="size-[14px] shrink-0 mt-[2px]" style={{ color: "var(--text-default)" }} aria-hidden />
            <p
              className="font-['Sarabun',sans-serif] text-foreground"
              style={{ fontSize: "var(--text-sm)", lineHeight: "1.45" }}
            >
              <strong style={{ fontWeight: 700 }}>$1.51M (61%)</strong> of AI-assisted revenue already
              flows through journeys that include an affiliate partner.
            </p>
          </div>
        </div>
      </div>

      {/* Affiliate economics */}
      <div className="w-full p-[20px] flex flex-col gap-[16px]" style={surfaceCardStyle}>
        <div className="flex flex-col gap-[6px]">
          <span className="text-foreground" style={widgetTitleStyle}>
            Affiliate economics in AI-assisted journeys
          </span>
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-sm)", lineHeight: "1.5", maxWidth: "920px" }}
          >
            Existing affiliate participation and payouts within AI-assisted journeys. These do not
            assign commission to the AI touchpoint or recommend additional partner compensation.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[12px]">
          {AFFILIATE_ECONOMICS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-[8px] p-[14px]"
              style={{
                borderRadius: "var(--radius)",
                border: "1px solid var(--border-default)",
                background: "var(--background-dimmed, var(--muted))",
              }}
            >
              <div className="flex items-center gap-[8px]">
                <EconomicsIcon kind={item.icon} />
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: "12px", fontWeight: 600, lineHeight: "1.3" }}
                >
                  {item.label}
                </span>
              </div>
              <span
                className="font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "-0.02em" }}
              >
                {item.value}
              </span>
              <span
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: "12px", lineHeight: "1.3" }}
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
          style={{ fontSize: "var(--text-sm)", lineHeight: "1.4" }}
        >
          Normalized media sequences before conversion. Select a path to inspect a sample journey.
        </p>
        <div className="flex flex-col">
          {AI_ASSISTED_PATHS.map((row) => (
            <button
              key={row.revenue + row.share}
              type="button"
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
                      background: row.muted ? "var(--chart-4)" : chartTokens.primary,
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
                <span className="text-muted-foreground" aria-hidden>
                  ›
                </span>
              </div>
            </button>
          ))}
        </div>
      </ChartCard>

      <div className="flex gap-[12px] w-full flex-col lg:flex-row">
        <div className="flex-1 p-[20px] flex flex-col gap-[10px]" style={surfaceCardStyle}>
          <div className="flex items-center gap-[8px]">
            <span
              className="inline-flex items-center justify-center size-[22px] rounded-full"
              style={{ background: "var(--success-bg)", color: "var(--success-default)" }}
              aria-hidden
            >
              ✓
            </span>
            <span className="text-foreground" style={widgetTitleStyle}>
              Complete data
            </span>
          </div>
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-sm)", lineHeight: "1.5" }}
          >
            Last evaluated Jan 31, 2026. All relevant conversions and page events are received. Every
            metric is available, including AI-assisted share of tracked revenue.
          </p>
          <button
            type="button"
            className="mt-auto self-start inline-flex items-center gap-[8px] h-[36px] px-[14px] font-['Sarabun',sans-serif]"
            style={{
              borderRadius: "var(--radius-button)",
              border: "1px solid var(--border-default)",
              background: "var(--background-on-surface)",
              fontSize: "var(--text-sm)",
              fontWeight: 600,
              color: "var(--text-default)",
            }}
          >
            View data coverage
          </button>
        </div>

        <div
          className="flex-1 p-[20px] flex flex-col gap-[10px]"
          style={{
            ...surfaceCardStyle,
            background: "var(--ai-background)",
            borderColor: "var(--ai-border)",
          }}
        >
          <div className="flex items-center gap-[8px]">
            <span style={{ color: "var(--ai-accent)" }} aria-hidden>
              ✦
            </span>
            <span
              className="font-['Sarabun',sans-serif]"
              style={{
                fontSize: "var(--text-sm)",
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: "var(--ai-foreground)",
              }}
            >
              SUGGESTED NEXT STEP
            </span>
          </div>
          <p
            className="font-['Sarabun',sans-serif]"
            style={{ fontSize: "var(--text-base)", lineHeight: "1.5", color: "var(--ai-foreground)" }}
          >
            Your AI-assisted revenue overlaps heavily with affiliate journeys (61%). Explore Journey
            Mix to see where partners already appear alongside AI — the starting point for later
            partner-influence measurement.
          </p>
          <button
            type="button"
            onClick={onOpenJourneyMix}
            className="mt-auto self-start inline-flex items-center gap-[8px] h-[36px] px-[16px] font-['Sarabun',sans-serif] text-white"
            style={{
              borderRadius: "var(--radius-button)",
              background: "var(--interactive-default, #0077DB)",
              fontSize: "var(--text-sm)",
              fontWeight: 600,
            }}
          >
            Explore Journey Mix ›
          </button>
        </div>
      </div>
    </>
  );
}

function SubViewPlaceholder({ title, body }: { title: string; body: string }) {
  return (
    <div className="w-full p-[20px]" style={surfaceCardStyle}>
      <p className="text-foreground mb-[8px]" style={widgetTitleStyle}>
        {title}
      </p>
      <p
        className="font-['Sarabun',sans-serif] text-muted-foreground"
        style={{ fontSize: "var(--text-base)", lineHeight: "1.5" }}
      >
        {body}
      </p>
    </div>
  );
}

export function AiAssistedCommerceReportPage() {
  const [period, setPeriod] = useState("Last 30 days");
  const [view, setView] = useState<CommerceView>("overview");

  return (
    <ReportPageShell
      title="AI-Assisted Commerce"
      subtitle="Overview — AI-assisted journeys, partner overlap, and path mix"
      breadcrumbs={[
        { label: "Optimize", to: "/optimize/total-value" },
        { label: "Measurements & Signals" },
        { label: "AI-Assisted Commerce" },
      ]}
      actions={
        <div className="flex items-center gap-[8px] flex-wrap justify-end">
          <ReportSelect
            value={period}
            onChange={setPeriod}
            options={[
              { value: "Last 30 days", label: "Last 30 days" },
              { value: "Last 90 days", label: "Last 90 days" },
              { value: "Jan 2026", label: "Jan 2026" },
            ]}
          />
          <ReportFilterButton type="button">Methodology</ReportFilterButton>
          <button
            type="button"
            className="inline-flex h-[40px] items-center gap-[8px] px-[16px] font-['Sarabun',sans-serif] text-white"
            style={{
              borderRadius: "var(--radius-button)",
              background: "var(--interactive-default, #0077DB)",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Export report
          </button>
        </div>
      }
    >
      <div className="flex gap-[8px] w-full flex-wrap">
        {(
          [
            ["overview", "Overview"],
            ["journey-mix", "Journey Mix"],
            ["products", "Products & Categories"],
          ] as const
        ).map(([id, label]) => (
          <ReportFilterButton
            key={id}
            type="button"
            active={view === id}
            onClick={() => setView(id)}
          >
            {label}
          </ReportFilterButton>
        ))}
      </div>

      {view === "overview" && (
        <OverviewBody onOpenJourneyMix={() => setView("journey-mix")} />
      )}

      {view === "journey-mix" && (
        <SubViewPlaceholder
          title="Journey Mix"
          body="This sub-view is part of the Claude AIAssistedCommerce mock (internal nav: Overview → Journey Mix → Products & Categories). Overview metrics and path rows above were ported from the mock; Journey Mix chart detail was not fully captured from the share session — switch back to Overview for the verified dataset."
        />
      )}

      {view === "products" && (
        <SubViewPlaceholder
          title="Products & Categories"
          body="This sub-view is part of the Claude AIAssistedCommerce mock. Product/category breakdown was not fully captured from the share session. Overview remains the verified port of the mock’s landing view."
        />
      )}
    </ReportPageShell>
  );
}
