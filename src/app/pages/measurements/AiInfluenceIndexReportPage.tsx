import { useState, type ReactNode } from "react";
import {
  AimKpiCard,
  InsightBox,
  MeasurementShell,
  ProgressBar,
  ToneTag,
} from "./MeasurementChrome.v3";
import {
  Th,
  Td,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../../components/ReportPageShell";
import {
  influenceIndexIntro,
  partnerInfluenceStats,
  programAiActivityStats,
  rankedInfluencePartners,
} from "../../data/claudeInfluenceMeasurements";

/**
 * AI Influence Index — Claude AIInfluenceMeasurement.dc.html
 * Sections: Program AI activity (5 KPIs) → Partner AI influence (5 KPIs + notice) → Ranked partners table
 */
export function AiInfluenceIndexReportPage() {
  const [period, setPeriod] = useState("January 2026");

  return (
    <MeasurementShell
      title="AI Influence Index"
      subtitle="Evidence-ranked partner AI influence for Adidas Performance · Running shoes."
      period={period}
      onPeriodChange={setPeriod}
    >
      <div className="w-full p-[16px]" style={surfaceCardStyle}>
        <div className="flex items-center gap-[8px] mb-[8px] flex-wrap">
          <p className="text-foreground" style={widgetTitleStyle}>
            {influenceIndexIntro.programTitle}
          </p>
          <ToneTag tone="good">{influenceIndexIntro.programBadge}</ToneTag>
        </div>
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground mb-[14px]"
          style={{ fontSize: "var(--text-sm)", lineHeight: "1.5" }}
        >
          {influenceIndexIntro.programBody}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-[10px]">
          {programAiActivityStats.map((stat) => (
            <AimKpiCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              caption={stat.delta}
              badge={stat.badge}
              badgeTone={stat.badgeTone}
            />
          ))}
        </div>
      </div>

      <div className="w-full p-[16px]" style={surfaceCardStyle}>
        <div className="flex items-center gap-[8px] mb-[8px] flex-wrap">
          <p className="text-foreground" style={widgetTitleStyle}>
            {influenceIndexIntro.partnerTitle}
          </p>
          <ToneTag tone="neu">{influenceIndexIntro.partnerBadge}</ToneTag>
        </div>
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground mb-[14px]"
          style={{ fontSize: "var(--text-sm)", lineHeight: "1.5" }}
        >
          {influenceIndexIntro.partnerBody}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-[10px]">
          {partnerInfluenceStats.map((stat) => (
            <AimKpiCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              caption={stat.delta}
              badge={"badge" in stat ? stat.badge : undefined}
              badgeTone={"badgeTone" in stat ? stat.badgeTone : "neu"}
              bar={"bar" in stat ? stat.bar : undefined}
              accent
            />
          ))}
        </div>
        <InsightBox label="Evidence notice">{influenceIndexIntro.notice}</InsightBox>
      </div>

      <div className="w-full overflow-hidden" style={surfaceCardStyle}>
        <div className="flex flex-wrap items-center gap-[10px] px-[20px] py-[14px]" style={{ borderBottom: "1px solid var(--border-default)" }}>
          <p className="text-foreground" style={widgetTitleStyle}>
            Ranked partners
          </p>
          <ToneTag tone="neu">Top 7 of 128 measured</ToneTag>
          <div className="ml-auto flex items-center gap-[8px]">
            <ReportGhost>Evidence level</ReportGhost>
            <ReportGhost>Sort: AI Influence Index</ReportGhost>
          </div>
        </div>
        <div className="flex gap-[16px] px-[20px] py-[10px] flex-wrap" style={{ borderBottom: "1px solid var(--border-default)" }}>
          <LegendSwatch color="var(--muted-foreground)" label="Standard affiliate" />
          <LegendSwatch color="var(--success-default)" label="Observed AI — directly measured" />
          <LegendSwatch color="var(--chart-3)" label="Modeled — derived, not attributed" />
        </div>
        <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-default)" }}>
                <Th>Partner</Th>
                <Th>Clicks</Th>
                <Th>Actions</Th>
                <Th>
                  <span style={{ borderBottom: "2px solid var(--success-default)", paddingBottom: 2 }}>
                    AI Retrievals
                  </span>
                </Th>
                <Th>
                  <span style={{ borderBottom: "2px solid var(--success-default)", paddingBottom: 2 }}>
                    Mentions
                  </span>
                </Th>
                <Th>
                  <span style={{ borderBottom: "2px solid var(--chart-3)", paddingBottom: 2 }}>
                    Modeled DPV
                  </span>
                </Th>
                <Th>
                  <span style={{ borderBottom: "2px solid var(--chart-3)", paddingBottom: 2 }}>
                    Modeled Actions
                  </span>
                </Th>
                <Th>Brand / Product Match</Th>
                <Th>Evidence</Th>
                <Th>AI Influence Index</Th>
              </tr>
            </thead>
            <tbody>
              {rankedInfluencePartners.map((row) => (
                <tr key={row.partner} style={{ borderBottom: "1px solid var(--border-default)" }}>
                  <Td>
                    <div>
                      <div style={{ fontWeight: 600 }}>{row.partner}</div>
                      <div className="text-muted-foreground" style={{ fontSize: "var(--text-sm)" }}>
                        {row.detail}
                      </div>
                    </div>
                  </Td>
                  <Td>{row.clicks}</Td>
                  <Td>{row.actions}</Td>
                  <Td>
                    <span style={{ color: "var(--success-default)", fontWeight: 600 }}>
                      {row.aiRetrievals}
                    </span>
                  </Td>
                  <Td>
                    <span style={{ color: "var(--success-default)", fontWeight: 600 }}>
                      {row.mentions}
                    </span>
                  </Td>
                  <Td>
                    <span style={{ color: "var(--chart-3)", fontWeight: 600 }}>{row.modeledDpv}</span>
                  </Td>
                  <Td>
                    <span style={{ color: "var(--chart-3)", fontWeight: 600 }}>
                      {row.modeledActions}
                    </span>
                  </Td>
                  <Td>
                    <ToneTag tone="good">{row.match}</ToneTag>
                  </Td>
                  <Td>
                    <ToneTag
                      tone={
                        row.evidence === "High" ? "good" : row.evidence === "Medium" ? "warn" : "neu"
                      }
                    >
                      {row.evidence}
                    </ToneTag>
                  </Td>
                  <Td>
                    <div className="flex items-center gap-[8px] min-w-[110px]">
                      <span style={{ fontWeight: 700 }}>{row.index}</span>
                      <ProgressBar value={row.index} />
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>
    </MeasurementShell>
  );
}

function LegendSwatch({ color, label }: { color: string; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-[6px] font-['Sarabun',sans-serif] text-muted-foreground"
      style={{ fontSize: "var(--text-sm)" }}
    >
      <span className="w-[16px] h-[3px] rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

function ReportGhost({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex h-[28px] items-center px-[10px] font-['Sarabun',sans-serif] text-muted-foreground"
      style={{
        borderRadius: "var(--radius-button)",
        border: "1px solid var(--border-default)",
        fontSize: "var(--text-sm)",
        fontWeight: 600,
        background: "var(--background-on-surface)",
      }}
    >
      {children}
    </span>
  );
}
