import { useEffect, useState, type CSSProperties } from "react";
import {
  ReportPageShell,
  ReportSelect,
  ReportTableCard,
  Th,
  Td,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../../components/ReportPageShell";
import { STAT_ACCENTS } from "../../data/gapMeasurements.v2";
import {
  PATH_DATA,
  getConversionPathReport,
  type ConversionPathReport,
  type PathChip,
} from "../../data/conversionPaths";
import { PathTimeline } from "./PathTimeline";

function DriverTag({
  label,
  tone,
}: {
  label: string;
  tone: ConversionPathReport["rows"][number]["driverTone"];
}) {
  const styles: Record<typeof tone, CSSProperties> = {
    good: { background: "var(--success-bg)", color: "var(--success-default)" },
    ai: { background: "#DBEAFE", color: "#1E40AF" },
    neu: { background: "#E2E8F0", color: "#475569" },
    winner: {
      background: "linear-gradient(135deg, #EC4899, #F59E0B)",
      color: "#fff",
    },
    tvr: {
      background: "linear-gradient(135deg, #EC4899, #F59E0B)",
      color: "#fff",
    },
  };
  return (
    <span
      className="inline-flex items-center px-[8px] h-[22px] font-['Sarabun',sans-serif] whitespace-nowrap"
      style={{
        borderRadius: "var(--radius-button)",
        fontSize: "var(--text-sm)",
        fontWeight: 600,
        ...styles[tone],
      }}
    >
      {label}
    </span>
  );
}

function PathChips({ chips }: { chips: PathChip[] }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-[4px]">
      {chips.map((c, i) => (
        <span key={`${c.label}-${i}`} className="inline-flex items-center gap-[4px]">
          <span
            className="inline-flex items-center font-['Sarabun',sans-serif] whitespace-nowrap"
            style={{
              background: c.bg,
              color: c.color,
              fontSize: 12,
              fontWeight: c.bold ? 700 : 600,
              padding: "2px 8px",
              borderRadius: 999,
              border: c.dashed ? "1px dashed #A855F7" : undefined,
            }}
          >
            {c.label}
          </span>
          {i < chips.length - 1 && (
            <span className="text-muted-foreground" style={{ fontSize: 12 }}>
              →
            </span>
          )}
        </span>
      ))}
      <span className="text-muted-foreground mx-[2px]" style={{ fontSize: 12 }}>
        →
      </span>
      <span
        className="inline-flex items-center font-['Sarabun',sans-serif]"
        style={{
          border: "1px solid var(--border)",
          background: "var(--muted)",
          color: "var(--muted-foreground)",
          fontSize: 11,
          fontWeight: 700,
          padding: "2px 8px",
          borderRadius: 2,
          letterSpacing: "0.04em",
        }}
      >
        SALE
      </span>
    </span>
  );
}

function PathTabs({
  tabs,
  activeKey,
  onSelect,
}: {
  tabs: { key: string; label: string }[];
  activeKey: string;
  onSelect: (key: string) => void;
}) {
  return (
    <div
      className="flex gap-[4px] p-[4px] shrink-0"
      style={{
        background: "var(--secondary)",
        borderRadius: 999,
      }}
    >
      {tabs.map((tab) => {
        const on = tab.key === activeKey;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelect(tab.key)}
            className="font-['Sarabun',sans-serif] cursor-pointer border-0"
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 600,
              color: on ? "var(--foreground)" : "var(--muted-foreground)",
              background: on ? "var(--card)" : "transparent",
              boxShadow: on ? "0 1px 3px rgba(0,0,0,.08)" : undefined,
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Conversion Paths 1–4 — ported from gap_reports_with_content.html funnels1–4.
 */
export function ConversionPathsReportPage({ slug }: { slug: string }) {
  const report = getConversionPathReport(slug);
  const [period, setPeriod] = useState("Jan 2026");
  const [activePath, setActivePath] = useState(report?.defaultPathKey ?? "");

  useEffect(() => {
    if (report) setActivePath(report.defaultPathKey);
  }, [report]);

  if (!report) return null;

  const nodes = PATH_DATA[activePath] ?? [];

  return (
    <ReportPageShell
      title={report.title}
      subtitle={report.subtitle}
      breadcrumbs={[
        { label: "Optimize", to: "/optimize/measurements/total-value-score" },
        { label: "Conversion" },
        { label: report.navLabel },
      ]}
      actions={
        <ReportSelect
          value={period}
          onChange={setPeriod}
          options={[
            { value: "Jan 2026", label: "Jan 2026" },
            { value: "Dec 2025", label: "Dec 2025" },
            { value: "Last 90 days", label: "Last 90 days" },
          ]}
        />
      }
    >
      <div className="grid grid-cols-4 gap-[12px] w-full">
        {report.stats.map((stat, i) => {
          const compact = stat.value.length > 18;
          return (
            <div key={stat.label} className="flex flex-col gap-[6px] min-w-0">
              <div className="p-[16px] flex-1 relative overflow-hidden" style={surfaceCardStyle}>
                <span
                  className="absolute left-0 top-0 bottom-0 w-[3px]"
                  style={{ background: STAT_ACCENTS[i % STAT_ACCENTS.length] }}
                />
                <p
                  className="font-['Sarabun',sans-serif] text-muted-foreground mb-[8px]"
                  style={{ fontSize: "var(--text-sm)" }}
                >
                  {stat.label}
                </p>
                <p
                  className="font-['Sarabun',sans-serif]"
                  style={{
                    fontSize: compact ? 16 : "var(--text-3xl)",
                    fontWeight: 700,
                    lineHeight: 1.25,
                    color: STAT_ACCENTS[i % STAT_ACCENTS.length],
                  }}
                >
                  {stat.value}
                  {stat.unit ? (
                    <span
                      className="font-['Sarabun',sans-serif] text-muted-foreground ml-[6px]"
                      style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}
                    >
                      {stat.unit}
                    </span>
                  ) : null}
                </p>
              </div>
              <span
                className="font-['Sarabun',sans-serif] px-[4px]"
                style={{
                  fontSize: "var(--text-sm)",
                  fontWeight: 500,
                  color: stat.deltaUp ? "var(--success-default)" : "var(--error-default, #991B1B)",
                }}
              >
                {stat.delta}
              </span>
            </div>
          );
        })}
      </div>

      <div className="w-full p-[20px]" style={surfaceCardStyle}>
        <div className="flex flex-wrap items-start justify-between gap-[12px] mb-[8px]">
          <div className="min-w-0">
            <p className="text-foreground mb-[4px]" style={widgetTitleStyle}>
              {report.timelineTitle}
            </p>
            <p
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-sm)", lineHeight: 1.4 }}
            >
              {report.timelineSubtitle}
            </p>
          </div>
          <PathTabs tabs={report.tabs} activeKey={activePath} onSelect={setActivePath} />
        </div>
        <PathTimeline nodes={nodes} tall={report.tallTimeline} />
      </div>

      <ReportTableCard title="Top Observed Conversion Paths">
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground mb-[12px]"
          style={{ fontSize: "var(--text-sm)", lineHeight: 1.4 }}
        >
          {report.tableSubtitle}
        </p>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>Conversion Path Sequence</Th>
              <Th>Conversions</Th>
              <Th>Revenue</Th>
              <Th>Attributed ROAS</Th>
              <Th>Primary Driver</Th>
            </tr>
          </thead>
          <tbody>
            {report.rows.map((row) => {
              const selected = row.pathKey === activePath;
              return (
                <tr
                  key={row.pathKey}
                  onClick={() => setActivePath(row.pathKey)}
                  className="cursor-pointer"
                  style={{
                    background: selected ? "var(--sidebar-accent)" : undefined,
                  }}
                >
                  <Td>
                    <PathChips chips={row.chips} />
                  </Td>
                  <Td>
                    <span style={{ fontWeight: 600 }}>{row.conversions}</span>
                  </Td>
                  <Td>
                    <span style={{ fontWeight: 600 }}>{row.revenue}</span>
                  </Td>
                  <Td>{row.roas}</Td>
                  <Td>
                    <DriverTag label={row.driver} tone={row.driverTone} />
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </ReportTableCard>
    </ReportPageShell>
  );
}
