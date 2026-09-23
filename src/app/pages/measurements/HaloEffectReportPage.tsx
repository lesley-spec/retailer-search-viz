import { useState } from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
} from "recharts";
import { ChartBlock, MeasurementShell, StatRow } from "./MeasurementChrome.v3";
import {
  ReportTableCard,
  Th,
  Td,
  chartTokens,
  surfaceCardStyle,
} from "../../components/ReportPageShell";
import {
  haloAttrShift,
  haloCampaignRows,
  haloMainSeries,
  haloStats,
  haloTier,
} from "../../data/gapMeasurements.v2";

/**
 * Halo Effect & Organic Lift — ported from gap_reports_with_content.html view-halo.
 */
export function HaloEffectReportPage() {
  const [period, setPeriod] = useState("Jan 2026");

  return (
    <MeasurementShell
      title="Halo Effect"
      subtitle="Halo Effect & Organic Lift — organic and branded search lift after creator and partner activity."
      period={period}
      onPeriodChange={setPeriod}
    >
      <StatRow stats={haloStats} />

      <ChartBlock
        title="Creator Post Activity vs Branded Search Lift"
        subtitle="When creators post, here's what happens to branded search and direct traffic — avg 4-day lag shown"
      >
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={haloMainSeries} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray={chartTokens.gridDash}
              stroke={chartTokens.gridStroke}
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tick={chartTokens.axisTick}
              axisLine={chartTokens.axisLine}
              tickLine={false}
              interval={3}
            />
            <YAxis
              yAxisId="left"
              tick={chartTokens.axisTick}
              axisLine={false}
              tickLine={false}
              label={{
                value: "Posts",
                angle: -90,
                position: "insideLeft",
                style: { fill: "var(--muted-foreground)", fontSize: 11 },
              }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={chartTokens.axisTick}
              axisLine={false}
              tickLine={false}
              label={{
                value: "Search Index",
                angle: 90,
                position: "insideRight",
                style: { fill: "var(--muted-foreground)", fontSize: 11 },
              }}
            />
            <Tooltip
              contentStyle={chartTokens.tooltipStyle}
              labelStyle={chartTokens.tooltipLabelStyle}
              itemStyle={chartTokens.tooltipItemStyle}
            />
            <Legend wrapperStyle={chartTokens.legendStyle} />
            <Bar
              yAxisId="left"
              dataKey="posts"
              name="Creator Posts"
              fill="var(--chart-1)"
              fillOpacity={0.35}
              radius={[2, 2, 0, 0]}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="brandedSearch"
              name="Branded Search Index"
              stroke="var(--chart-2)"
              strokeWidth={2.5}
              dot={false}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="baseline"
              name="Baseline (no creators)"
              stroke="var(--chart-3)"
              strokeWidth={1.5}
              strokeDasharray="6 4"
              dot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartBlock>

      <div className="grid grid-cols-2 gap-[12px] w-full">
        <ChartBlock
          title="Halo Effect by Creator Tier"
          subtitle="Average organic traffic lift attributed to each creator tier"
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={haloTier} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray={chartTokens.gridDash}
                stroke={chartTokens.gridStroke}
                vertical={false}
              />
              <XAxis dataKey="tier" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
              <YAxis
                tick={chartTokens.axisTick}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `+${v}%`}
              />
              <Tooltip
                contentStyle={chartTokens.tooltipStyle}
                formatter={(v: number) => [`+${v}%`, "Organic Lift"]}
              />
              <Bar dataKey="lift" name="Organic Lift %" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBlock>

        <ChartBlock
          title="Traffic Attribution Shift"
          subtitle="Traffic source composition before vs during creator activity period"
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={haloAttrShift} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray={chartTokens.gridDash}
                stroke={chartTokens.gridStroke}
                vertical={false}
              />
              <XAxis dataKey="period" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
              <YAxis
                tick={chartTokens.axisTick}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${v}%`}
              />
              <Tooltip
                contentStyle={chartTokens.tooltipStyle}
                formatter={(v: number) => [`${v}%`, undefined]}
              />
              <Legend wrapperStyle={chartTokens.legendStyle} />
              <Bar dataKey="Direct" stackId="a" fill="var(--chart-1)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Organic" stackId="a" fill="var(--chart-2)" />
              <Bar dataKey="Paid" stackId="a" fill="var(--chart-3)" />
              <Bar dataKey="Referral" stackId="a" fill="var(--chart-4)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBlock>
      </div>

      <div className="w-full overflow-hidden" style={surfaceCardStyle}>
        <ReportTableCard
          title="Campaign Halo Analysis"
          count={haloCampaignRows.length}
          countLabel="campaigns"
        >
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground px-[20px] pb-[10px]"
            style={{ fontSize: "var(--text-sm)" }}
          >
            Measured organic lift correlated with creator campaign activity across all active campaigns
          </p>
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <Th>Campaign</Th>
                <Th>Creator Posts</Th>
                <Th>Organic Lift</Th>
                <Th>Branded Search Lift</Th>
                <Th>Direct Traffic Lift</Th>
                <Th>Avg Lag</Th>
                <Th align="right">Halo Revenue</Th>
              </tr>
            </thead>
            <tbody>
              {haloCampaignRows.map((row) => (
                <tr
                  key={row.campaign}
                  className="hover:bg-muted/30"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <Td bold>{row.campaign}</Td>
                  <Td>{row.posts}</Td>
                  <Td>{row.organic}</Td>
                  <Td>{row.branded}</Td>
                  <Td>{row.direct}</Td>
                  <Td>{row.lag}</Td>
                  <Td align="right" bold>
                    {row.revenue}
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
