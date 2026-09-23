import { type ReactNode } from "react";
import {
  ReportPageShell,
  ReportSelect,
  ReportFilterButton,
  ChartCard,
  StatCard,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../../components/ReportPageShell";
import { STAT_ACCENTS } from "../../data/gapMeasurements.v2";

/**
 * Shared Brand chrome for Claude AIInfluenceMeasurement.dc.html ports.
 * Keeps ReportPageShell / Styleguide V2 tokens while mirroring Claude AIM
 * context bar (Adidas · Program Performance · AIM v0.1) and action row.
 * v2 — restore StatRow for gap measurement pages (unblocks Optimize module graph).
 */

const AIM_CONTEXT = {
  brand: "Adidas",
  program: "Program Performance",
  category: "Running shoes",
  sources: "All approved",
  methodology: "Methodology AIM v0.1",
} as const;

export function MeasurementShell({
  title,
  subtitle,
  period,
  onPeriodChange,
  children,
}: {
  title: string;
  subtitle: string;
  period: string;
  onPeriodChange: (v: string) => void;
  children: ReactNode;
}) {
  return (
    <ReportPageShell
      title={title}
      subtitle={subtitle}
      breadcrumbs={[
        { label: "Optimize", to: "/optimize/total-value" },
        { label: "Measurements & Signals" },
        { label: title },
      ]}
      actions={
        <div className="flex items-center gap-[8px]">
          <ReportSelect
            value={period}
            onChange={onPeriodChange}
            options={[
              { value: "January 2026", label: "January 2026" },
              { value: "December 2025", label: "December 2025" },
              { value: "Last 90 days", label: "Last 90 days" },
            ]}
          />
          <ReportFilterButton type="button">Methodology</ReportFilterButton>
          <button
            type="button"
            className="inline-flex h-[40px] items-center px-[16px] font-['Sarabun',sans-serif]"
            style={{
              borderRadius: "var(--radius-button)",
              background: "var(--primary)",
              color: "var(--primary-foreground)",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Export report
          </button>
        </div>
      }
    >
      <AimContextBar />
      {children}
    </ReportPageShell>
  );
}

/** Claude AIM filter / context strip under the page title. */
export function AimContextBar() {
  return (
    <div
      className="w-full flex flex-wrap items-center gap-[10px] px-[14px] py-[10px]"
      style={{
        ...surfaceCardStyle,
        background: "var(--background-dimmed, var(--muted))",
      }}
    >
      <span
        className="inline-flex items-center gap-[8px] px-[10px] h-[28px] font-['Sarabun',sans-serif] text-foreground"
        style={{
          borderRadius: "var(--radius-button)",
          background: "var(--background-on-surface)",
          border: "1px solid var(--border-default)",
          fontSize: "var(--text-sm)",
          fontWeight: 700,
        }}
      >
        <span
          className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full"
          style={{ background: "var(--foreground)", color: "var(--background)", fontSize: "10px" }}
        >
          A
        </span>
        {AIM_CONTEXT.brand}
      </span>
      <span className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: "var(--text-sm)" }}>
        · Program <span className="text-foreground" style={{ fontWeight: 600 }}>{AIM_CONTEXT.program.replace("Program ", "")}</span>
        {" · "}Category <span className="text-foreground" style={{ fontWeight: 600 }}>{AIM_CONTEXT.category}</span>
        {" · "}Sources <span className="text-foreground" style={{ fontWeight: 600 }}>{AIM_CONTEXT.sources}</span>
      </span>
      <span
        className="ml-auto inline-flex items-center px-[10px] h-[26px] font-['Sarabun',sans-serif]"
        style={{
          borderRadius: "var(--radius-button)",
          background: "var(--accent-bg, var(--muted))",
          color: "var(--accent)",
          fontSize: "var(--text-sm)",
          fontWeight: 600,
        }}
      >
        {AIM_CONTEXT.methodology}
      </span>
    </div>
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
