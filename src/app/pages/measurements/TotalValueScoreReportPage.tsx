import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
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
  scoreBench,
  scoreComponentRows,
  scoreComposition,
  scoreTrend,
} from "../../data/gapMeasurements.v2";

/**
 * Total Value Score — ported from gap_reports_with_content.html view-score.
 */
export function TotalValueScoreReportPage() {
  const [period, setPeriod] = useState("Jan 2026");

  return (
    <MeasurementShell
      title="Total Value Score"
      subtitle="1,000-point program score across conversion, brand, AI, and multi-touch pillars."
      period={period}
      onPeriodChange={setPeriod}
    >
      <div className="grid grid-cols-[280px_1fr] gap-[12px] w-full">
        <div
          className="flex flex-col items-center justify-center gap-[10px] p-[24px]"
          style={surfaceCardStyle}
        >
          <p className="text-foreground" style={widgetTitleStyle}>
            Total Program Value Score
          </p>
          <div className="relative w-[164px] h-[164px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: "score", value: 847 },
                    { name: "rest", value: 153 },
                  ]}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={78}
                  startAngle={90}
                  endAngle={-270}
                  strokeWidth={0}
                >
                  <Cell fill="var(--chart-1)" />
                  <Cell fill="var(--muted)" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span
                className="font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: "32px", fontWeight: 800, lineHeight: 1 }}
              >
                847
              </span>
              <span
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}
              >
                /1000
              </span>
            </div>
          </div>
          <span
            className="font-['Sarabun',sans-serif]"
            style={{ fontSize: "var(--text-sm)", color: "var(--success-default)" }}
          >
            ↑ +34 pts vs last period
          </span>
          <span
            className="font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-sm)" }}
          >
            Rating: <strong className="text-foreground">Excellent</strong>
          </span>
        </div>

        <ChartBlock
          title="Score Composition"
          subtitle="Contribution of each pillar toward your 1,000-point Total Value Score"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              data={scoreComposition}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray={chartTokens.gridDash}
                stroke={chartTokens.gridStroke}
                horizontal={false}
              />
              <XAxis type="number" domain={[0, 300]} tick={chartTokens.axisTick} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey="pillar"
                width={110}
                tick={chartTokens.axisTick}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={chartTokens.tooltipStyle} formatter={(v: number) => [`${v} pts`, "Score"]} />
              <Bar dataKey="pts" radius={[0, 6, 6, 0]}>
                {scoreComposition.map((_, i) => (
                  <Cell key={i} fill={chartTokens.series[i % chartTokens.series.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBlock>
      </div>

      <div className="grid grid-cols-2 gap-[12px] w-full">
        <ChartBlock
          title="Score Trend — 12 Months"
          subtitle="Total Value Score trajectory over the past year"
        >
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={scoreTrend} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray={chartTokens.gridDash}
                stroke={chartTokens.gridStroke}
                vertical={false}
              />
              <XAxis dataKey="month" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
              <YAxis
                domain={[620, "auto"]}
                tick={chartTokens.axisTick}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={chartTokens.tooltipStyle} />
              <Line
                type="monotone"
                dataKey="score"
                name="Score"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={{ r: 3, fill: "var(--chart-1)", strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartBlock>

        <ChartBlock
          title="Competitive Benchmark"
          subtitle="Your Total Value Score vs industry peers and segment average"
        >
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={scoreBench}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray={chartTokens.gridDash}
                stroke={chartTokens.gridStroke}
                horizontal={false}
              />
              <XAxis type="number" domain={[0, 1000]} tick={chartTokens.axisTick} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey="name"
                width={100}
                tick={chartTokens.axisTick}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={chartTokens.tooltipStyle} />
              <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                {scoreBench.map((row) => (
                  <Cell
                    key={row.name}
                    fill={row.highlight ? "var(--chart-1)" : "var(--muted-foreground)"}
                    fillOpacity={row.highlight ? 1 : 0.45}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBlock>
      </div>

      <div className="w-full overflow-hidden" style={surfaceCardStyle}>
        <ReportTableCard title="Score Component Breakdown">
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground px-[20px] pb-[10px]"
            style={{ fontSize: "var(--text-sm)" }}
          >
            Every metric contributing to the Total Value Score, with benchmark comparison and trend
            direction
          </p>
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <Th>Pillar</Th>
                <Th>Component</Th>
                <Th>Raw Value</Th>
                <Th>Score Contribution</Th>
                <Th>vs Benchmark</Th>
                <Th>Trend</Th>
              </tr>
            </thead>
            <tbody>
              {scoreComponentRows.map((row, i) =>
                row.kind === "group" ? (
                  <tr key={`g-${i}`} style={{ background: "var(--muted)" }}>
                    <td
                      colSpan={6}
                      className="px-[16px] py-[10px] font-['Sarabun',sans-serif] text-foreground"
                      style={{ fontSize: "var(--text-sm)", fontWeight: 700 }}
                    >
                      {row.pillar}
                    </td>
                  </tr>
                ) : (
                  <tr
                    key={`r-${i}`}
                    className="hover:bg-muted/30"
                    style={{ borderBottom: "1px solid var(--border)" }}
                  >
                    <Td muted>{row.pillar}</Td>
                    <Td>{row.component}</Td>
                    <Td bold>{row.raw}</Td>
                    <Td>{row.score}</Td>
                    <Td>
                      <span
                        style={{
                          color:
                            row.tone === "up"
                              ? "var(--success-default)"
                              : row.tone === "dn"
                                ? "var(--error-default)"
                                : "var(--muted-foreground)",
                        }}
                      >
                        {row.vsBench}
                      </span>
                    </Td>
                    <Td>
                      <span
                        style={{
                          color:
                            row.tone === "up"
                              ? "var(--success-default)"
                              : row.tone === "dn"
                                ? "var(--error-default)"
                                : "var(--muted-foreground)",
                        }}
                      >
                        {row.trend}
                      </span>
                    </Td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </ReportTableCard>
      </div>
    </MeasurementShell>
  );
}
