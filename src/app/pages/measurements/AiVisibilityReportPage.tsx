/* v3-bust */
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartBlock,
  MeasurementShell,
  ProgressBar,
  StatRow,
  ToneTag,
} from "./MeasurementChrome.v3";
import {
  ReportTableCard,
  Th,
  Td,
  chartTokens,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../../components/ReportPageShell";
import {
  aiCiteTrend,
  aiLlmDonut,
  aiPartnerRows,
  aiSurfaces,
  aiVisibilityStats,
  aiZcBar,
} from "../../data/gapMeasurements.v2";

/**
 * AI Visibility & Zero-Click — ported from gap_reports_with_content.html view-ai.
 */
export function AiVisibilityReportPage() {
  const [period, setPeriod] = useState("Jan 2026");

  return (
    <MeasurementShell
      title="AI Visibility"
      subtitle="AI Visibility & Zero-Click — how often your brand and partners appear in LLM answers and zero-click surfaces."
      period={period}
      onPeriodChange={setPeriod}
    >
      <StatRow stats={aiVisibilityStats} />

      <div className="grid grid-cols-2 gap-[12px] w-full">
        <ChartBlock
          title="LLM Citation Volume Over Time"
          subtitle="Daily citations across all monitored AI platforms"
        >
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={aiCiteTrend} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray={chartTokens.gridDash}
                stroke={chartTokens.gridStroke}
                vertical={false}
              />
              <XAxis dataKey="day" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
              <YAxis
                tick={chartTokens.axisTick}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${v}K`}
              />
              <Tooltip
                contentStyle={chartTokens.tooltipStyle}
                labelStyle={chartTokens.tooltipLabelStyle}
                itemStyle={chartTokens.tooltipItemStyle}
                formatter={(v: number) => [`${v}K`, undefined]}
              />
              <Legend wrapperStyle={chartTokens.legendStyle} />
              <Line
                type="monotone"
                dataKey="ChatGPT"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0, fill: "var(--chart-1)" }}
              />
              <Line
                type="monotone"
                dataKey="Gemini"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0, fill: "var(--chart-2)" }}
              />
              <Line
                type="monotone"
                dataKey="Perplexity"
                stroke="var(--chart-3)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0, fill: "var(--chart-3)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartBlock>

        <ChartBlock
          title="Citations by LLM Platform"
          subtitle="Share of total AI citations by source this period"
        >
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={aiLlmDonut}
                dataKey="value"
                nameKey="name"
                cx="42%"
                cy="50%"
                innerRadius={58}
                outerRadius={88}
                paddingAngle={2}
              >
                {aiLlmDonut.map((_, i) => (
                  <Cell key={i} fill={chartTokens.series[i % chartTokens.series.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={chartTokens.tooltipStyle}
                formatter={(v: number, name: string) => [`${v}%`, name]}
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

      <ChartBlock
        title="Zero-Click vs Last-Click Revenue Attribution"
        subtitle="Estimated revenue influenced by zero-click paths vs traditional last-click attribution"
      >
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={aiZcBar} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray={chartTokens.gridDash}
              stroke={chartTokens.gridStroke}
              vertical={false}
            />
            <XAxis dataKey="week" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
            <YAxis
              tick={chartTokens.axisTick}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `$${v}M`}
            />
            <Tooltip
              contentStyle={chartTokens.tooltipStyle}
              labelStyle={chartTokens.tooltipLabelStyle}
              itemStyle={chartTokens.tooltipItemStyle}
              formatter={(v: number) => [`$${v}M`, undefined]}
            />
            <Legend wrapperStyle={chartTokens.legendStyle} />
            <Bar dataKey="lastClick" name="Last-Click Revenue" fill="var(--chart-1)" radius={[5, 5, 0, 0]} />
            <Bar
              dataKey="zeroClick"
              name="Zero-Click Influenced"
              fill="var(--chart-2)"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartBlock>

      <div className="w-full">
        <p className="text-foreground mb-[12px]" style={widgetTitleStyle}>
          AI Surface Coverage
        </p>
        <div className="grid grid-cols-3 gap-[12px]">
          {aiSurfaces.map((s) => (
            <div key={s.name} className="p-[16px] flex flex-col gap-[8px]" style={surfaceCardStyle}>
              <span className="text-foreground" style={widgetTitleStyle}>
                {s.name}
              </span>
              <span
                className="font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: "var(--text-lg)", fontWeight: 700 }}
              >
                {s.citations}
              </span>
              <span
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: "var(--text-sm)" }}
              >
                Monthly citations
              </span>
              <ProgressBar
                value={s.score}
                tone={s.score >= 60 ? "good" : s.score >= 40 ? "warn" : "bad"}
              />
              <span
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: "var(--text-sm)" }}
              >
                Visibility score: {s.score}/100
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full overflow-hidden" style={surfaceCardStyle}>
        <ReportTableCard
          title="Top Partners by AI Visibility Score"
          count={aiPartnerRows.length}
          countLabel="partners"
        >
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground px-[20px] pb-[10px]"
            style={{ fontSize: "var(--text-sm)" }}
          >
            Partners whose content generates the most LLM citations and zero-click influenced revenue
          </p>
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <Th>Partner</Th>
                <Th>AI Visibility Score</Th>
                <Th>LLM Citations</Th>
                <Th>Zero-Click Assist Rate</Th>
                <Th>Content Structured for AI</Th>
                <Th align="right">Est. ZC Revenue</Th>
              </tr>
            </thead>
            <tbody>
              {aiPartnerRows.map((row) => (
                <tr
                  key={row.partner}
                  className="hover:bg-muted/30"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <Td bold>{row.partner}</Td>
                  <Td>
                    <ToneTag tone={Number(row.score) >= 84 ? "good" : "warn"}>{row.score}</ToneTag>
                  </Td>
                  <Td>{row.citations}</Td>
                  <Td>{row.assistRate}</Td>
                  <Td>
                    <ToneTag tone={row.structuredTone}>{row.structured}</ToneTag>
                  </Td>
                  <Td align="right" bold>
                    {row.zcRevenue}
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
