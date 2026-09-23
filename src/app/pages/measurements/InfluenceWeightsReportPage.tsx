import { useMemo, useState } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartBlock, MeasurementShell } from "./MeasurementChrome.v3";
import {
  ReportTableCard,
  Th,
  Td,
  chartTokens,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../../components/ReportPageShell";
import {
  computeAdjustedScore,
  rankPartners,
  weightDefaults,
  weightPresets,
} from "../../data/gapMeasurements.v2";

type Weights = { conv: number; brand: number; ai: number; mt: number };
type PresetKey = keyof typeof weightPresets;

/**
 * Influence Weighting Studio — ported from gap_reports_with_content.html view-weights.
 */
export function InfluenceWeightsReportPage() {
  const [period, setPeriod] = useState("Jan 2026");
  const [weights, setWeights] = useState<Weights>({ ...weightDefaults });
  const [activePreset, setActivePreset] = useState<PresetKey | null>("balanced");

  const total = weights.conv + weights.brand + weights.ai + weights.mt;
  const adjusted = useMemo(() => computeAdjustedScore(weights), [weights]);
  const delta = adjusted - 847;
  const ranked = useMemo(() => rankPartners(weights), [weights]);

  const donutData = [
    { name: "Conversion", value: weights.conv },
    { name: "Brand Influence", value: weights.brand },
    { name: "AI / Zero-Click", value: weights.ai },
    { name: "Multi-Touch", value: weights.mt },
  ];

  function matchPreset(w: Weights): PresetKey | null {
    for (const key of Object.keys(weightPresets) as PresetKey[]) {
      const p = weightPresets[key];
      if (p.conv === w.conv && p.brand === w.brand && p.ai === w.ai && p.mt === w.mt) return key;
    }
    return null;
  }

  function setWeight(key: keyof Weights, value: number) {
    const next = { ...weights, [key]: value };
    setWeights(next);
    setActivePreset(matchPreset(next));
  }

  function applyPreset(key: PresetKey) {
    const p = weightPresets[key];
    setWeights({ conv: p.conv, brand: p.brand, ai: p.ai, mt: p.mt });
    setActivePreset(key);
  }

  const sliders: { key: keyof Weights; label: string; desc: string }[] = [
    {
      key: "conv",
      label: "Conversion (Last-Click)",
      desc: "Direct attributable sales via last-click tracking",
    },
    {
      key: "brand",
      label: "Brand Influence",
      desc: "Impressions, engagement, EMV, brand lift signals",
    },
    {
      key: "ai",
      label: "AI / Zero-Click",
      desc: "LLM citations, AI visibility score, zero-click assisted revenue",
    },
    {
      key: "mt",
      label: "Multi-Touch Assist",
      desc: "Assisted conversions, halo effect, path contribution",
    },
  ];

  return (
    <MeasurementShell
      title="Influence Weights"
      subtitle="Influence Weighting Studio — configure signal weights that reshape Total Value Score."
      period={period}
      onPeriodChange={setPeriod}
    >
      <div className="grid grid-cols-2 gap-[12px] w-full">
        <div className="p-[20px] flex flex-col gap-[14px]" style={surfaceCardStyle}>
          <div>
            <p className="text-foreground mb-[4px]" style={widgetTitleStyle}>
              Value Weight Configuration
            </p>
            <p
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-sm)" }}
            >
              Adjust the relative weight of each signal to reflect your measurement strategy
            </p>
          </div>
          {sliders.map((s) => (
            <div key={s.key} className="flex flex-col gap-[6px]">
              <div className="flex items-center justify-between">
                <span className="text-foreground" style={widgetTitleStyle}>
                  {s.label}
                </span>
                <span
                  className="font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: "var(--text-base)", fontWeight: 700 }}
                >
                  {weights[s.key]}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={weights[s.key]}
                onChange={(e) => setWeight(s.key, Number(e.target.value))}
                className="w-full accent-[var(--chart-1)]"
                aria-label={s.label}
              />
              <span
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: "var(--text-sm)" }}
              >
                {s.desc}
              </span>
            </div>
          ))}
          <div
            className="flex items-center justify-between px-[14px] py-[11px]"
            style={{
              borderRadius: "var(--radius)",
              border: "1px solid var(--border-default)",
              background: "var(--muted)",
            }}
          >
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-sm)" }}
            >
              Total Weight
            </span>
            <span
              className="font-['Sarabun',sans-serif]"
              style={{
                fontSize: "16px",
                fontWeight: 800,
                color: total === 100 ? "var(--success-default)" : "var(--error-default)",
              }}
            >
              {total}%
            </span>
          </div>
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-sm)" }}
          >
            ⚠ Weights must sum to 100%. Adjust sliders to reallocate.
          </p>
        </div>

        <div className="flex flex-col gap-[12px]">
          <div className="p-[20px]" style={surfaceCardStyle}>
            <p className="text-foreground mb-[4px]" style={widgetTitleStyle}>
              Adjusted Total Value Score
            </p>
            <p
              className="font-['Sarabun',sans-serif] text-muted-foreground mb-[14px]"
              style={{ fontSize: "var(--text-sm)" }}
            >
              How your weight configuration changes the overall program score
            </p>
            <div className="flex items-center gap-[20px]">
              <div className="text-center">
                <div
                  className="font-['Sarabun',sans-serif] text-muted-foreground mb-[4px]"
                  style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.06em" }}
                >
                  CURRENT
                </div>
                <div
                  className="font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: "38px", fontWeight: 800, letterSpacing: "-1.5px" }}
                >
                  847
                </div>
              </div>
              <div className="text-muted-foreground" style={{ fontSize: "22px" }}>
                →
              </div>
              <div className="text-center">
                <div
                  className="font-['Sarabun',sans-serif] text-muted-foreground mb-[4px]"
                  style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.06em" }}
                >
                  ADJUSTED
                </div>
                <div
                  className="font-['Sarabun',sans-serif]"
                  style={{
                    fontSize: "38px",
                    fontWeight: 800,
                    letterSpacing: "-1.5px",
                    color: "var(--chart-1)",
                  }}
                >
                  {adjusted}
                </div>
              </div>
              <div className="text-center ml-[4px]">
                <div
                  className="font-['Sarabun',sans-serif] text-muted-foreground mb-[4px]"
                  style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.06em" }}
                >
                  DELTA
                </div>
                <div
                  className="font-['Sarabun',sans-serif]"
                  style={{
                    fontSize: "22px",
                    fontWeight: 800,
                    color: delta >= 0 ? "var(--success-default)" : "var(--error-default)",
                  }}
                >
                  {delta >= 0 ? "+" : ""}
                  {delta} pts
                </div>
              </div>
            </div>
          </div>

          <ChartBlock
            title="Weight Distribution"
            subtitle="Visual breakdown of your current weight settings"
          >
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={donutData}
                  dataKey="value"
                  nameKey="name"
                  cx="40%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={68}
                  paddingAngle={2}
                >
                  {donutData.map((_, i) => (
                    <Cell key={i} fill={chartTokens.series[i % chartTokens.series.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={chartTokens.tooltipStyle}
                  formatter={(v: number) => [`${v}%`, undefined]}
                />
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  wrapperStyle={chartTokens.legendStyle}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartBlock>
        </div>
      </div>

      <div className="w-full p-[20px]" style={surfaceCardStyle}>
        <p className="text-foreground mb-[4px]" style={widgetTitleStyle}>
          Preset Measurement Scenarios
        </p>
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground mb-[12px]"
          style={{ fontSize: "var(--text-sm)" }}
        >
          Apply an industry-recommended configuration as a starting point
        </p>
        <div className="grid grid-cols-4 gap-[12px]">
          {(Object.keys(weightPresets) as PresetKey[]).map((key) => {
            const p = weightPresets[key];
            const on = activePreset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => applyPreset(key)}
                className="text-left p-[14px] transition-colors"
                style={{
                  borderRadius: "var(--radius)",
                  border: on
                    ? "1px solid var(--chart-1)"
                    : "1px solid var(--border-default)",
                  background: on ? "var(--muted)" : "var(--background-on-surface)",
                }}
              >
                <div className="text-foreground mb-[4px]" style={widgetTitleStyle}>
                  {p.label}
                </div>
                <div
                  className="font-['Sarabun',sans-serif] text-muted-foreground"
                  style={{ fontSize: "var(--text-sm)" }}
                >
                  {p.detail}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full overflow-hidden" style={surfaceCardStyle}>
        <ReportTableCard title="Partner Ranking Impact" count={ranked.length} countLabel="partners">
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground px-[20px] pb-[10px]"
            style={{ fontSize: "var(--text-sm)" }}
          >
            How your weight configuration shifts partner performance rankings — partners with strong
            AI & brand scores rise under influence-heavy models
          </p>
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <Th>Partner</Th>
                <Th>Conv. Score</Th>
                <Th>Brand Score</Th>
                <Th>AI Score</Th>
                <Th>Assist Score</Th>
                <Th>Baseline Rank</Th>
                <Th>Adjusted Rank</Th>
                <Th>Change</Th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-muted/30"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <Td bold>{row.partner}</Td>
                  <Td>{row.c}</Td>
                  <Td>{row.b}</Td>
                  <Td>{row.a}</Td>
                  <Td>{row.m}</Td>
                  <Td>#{row.baseline}</Td>
                  <Td>#{row.adjustedRank}</Td>
                  <Td>
                    <span
                      style={{
                        color:
                          row.change > 0
                            ? "var(--success-default)"
                            : row.change < 0
                              ? "var(--error-default)"
                              : "var(--muted-foreground)",
                        fontWeight: 600,
                      }}
                    >
                      {row.change > 0
                        ? `↑ +${row.change}`
                        : row.change < 0
                          ? `↓ ${row.change}`
                          : "—"}
                    </span>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableCard>
      </div>
    </MeasurementShell>
  );
}
