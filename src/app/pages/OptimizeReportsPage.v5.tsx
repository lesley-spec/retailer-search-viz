import { useState, type ComponentType } from "react";
import { useParams } from "react-router";
import {
  ReportPageShell,
  StatCard,
  ChartCard,
  ReportTableCard,
  ReportSelect,
  ReportSearchInput,
  Th,
  Td,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../components/ReportPageShell";
import { getOptimizeReport, OPTIMIZE_DEFAULT_PATH } from "../optimizeCatalog.v2";
import { NotFoundPage } from "./NotFoundPage";
import { AiAssistedCommerceReportPage } from "./AiAssistedCommerceReportPage.v5";
import { AiVisibilityReportPage } from "./measurements/AiVisibilityReportPage";
import { HaloEffectReportPage } from "./measurements/HaloEffectReportPage";
import { ContentIntelligenceReportPage } from "./measurements/ContentIntelligenceReportPage";
import { TotalValueScoreReportPage } from "./measurements/TotalValueScoreReportPage";
import { BrandConsensusReportPage } from "./measurements/BrandConsensusReportPage";
import { InfluenceWeightsReportPage } from "./measurements/InfluenceWeightsReportPage";
import { AiSearchVisibilityReportPage } from "./measurements/AiSearchVisibilityReportPage";
import { AiInfluenceIndexReportPage } from "./measurements/AiInfluenceIndexReportPage";
import { BonusPlanningReportPage } from "./measurements/BonusPlanningReportPage";
import { PathAttributionReportPage } from "./measurements/PathAttributionReportPage";
import { ConversionPathsReportPage } from "./measurements/ConversionPathsReportPage";
import { CONVERSION_PATH_SLUGS } from "../data/conversionPaths";

const STAT_ACCENTS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--accent)",
];

/** Gap HTML reports with full charts/tables — dedicated Brand pages. (v6 conversion-paths) */
const GAP_MEASUREMENT_PAGES: Record<string, ComponentType> = {
  "ai-visibility": AiVisibilityReportPage,
  "halo-effect": HaloEffectReportPage,
  "content-intelligence": ContentIntelligenceReportPage,
  "total-value-score": TotalValueScoreReportPage,
  "brand-consensus": BrandConsensusReportPage,
  "influence-weights": InfluenceWeightsReportPage,
};

/** Claude AIInfluenceMeasurement.dc.html — Brand-token ports matching Claude layout/data. (v8) */
const CLAUDE_INFLUENCE_PAGES: Record<string, ComponentType> = {
  "ai-search-visibility": AiSearchVisibilityReportPage,
  "ai-influence-index": AiInfluenceIndexReportPage,
  "bonus-planning": BonusPlanningReportPage,
  "path-attribution": PathAttributionReportPage,
};

/**
 * Brand Optimize report page — Styleguide V2 ReportPageShell chrome only.
 * Content/data come from optimizeReports; no Partner shell or raw HTML styles.
 */
export function OptimizeReportPage() {
  const { reportSlug, measurementSlug } = useParams();
  const slug = measurementSlug ?? reportSlug ?? "";
  const report = getOptimizeReport(slug);
  const [period, setPeriod] = useState("Jan 2026");
  const [search, setSearch] = useState("");

  if (slug === "ai-assisted-commerce") {
    return <AiAssistedCommerceReportPage />;
  }

  if (CONVERSION_PATH_SLUGS.includes(slug)) {
    return <ConversionPathsReportPage slug={slug} />;
  }

  const GapPage = GAP_MEASUREMENT_PAGES[slug];
  if (GapPage) {
    return <GapPage />;
  }

  const ClaudePage = CLAUDE_INFLUENCE_PAGES[slug];
  if (ClaudePage) {
    return <ClaudePage />;
  }

  if (!report) {
    return <NotFoundPage />;
  }

  const isMeasurement = report.path.includes("/measurements/");
  const filteredRows =
    report.table?.rows.filter((row) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return row.cells.some((c) => c.toLowerCase().includes(q));
    }) ?? [];

  return (
    <ReportPageShell
      title={report.title}
      subtitle={report.subtitle}
      breadcrumbs={
        isMeasurement
          ? [
              { label: "Optimize", to: OPTIMIZE_DEFAULT_PATH },
              { label: "Measurements & Signals" },
              { label: report.title },
            ]
          : [{ label: "Optimize", to: OPTIMIZE_DEFAULT_PATH }, { label: report.title }]
      }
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
      {report.stats && report.stats.length > 0 && (
        <div className="flex gap-[12px] w-full">
          {report.stats.map((stat, i) => (
            <div key={stat.label} className="flex-1 flex flex-col gap-[6px] min-w-0">
              <StatCard
                label={stat.label}
                value={stat.value}
                accentColor={STAT_ACCENTS[i % STAT_ACCENTS.length]}
              />
              {stat.delta && (
                <span
                  className="font-['Sarabun',sans-serif] text-muted-foreground px-[4px]"
                  style={{ fontSize: "var(--text-sm)", fontWeight: 400, lineHeight: "1.4" }}
                >
                  {stat.delta}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {report.sections?.map((section) => (
        <div key={section.title} className="w-full p-[20px]" style={surfaceCardStyle}>
          <p className="text-foreground mb-[8px]" style={widgetTitleStyle}>
            {section.title}
          </p>
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-base)", fontWeight: 400, lineHeight: "1.5" }}
          >
            {section.body}
          </p>
        </div>
      ))}

      {report.table && (
        <>
          <div className="flex gap-[10px] items-center w-full">
            <ReportSearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search table..."
            />
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground ml-auto"
              style={{ fontSize: "var(--text-sm)", fontWeight: 400 }}
            >
              {filteredRows.length} rows
            </span>
          </div>
          <ReportTableCard
            title={`${report.title} detail`}
            count={filteredRows.length}
            countLabel="rows"
          >
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {report.table.headers.map((h) => (
                    <Th key={h}>{h}</Th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row, idx) => (
                  <tr key={idx}>
                    {row.cells.map((cell, cIdx) => (
                      <Td key={`${idx}-${cIdx}`}>{cell}</Td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableCard>
        </>
      )}

      {!report.table && !report.sections?.length && (
        <ChartCard title="Coming soon">
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-base)", lineHeight: "1.5" }}
          >
            This Optimize report is wired in Brand navigation for the prototype. Content will
            land here.
          </p>
        </ChartCard>
      )}
    </ReportPageShell>
  );
}

