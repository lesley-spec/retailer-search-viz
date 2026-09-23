import { useState } from "react";
import {
  AimKpiCard,
  ChartBlock,
  InsightBox,
  MeasurementShell,
  ProgressBar,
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
  bonusAllocationRows,
  bonusPlanningIntro,
  bonusPlanningStats,
  bonusWeightBars,
} from "../../data/claudeInfluenceMeasurements";

/**
 * Bonus Planning — Claude AIInfluenceMeasurement.dc.html (screen 3)
 * Distinct from Influence Index: pool allocation UI fed by Index ($54.5K · 12 eligible).
 * Not the catalog stub Hero/Growth tier table.
 */
export function BonusPlanningReportPage() {
  const [period, setPeriod] = useState("January 2026");

  return (
    <MeasurementShell
      title="Bonus Planning"
      subtitle={bonusPlanningIntro.headline}
      period={period}
      onPeriodChange={setPeriod}
    >
      <div className="w-full p-[16px]" style={surfaceCardStyle}>
        <p
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: "var(--text-base)", lineHeight: "1.5" }}
        >
          {bonusPlanningIntro.body}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[12px] w-full">
        {bonusPlanningStats.map((stat) => (
          <AimKpiCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            caption={stat.delta}
            accent
          />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[12px] w-full">
        <ChartBlock
          title="Bonus signal weights"
          subtitle="How the simulated pool is weighted across evidence signals"
        >
          <div className="flex flex-col gap-[12px]">
            {bonusWeightBars.map((row) => (
              <div key={row.label} className="flex flex-col gap-[6px]">
                <div className="flex items-center justify-between gap-[8px]">
                  <span
                    className="font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}
                  >
                    {row.label}
                  </span>
                  <span
                    className="font-['Sarabun',sans-serif] text-foreground"
                    style={{ fontSize: "var(--text-sm)", fontWeight: 700 }}
                  >
                    {row.weight}%
                  </span>
                </div>
                <ProgressBar value={row.weight * 2.5} />
              </div>
            ))}
          </div>
        </ChartBlock>

        <div className="p-[16px] flex flex-col gap-[12px]" style={surfaceCardStyle}>
          <p className="text-foreground" style={widgetTitleStyle}>
            Policy status
          </p>
          <div className="flex items-center justify-between gap-[8px]">
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-sm)" }}
            >
              Proposed AI Bonus
            </span>
            <ToneTag tone="neu">Simulated</ToneTag>
          </div>
          <div className="flex items-center justify-between gap-[8px]">
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-sm)" }}
            >
              Crediting / payout
            </span>
            <ToneTag tone="warn">Not activated</ToneTag>
          </div>
          <div className="flex items-center justify-between gap-[8px]">
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: "var(--text-sm)" }}
            >
              Low-confidence partners
            </span>
            <span className="font-['Sarabun',sans-serif] text-foreground" style={{ fontWeight: 600 }}>
              8 excluded
            </span>
          </div>
          <InsightBox label="Activation">
            Amounts are payable only if you activate an AI evidence bonus policy. The AI Influence
            Index ranks partners — it does not credit or pay by itself.
          </InsightBox>
        </div>
      </div>

      <div className="w-full overflow-hidden" style={surfaceCardStyle}>
        <ReportTableCard title="Proposed allocation · eligible partners" count={6} countLabel="rows">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-default)" }}>
                <Th>Partner</Th>
                <Th>AI Influence Index</Th>
                <Th>Evidence</Th>
                <Th>Pool share</Th>
                <Th>Proposed bonus</Th>
                <Th>Primary signal</Th>
              </tr>
            </thead>
            <tbody>
              {bonusAllocationRows.map((row) => (
                <tr key={row.partner} style={{ borderBottom: "1px solid var(--border-default)" }}>
                  <Td>
                    <span style={{ fontWeight: 600 }}>{row.partner}</span>
                  </Td>
                  <Td>
                    <div className="flex items-center gap-[8px] min-w-[100px]">
                      <span style={{ fontWeight: 700 }}>{row.index}</span>
                      {typeof Number(row.index) === "number" && !Number.isNaN(Number(row.index)) ? (
                        <ProgressBar value={Number(row.index)} />
                      ) : null}
                    </div>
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
                  <Td>{row.share}</Td>
                  <Td>
                    <span style={{ fontWeight: 700 }}>{row.proposed}</span>
                  </Td>
                  <Td>{row.signal}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableCard>
      </div>
    </MeasurementShell>
  );
}
