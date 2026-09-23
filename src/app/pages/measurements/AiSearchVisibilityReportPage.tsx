import { useState } from "react";
import {
  AimKpiCard,
  ChartBlock,
  MeasurementShell,
  ToneTag,
} from "./MeasurementChrome.v3";
import {
  ReportTableCard,
  Th,
  Td,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../../components/ReportPageShell";
import {
  competitorShareOfVoice,
  publisherOpportunities,
  searchVisibilityIntro,
  searchVisibilityStats,
  topCitedDomains,
} from "../../data/claudeInfluenceMeasurements";

/**
 * AI Search Visibility — Claude AIInfluenceMeasurement.dc.html
 * Adidas / Running shoes / January 2026 / AIM v0.1
 * Layout: intro + Evertune status → 3×2 KPI band → SOV stacked bar + opportunities → domains table
 */
export function AiSearchVisibilityReportPage() {
  const [period, setPeriod] = useState("January 2026");

  return (
    <MeasurementShell
      title="AI Search Visibility"
      subtitle={searchVisibilityIntro.headline}
      period={period}
      onPeriodChange={setPeriod}
    >
      <div className="w-full p-[16px]" style={surfaceCardStyle}>
        <div className="flex items-start gap-[12px]">
          <div className="flex-1 min-w-0">
            <p className="text-foreground mb-[8px]" style={{ ...widgetTitleStyle, fontSize: "var(--text-base)" }}>
              {searchVisibilityIntro.headline}
            </p>
            <p
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-base)", lineHeight: "1.5" }}
            >
              {searchVisibilityIntro.body}
            </p>
          </div>
          <span
            className="inline-flex items-center gap-[6px] shrink-0 px-[10px] h-[28px] font-['Sarabun',sans-serif]"
            style={{
              borderRadius: "var(--radius-button)",
              background: "var(--success-bg)",
              color: "var(--success-default)",
              fontSize: "var(--text-sm)",
              fontWeight: 600,
            }}
          >
            <span
              className="inline-block w-[8px] h-[8px] rounded-full"
              style={{ background: "var(--success-default)" }}
            />
            {searchVisibilityIntro.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[12px] w-full">
        {searchVisibilityStats.map((stat) => (
          <AimKpiCard key={stat.label} label={stat.label} value={stat.value} caption={stat.delta} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[12px] w-full">
        <ChartBlock
          title="Competitor share of voice"
          subtitle="Running-shoe category · AI answer citations"
        >
          <StackedShareBar />
          <div className="flex flex-col gap-[8px] mt-[14px]">
            {competitorShareOfVoice.map((row) => (
              <div key={row.name} className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-[8px] font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: "var(--text-sm)", fontWeight: row.highlight ? 700 : 500 }}
                >
                  <span
                    className="inline-block w-[8px] h-[8px] rounded-full"
                    style={{ background: row.fill }}
                  />
                  {row.name}
                </span>
                <span
                  className="font-['Sarabun',sans-serif] text-foreground"
                  style={{ fontSize: "var(--text-sm)", fontWeight: 700 }}
                >
                  {row.value}%
                </span>
              </div>
            ))}
          </div>
        </ChartBlock>

        <div className="flex flex-col gap-[10px] min-w-0">
          <p className="text-foreground px-[4px]" style={widgetTitleStyle}>
            Publisher engagement opportunities
          </p>
          {publisherOpportunities.map((op) => (
            <div key={op.title} className="p-[14px]" style={surfaceCardStyle}>
              <div className="flex items-center gap-[8px] mb-[6px]">
                <p
                  className="text-foreground flex-1"
                  style={{ ...widgetTitleStyle, fontSize: "var(--text-base)" }}
                >
                  {op.title}
                </p>
                <ToneTag tone={op.tone}>{op.tag}</ToneTag>
              </div>
              <p
                className="font-['Sarabun',sans-serif] text-muted-foreground"
                style={{ fontSize: "var(--text-sm)", lineHeight: "1.45" }}
              >
                {op.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full overflow-hidden" style={surfaceCardStyle}>
        <ReportTableCard title="Top cited source domains">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-default)" }}>
                <Th>Domain</Th>
                <Th>Mentions</Th>
                <Th>Avg Position</Th>
                <Th>Trend</Th>
              </tr>
            </thead>
            <tbody>
              {topCitedDomains.map((row) => (
                <tr key={row.domain} style={{ borderBottom: "1px solid var(--border-default)" }}>
                  <Td>
                    <span style={{ fontWeight: 600 }}>{row.domain}</span>
                  </Td>
                  <Td>{row.mentions}</Td>
                  <Td>{row.avgPosition}</Td>
                  <Td>
                    <MiniSpark values={[...row.trend]} />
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

function StackedShareBar() {
  return (
    <div
      className="flex w-full h-[28px] overflow-hidden"
      style={{ borderRadius: "var(--radius-button)", background: "var(--muted)" }}
      role="img"
      aria-label="Competitor share of voice stacked bar"
    >
      {competitorShareOfVoice.map((row) => (
        <div
          key={row.name}
          title={`${row.name} ${row.value}%`}
          style={{ width: `${row.value}%`, background: row.fill, height: "100%" }}
        />
      ))}
    </div>
  );
}

function MiniSpark({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);
  const w = 72;
  const h = 22;
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - (v / max) * (h - 2);
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <polyline fill="none" stroke="var(--chart-1)" strokeWidth="2" points={pts} />
    </svg>
  );
}
