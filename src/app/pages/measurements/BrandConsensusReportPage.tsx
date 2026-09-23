import { useState } from "react";
import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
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
  authoritySources,
  consensusRadar,
  consensusStats,
  driftAlerts,
  messageConsistencyRows,
} from "../../data/gapMeasurements.v2";

/**
 * Entity & AI Brand Consensus — ported from gap_reports_with_content.html view-consensus.
 */
export function BrandConsensusReportPage() {
  const [period, setPeriod] = useState("Jan 2026");

  return (
    <MeasurementShell
      title="Brand Consensus"
      subtitle="Entity & AI Brand Consensus — consistency of brand representation across AI and authority sources."
      period={period}
      onPeriodChange={setPeriod}
    >
      <StatRow stats={consensusStats} />

      <div className="grid grid-cols-2 gap-[12px] w-full">
        <ChartBlock
          title="AI Surface Brand Presence"
          subtitle="Brand representation quality vs industry average across all AI discovery platforms"
        >
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={consensusRadar} cx="50%" cy="50%" outerRadius="70%">
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="surface" tick={chartTokens.axisTick} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ ...chartTokens.axisTick, fontSize: 9 }} />
              <Radar
                name="Adidas"
                dataKey="Adidas"
                stroke="var(--chart-1)"
                fill="var(--chart-1)"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Radar
                name="Industry Avg"
                dataKey="industry"
                stroke="var(--muted-foreground)"
                fill="var(--muted-foreground)"
                fillOpacity={0.08}
                strokeWidth={1.5}
                strokeDasharray="4 4"
              />
              <Legend wrapperStyle={chartTokens.legendStyle} />
              <Tooltip contentStyle={chartTokens.tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartBlock>

        <div className="p-[20px]" style={surfaceCardStyle}>
          <p className="text-foreground mb-[4px]" style={widgetTitleStyle}>
            Entity Authority Sources
          </p>
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground mb-[14px]"
            style={{ fontSize: "var(--text-sm)" }}
          >
            Completeness of your brand entity on high-authority sites that AI models use as ground
            truth
          </p>
          <div className="flex flex-col gap-[12px]">
            {authoritySources.map((s) => (
              <div key={s.name} className="flex items-center gap-[12px]">
                <span
                  className="font-['Sarabun',sans-serif] text-foreground w-[140px] shrink-0"
                  style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}
                >
                  {s.name}
                </span>
                <ProgressBar value={s.score} tone={s.tone} />
                <span
                  className="font-['Sarabun',sans-serif] text-foreground w-[28px] text-right shrink-0"
                  style={{ fontSize: "var(--text-sm)", fontWeight: 700 }}
                >
                  {s.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full p-[20px] flex flex-col gap-[14px]" style={surfaceCardStyle}>
        <div>
          <p className="text-foreground mb-[4px]" style={widgetTitleStyle}>
            Semantic Drift Alerts
          </p>
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-sm)" }}
          >
            AI-generated brand descriptions that deviate from your intended messaging — with likely
            source and recommended action
          </p>
        </div>
        {driftAlerts.map((alert) => (
          <div
            key={alert.title}
            className="flex gap-[12px] items-start p-[14px]"
            style={{
              borderRadius: "var(--radius)",
              border: "1px solid var(--border-default)",
              background: "var(--background)",
            }}
          >
            <span
              className="mt-[6px] size-[8px] rounded-full shrink-0"
              style={{
                background:
                  alert.severity === "Critical"
                    ? "var(--error-default)"
                    : "var(--caution)",
              }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-[8px] flex-wrap mb-[4px]">
                <span className="text-foreground" style={widgetTitleStyle}>
                  {alert.title}
                </span>
                <ToneTag tone={alert.severity === "Critical" ? "bad" : "warn"}>
                  {alert.severity}
                </ToneTag>
              </div>
              <p
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: "var(--text-sm)", lineHeight: "1.5" }}
              >
                {alert.body}
              </p>
            </div>
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground shrink-0"
              style={{ fontSize: "var(--text-sm)" }}
            >
              {alert.date}
            </span>
          </div>
        ))}
      </div>

      <div className="w-full overflow-hidden" style={surfaceCardStyle}>
        <ReportTableCard title="Message Consistency by AI Surface">
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground px-[20px] pb-[10px]"
            style={{ fontSize: "var(--text-sm)" }}
          >
            How reliably each core brand message appears in AI-generated answers about Adidas
          </p>
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <Th>AI Surface</Th>
                <Th>Performance Athletic</Th>
                <Th>Sustainability</Th>
                <Th>Price Positioning</Th>
                <Th>Innovation</Th>
                <Th>Overall Score</Th>
              </tr>
            </thead>
            <tbody>
              {messageConsistencyRows.map((row) => (
                <tr
                  key={row.surface}
                  className="hover:bg-muted/30"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <Td bold>{row.surface}</Td>
                  <Td>
                    <span
                      style={{
                        color: row.perfBad ? "var(--error-default)" : "var(--success-default)",
                      }}
                    >
                      {row.performance}
                    </span>
                  </Td>
                  <Td>
                    <span
                      style={{
                        color: row.sustBad ? "var(--error-default)" : "var(--success-default)",
                      }}
                    >
                      {row.sustainability}
                    </span>
                  </Td>
                  <Td>
                    <span
                      style={{
                        color: row.priceBad ? "var(--error-default)" : "var(--success-default)",
                      }}
                    >
                      {row.price}
                    </span>
                  </Td>
                  <Td>
                    <span style={{ color: "var(--success-default)" }}>{row.innovation}</span>
                  </Td>
                  <Td>
                    <ToneTag
                      tone={
                        Number(row.overall.split("/")[0]) >= 84
                          ? "good"
                          : Number(row.overall.split("/")[0]) >= 78
                            ? "warn"
                            : "bad"
                      }
                    >
                      {row.overall}
                    </ToneTag>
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
