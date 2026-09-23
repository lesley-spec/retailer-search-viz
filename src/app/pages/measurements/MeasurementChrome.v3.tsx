import { useState, type ReactNode } from "react";
import {
  ReportPageShell,
  ReportFilterButton,
  ChartCard,
  StatCard,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../../components/ReportPageShell";
import { STAT_ACCENTS } from "../../data/gapMeasurements.v2";
import { OPTIMIZE_DEFAULT_PATH } from "../../optimizeCatalog.v2";

/**
 * Shared Brand chrome for Measurements & Signals reports.
 * Header matches Figma frame 10012:14817 (Total Value Score):
 * breadcrumb · title/subtitle · USD + Share · Quarter / Running Shoes / Clear All.
 */

export function MeasurementShell({
  title,
  subtitle,
  children,
  sectionLabel = "Measurements & Signals",
  /** Optional extra filters rendered in the shared row immediately after Quarter. */
  filterExtras,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  /** Mid breadcrumb; omit section by passing null (Overview reports). */
  sectionLabel?: string | null;
  filterExtras?: ReactNode;
}) {
  const [quarter, setQuarter] = useState("Quarter 1 - 2026");
  const [categoryActive, setCategoryActive] = useState(true);
  const [currency, setCurrency] = useState("USD");

  const breadcrumbs =
    sectionLabel === null
      ? [
          { label: "Optimize", to: OPTIMIZE_DEFAULT_PATH },
          { label: title },
        ]
      : [
          { label: "Optimize", to: OPTIMIZE_DEFAULT_PATH },
          { label: sectionLabel },
          { label: title },
        ];

  return (
    <ReportPageShell
      title={title}
      subtitle={subtitle}
      breadcrumbs={breadcrumbs}
      actions={
        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            className="inline-flex h-[40px] min-w-[65px] items-center justify-center gap-[8px] px-[16px] font-['Sarabun',sans-serif]"
            style={{
              borderRadius: "var(--radius-button)",
              background: "transparent",
              color: "var(--foreground)",
              fontSize: "14px",
              fontWeight: 600,
              lineHeight: "19px",
            }}
            aria-label={`Currency ${currency}`}
            onClick={() => setCurrency((c) => (c === "USD" ? "EUR" : "USD"))}
          >
            {currency}
            <ChevronDown />
          </button>
          <button
            type="button"
            className="inline-flex h-[40px] min-w-[65px] items-center justify-center gap-[8px] px-[16px] font-['Sarabun',sans-serif]"
            style={{
              borderRadius: "var(--radius-button)",
              border: "1px solid var(--filter-border-default)",
              background: "var(--filter-background-default)",
              color: "var(--filter-text-default)",
              fontSize: "14px",
              fontWeight: 600,
              lineHeight: "18px",
            }}
          >
            <ShareIcon />
            Share
            <ChevronDown />
          </button>
        </div>
      }
    >
      <div className="flex w-full flex-wrap items-center gap-[8px]">
        <ReportFilterButton
          type="button"
          active={false}
          onClick={() =>
            setQuarter((q) =>
              q === "Quarter 1 - 2026" ? "Quarter 4 - 2025" : "Quarter 1 - 2026",
            )
          }
        >
          {quarter}
        </ReportFilterButton>
        {filterExtras}
        <ReportFilterButton
          type="button"
          active={categoryActive}
          onClick={() => setCategoryActive((v) => !v)}
        >
          Running Shoes
        </ReportFilterButton>
        <button
          type="button"
          className="inline-flex h-[40px] min-w-[65px] items-center justify-center px-[16px] font-['Sarabun',sans-serif]"
          style={{
            borderRadius: "var(--radius-button)",
            background: "transparent",
            color: "var(--foreground)",
            fontSize: "14px",
            fontWeight: 600,
            lineHeight: "18px",
          }}
          onClick={() => {
            setQuarter("Quarter 1 - 2026");
            setCategoryActive(false);
          }}
        >
          Clear All
        </button>
      </div>

      {children}
    </ReportPageShell>
  );
}

function ChevronDown() {
  return (
    <svg className="size-[12px] shrink-0" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2.5 4.5L6 8L9.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg className="size-[16px] shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M12 5.5a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5ZM4 9.75a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5ZM12 14a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5.55 7.55 10.45 4.95M5.55 8.45l4.9 2.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** KPI row used by gap HTML measurement report pages. */
export function StatRow({
  stats,
}: {
  stats: readonly { label: string; value: string; delta?: string }[];
}) {
  return (
    <div className="flex gap-[12px] w-full">
      {stats.map((stat, i) => (
        <div key={stat.label} className="flex-1 flex flex-col gap-[6px] min-w-0">
          <StatCard
            label={stat.label}
            value={stat.value}
            accentColor={STAT_ACCENTS[i % STAT_ACCENTS.length]}
          />
          {stat.delta && (
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground px-[4px]"
              style={{ fontSize: "var(--text-sm)", fontWeight: 400, lineHeight: "1.4" }}
            >
              {stat.delta}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function ChartBlock({
  title,
  subtitle,
  children,
  actions,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <ChartCard title={title} actions={actions}>
      {subtitle && (
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground mb-[12px]"
          style={{ fontSize: "var(--text-sm)", fontWeight: 400, lineHeight: "1.4" }}
        >
          {subtitle}
        </p>
      )}
      {children}
    </ChartCard>
  );
}

export function InsightBox({
  label,
  tone = "info",
  children,
}: {
  label: string;
  tone?: "info" | "warn";
  children: ReactNode;
}) {
  return (
    <div
      className="mt-[12px] p-[14px]"
      style={{
        ...surfaceCardStyle,
        background:
          tone === "warn" ? "var(--caution-bg, var(--muted))" : "var(--background-on-surface)",
        borderColor:
          tone === "warn" ? "var(--caution-border, var(--border))" : "var(--border-default)",
      }}
    >
      <p className="text-foreground mb-[6px]" style={widgetTitleStyle}>
        {label}
      </p>
      <p
        className="font-['Sarabun',sans-serif] text-muted-foreground"
        style={{ fontSize: "var(--text-sm)", lineHeight: "1.5" }}
      >
        {children}
      </p>
    </div>
  );
}

export function ToneTag({
  children,
  tone,
}: {
  children: ReactNode;
  tone: "good" | "warn" | "bad" | "neu";
}) {
  const colors = {
    good: { bg: "var(--success-bg)", color: "var(--success-default)" },
    warn: { bg: "var(--caution-bg)", color: "var(--caution)" },
    bad: { bg: "var(--error-bg)", color: "var(--error-default)" },
    neu: { bg: "var(--muted)", color: "var(--muted-foreground)" },
  }[tone];
  return (
    <span
      className="inline-flex items-center px-[8px] h-[22px] font-['Sarabun',sans-serif]"
      style={{
        borderRadius: "var(--radius-button)",
        fontSize: "var(--text-sm)",
        fontWeight: 600,
        background: colors.bg,
        color: colors.color,
      }}
    >
      {children}
    </span>
  );
}

export function ProgressBar({ value, tone = "good" }: { value: number; tone?: "good" | "warn" | "bad" }) {
  const fill =
    tone === "good"
      ? "var(--chart-1)"
      : tone === "warn"
        ? "var(--caution)"
        : "var(--error-default)";
  return (
    <div className="flex-1 h-[8px] rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
      <div className="h-full rounded-full" style={{ width: `${Math.min(100, value)}%`, background: fill }} />
    </div>
  );
}

/** Claude-style KPI tile: label, large value, optional badge, caption. */
export function AimKpiCard({
  label,
  value,
  caption,
  badge,
  badgeTone = "good",
  bar,
  accent,
}: {
  label: string;
  value: string;
  caption?: string;
  badge?: string;
  badgeTone?: "good" | "warn" | "bad" | "neu";
  bar?: number;
  accent?: boolean;
}) {
  return (
    <div
      className="flex flex-col gap-[6px] p-[14px] min-w-0 relative overflow-hidden"
      style={surfaceCardStyle}
    >
      {accent && (
        <span
          className="absolute left-0 top-0 bottom-0 w-[3px]"
          style={{ background: "var(--chart-1)", borderRadius: "var(--radius) 0 0 var(--radius)" }}
        />
      )}
      <div className="flex items-start justify-between gap-[8px]">
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: "var(--text-sm)", lineHeight: "1.3" }}
        >
          {label}
        </p>
        {badge && <ToneTag tone={badgeTone}>{badge}</ToneTag>}
      </div>
      <p
        className="font-['Sarabun',sans-serif] text-foreground"
        style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: "1.1" }}
      >
        {value}
      </p>
      {typeof bar === "number" && (
        <div className="mt-[2px]">
          <ProgressBar value={bar} />
        </div>
      )}
      {caption && (
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: "12px", lineHeight: "1.35" }}
        >
          {caption}
        </p>
      )}
    </div>
  );
}
