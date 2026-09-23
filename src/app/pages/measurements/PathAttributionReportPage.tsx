import { useState } from "react";
import {
  AimKpiCard,
  ChartBlock,
  InsightBox,
  MeasurementShell,
} from "./MeasurementChrome.v3";
import {
  chartTokens,
  surfaceCardStyle,
} from "../../components/ReportPageShell";
import {
  pathAttributionIntro,
  pathAttributionStats,
  pathModelCompare,
  pathPatterns,
} from "../../data/claudeInfluenceMeasurements";

type PathTone = "ai" | "partner" | "direct" | "purchase" | "other";

/**
 * Path & Attribution — Claude AIInfluenceMeasurement.dc.html (screen 4)
 * Distinct from Influence Index: AI-touch path mix + credit model compare.
 * Anchored to AIM Index AI-origin conversions (1,211) — not catalog stubs (2.1M paths).
 */
export function PathAttributionReportPage() {
  const [period, setPeriod] = useState("January 2026");
  const maxShare = Math.max(...pathPatterns.map((p) => p.share));

  return (
    <MeasurementShell
      title="Path & Attribution"
      subtitle={pathAttributionIntro.headline}
      period={period}
      onPeriodChange={setPeriod}
    >
      <div className="w-full p-[16px]" style={surfaceCardStyle}>
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: "var(--text-base)", lineHeight: "1.5" }}
        >
          {pathAttributionIntro.body}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[12px] w-full">
        {pathAttributionStats.map((stat) => (
          <AimKpiCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            caption={stat.delta}
            accent
          />
        ))}
      </div>

      <ChartBlock
        title="Most common AI-touch paths"
        subtitle="Normalized sequences among AI-origin conversions (n = 1,211). Credit shifts are observational vs last-click."
      >
        <div className="flex flex-col">
          {pathPatterns.map((row) => {
            const steps = patternToSteps(row.pattern);
            return (
              <div
                key={row.pattern}
                className="flex items-center gap-[16px] py-[12px] w-full"
                style={{ borderBottom: "1px solid var(--border-default)" }}
              >
                <div className="flex items-center gap-[6px] flex-wrap min-w-0 flex-[1.4]">
                  {steps.map((step, i) => (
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
                <div className="flex items-center gap-[12px] shrink-0 w-[260px]">
                  <div
                    className="flex-1 h-[8px] overflow-hidden"
                    style={{
                      background: "var(--background-dimmed, var(--muted))",
                      borderRadius: "var(--radius-button)",
                    }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: `${(row.share / maxShare) * 100}%`,
                        background:
                          row.shift === "Baseline" ? "var(--chart-4)" : chartTokens.primary,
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
                </div>
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground w-[110px] text-right shrink-0"
                  style={{ fontSize: "var(--text-sm)" }}
                >
                  {row.shift}
                </span>
              </div>
            );
          })}
        </div>
      </ChartBlock>

      <ChartBlock
        title="Credit model comparison"
        subtitle="Partner vs AI-touch share under alternate attribution models"
      >
        <div className="flex flex-col gap-[14px]">
          {pathModelCompare.map((row) => (
            <div key={row.model} className="flex flex-col gap-[6px]">
              <div className="flex items-center justify-between">
                <span
                  className="font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}
                >
                  {row.model}
                </span>
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: "12px" }}
                >
                  Partner {row.partnerShare}% · AI {row.aiShare}% · Other {row.other}%
                </span>
              </div>
              <div
                className="flex w-full h-[18px] overflow-hidden"
                style={{ borderRadius: "var(--radius-button)" }}
              >
                <div style={{ width: `${row.partnerShare}%`, background: "var(--chart-1)" }} />
                <div style={{ width: `${row.aiShare}%`, background: "var(--chart-2)" }} />
                <div style={{ width: `${row.other}%`, background: "var(--chart-3)" }} />
              </div>
            </div>
          ))}
          <div className="flex flex-wrap gap-[14px] mt-[4px]">
            <LegendDot color="var(--chart-1)" label="Partner" />
            <LegendDot color="var(--chart-2)" label="AI touch" />
            <LegendDot color="var(--chart-3)" label="Other" />
          </div>
        </div>
      </ChartBlock>

      <InsightBox label="Observational only">
        Path credit shifts are observational participation measures — not causal, incremental, or
        payout recommendations. Pair with AI Influence Index before enabling bonus or crediting
        policies.
      </InsightBox>
    </MeasurementShell>
  );
}

function patternToSteps(pattern: string): { label: string; tone: PathTone }[] {
  const map: Record<string, { label: string; tone: PathTone }[]> = {
    "AI → Partner → Purchase": [
      { label: "AI", tone: "ai" },
      { label: "Partner", tone: "partner" },
      { label: "Purchase", tone: "purchase" },
    ],
    "Partner → AI → Purchase": [
      { label: "Partner", tone: "partner" },
      { label: "AI", tone: "ai" },
      { label: "Purchase", tone: "purchase" },
    ],
    "AI → Direct → Purchase": [
      { label: "AI", tone: "ai" },
      { label: "Direct", tone: "direct" },
      { label: "Purchase", tone: "purchase" },
    ],
    "Multi-partner + AI": [
      { label: "Partner", tone: "partner" },
      { label: "AI", tone: "ai" },
      { label: "Partner", tone: "partner" },
      { label: "Purchase", tone: "purchase" },
    ],
    "Last-click only (no AI)": [
      { label: "Last-click", tone: "other" },
      { label: "Purchase", tone: "purchase" },
    ],
  };
  return map[pattern] ?? [{ label: pattern, tone: "other" }];
}

function PathPill({ step }: { step: { label: string; tone: PathTone } }) {
  const colors: Record<PathTone, string> = {
    ai: "var(--chart-2)",
    partner: "var(--chart-1)",
    direct: "var(--muted-foreground)",
    purchase: "var(--foreground)",
    other: "var(--chart-4)",
  };
  return (
    <span
      className="inline-flex items-center gap-[6px] px-[10px] h-[26px] font-['Sarabun',sans-serif]"
      style={{
        borderRadius: "var(--radius-button)",
        border: "1px solid var(--border-default)",
        background: "var(--background-on-surface)",
        fontSize: "12px",
        fontWeight: 600,
      }}
    >
      <span className="w-[8px] h-[8px] rounded-full" style={{ background: colors[step.tone] }} />
      {step.label}
    </span>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-[6px] font-['Sarabun',sans-serif] text-muted-foreground"
      style={{ fontSize: "12px" }}
    >
      <span className="w-[8px] h-[8px] rounded-sm" style={{ background: color }} />
      {label}
    </span>
  );
}
