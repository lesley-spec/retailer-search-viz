import { useState, useMemo } from "react";
import svgPaths from "../../imports/svg-he9ywhz3lt";

type TabType = "Affiliate" | "Campaign";

interface Metric {
  key: string;
  label: string;
  value: string;
  yAxisMax: string;
  yAxisMid: string;
  /** Normalized data points (0–1) for 31 days */
  data: number[];
}

const AFFILIATE_METRICS: Metric[] = [
  {
    key: "clicks",
    label: "Clicks",
    value: "102,987",
    yAxisMax: "40k",
    yAxisMid: "20k",
    data: [0.35, 0.30, 0.22, 0.18, 0.20, 0.28, 0.45, 0.55, 0.70, 0.82, 0.78, 0.65, 0.60, 0.55, 0.50, 0.58, 0.62, 0.55, 0.60, 0.65, 0.58, 0.50, 0.45, 0.55, 0.65, 0.78, 0.85, 0.75, 0.55, 0.40, 0.25],
  },
  {
    key: "actions",
    label: "Actions",
    value: "4,779",
    yAxisMax: "300",
    yAxisMid: "150",
    data: [0.10, 0.15, 0.12, 0.20, 0.25, 0.18, 0.30, 0.35, 0.40, 0.38, 0.42, 0.55, 0.60, 0.58, 0.50, 0.45, 0.48, 0.52, 0.65, 0.70, 0.68, 0.60, 0.55, 0.50, 0.45, 0.40, 0.35, 0.30, 0.25, 0.20, 0.15],
  },
  {
    key: "actionEarnings",
    label: "Action Earnings",
    value: "$1,500",
    yAxisMax: "$2k",
    yAxisMid: "$1k",
    data: [0.08, 0.12, 0.10, 0.15, 0.22, 0.18, 0.25, 0.30, 0.35, 0.32, 0.40, 0.50, 0.55, 0.52, 0.48, 0.42, 0.45, 0.50, 0.60, 0.65, 0.62, 0.55, 0.50, 0.45, 0.40, 0.35, 0.30, 0.25, 0.20, 0.15, 0.10],
  },
  {
    key: "saleAmount",
    label: "Sale Amount",
    value: "$51,983",
    yAxisMax: "$60k",
    yAxisMid: "$30k",
    data: [0.20, 0.25, 0.30, 0.28, 0.35, 0.40, 0.45, 0.50, 0.55, 0.58, 0.62, 0.65, 0.70, 0.72, 0.68, 0.65, 0.60, 0.55, 0.52, 0.48, 0.45, 0.42, 0.38, 0.35, 0.32, 0.30, 0.28, 0.25, 0.22, 0.20, 0.18],
  },
  {
    key: "conversionRate",
    label: "Conversion Rate",
    value: "11%",
    yAxisMax: "20%",
    yAxisMid: "10%",
    data: [0.45, 0.50, 0.48, 0.52, 0.55, 0.58, 0.55, 0.52, 0.50, 0.55, 0.58, 0.60, 0.55, 0.52, 0.50, 0.48, 0.52, 0.55, 0.58, 0.60, 0.62, 0.58, 0.55, 0.52, 0.50, 0.48, 0.45, 0.48, 0.50, 0.52, 0.50],
  },
  {
    key: "epc",
    label: "EPC",
    value: "$4.05",
    yAxisMax: "$6",
    yAxisMid: "$3",
    data: [0.55, 0.58, 0.60, 0.62, 0.65, 0.68, 0.70, 0.72, 0.68, 0.65, 0.62, 0.60, 0.58, 0.62, 0.65, 0.68, 0.70, 0.72, 0.75, 0.72, 0.68, 0.65, 0.62, 0.60, 0.65, 0.68, 0.70, 0.68, 0.65, 0.62, 0.60],
  },
];

const CAMPAIGN_METRICS: Metric[] = [
  {
    key: "campaignTasks",
    label: "Campaign Tasks",
    value: "134",
    yAxisMax: "20",
    yAxisMid: "10",
    data: [0.15, 0.20, 0.18, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50, 0.48, 0.52, 0.55, 0.50, 0.45, 0.40, 0.38, 0.42, 0.45, 0.50, 0.55, 0.58, 0.55, 0.50, 0.45, 0.40, 0.35, 0.30, 0.25, 0.20, 0.18, 0.15],
  },
  {
    key: "clicks",
    label: "Clicks",
    value: "4,779",
    yAxisMax: "300",
    yAxisMid: "150",
    data: [0.12, 0.18, 0.22, 0.20, 0.28, 0.35, 0.42, 0.38, 0.45, 0.50, 0.48, 0.55, 0.60, 0.58, 0.52, 0.48, 0.45, 0.50, 0.55, 0.60, 0.65, 0.60, 0.55, 0.50, 0.45, 0.40, 0.35, 0.30, 0.25, 0.20, 0.15],
  },
  {
    key: "engagements",
    label: "Engagements",
    value: "547",
    yAxisMax: "60",
    yAxisMid: "30",
    data: [0.25, 0.30, 0.28, 0.35, 0.40, 0.45, 0.50, 0.55, 0.58, 0.55, 0.50, 0.48, 0.52, 0.55, 0.60, 0.65, 0.62, 0.58, 0.55, 0.50, 0.45, 0.42, 0.40, 0.38, 0.35, 0.32, 0.30, 0.28, 0.25, 0.22, 0.20],
  },
  {
    key: "flatFees",
    label: "Flat Fees",
    value: "$1,500",
    yAxisMax: "$200",
    yAxisMid: "$100",
    data: [0.10, 0.15, 0.20, 0.25, 0.30, 0.35, 0.32, 0.28, 0.35, 0.40, 0.45, 0.50, 0.55, 0.52, 0.48, 0.45, 0.42, 0.48, 0.52, 0.58, 0.62, 0.58, 0.52, 0.48, 0.42, 0.38, 0.35, 0.30, 0.25, 0.20, 0.15],
  },
  {
    key: "compensation",
    label: "Compensation",
    value: "$53,296",
    yAxisMax: "$6k",
    yAxisMid: "$3k",
    data: [0.18, 0.22, 0.25, 0.30, 0.35, 0.40, 0.45, 0.48, 0.52, 0.55, 0.58, 0.62, 0.65, 0.62, 0.58, 0.55, 0.52, 0.55, 0.58, 0.62, 0.68, 0.72, 0.68, 0.62, 0.55, 0.48, 0.42, 0.35, 0.28, 0.22, 0.18],
  },
  {
    key: "epc",
    label: "EPC",
    value: "$4.05",
    yAxisMax: "$6",
    yAxisMid: "$3",
    data: [0.60, 0.62, 0.65, 0.68, 0.65, 0.62, 0.60, 0.58, 0.62, 0.65, 0.68, 0.70, 0.72, 0.70, 0.68, 0.65, 0.62, 0.65, 0.68, 0.70, 0.72, 0.70, 0.68, 0.65, 0.62, 0.60, 0.58, 0.60, 0.62, 0.65, 0.62],
  },
];

const CHART_W = 903;
const CHART_H = 151;

/** Generate a smooth area chart SVG path from normalised 0–1 data points */
function generateAreaPath(data: number[]): string {
  const len = data.length;
  if (len === 0) return "";

  const points = data.map((v, i) => ({
    x: (i / (len - 1)) * CHART_W,
    y: CHART_H - v * CHART_H,
  }));

  // Build a smooth Catmull-Rom-style cubic Bezier spline
  let d = `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];

    const tension = 0.3;
    const cp1x = p1.x + ((p2.x - p0.x) * tension);
    const cp1y = p1.y + ((p2.y - p0.y) * tension);
    const cp2x = p2.x - ((p3.x - p1.x) * tension);
    const cp2y = p2.y - ((p3.y - p1.y) * tension);

    d += ` C${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }

  // Close the area down to the bottom
  d += ` L${CHART_W} ${CHART_H} L0 ${CHART_H} Z`;
  return d;
}

function TabButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`h-[32px] px-[24px] py-[4px] rounded-[var(--radius-button)] flex items-center justify-center cursor-pointer transition-colors font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-card-foreground ${
        active
          ? "bg-card shadow-[var(--elevation-sm)]"
          : "bg-transparent hover:bg-sidebar-border/40"
      }`}
    >
      {label}
    </button>
  );
}

function StatCard({
  label,
  value,
  active,
  onClick,
}: {
  label: string;
  value: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 min-w-[100px] rounded-[var(--radius)] cursor-pointer transition-colors ${
        active ? "bg-muted" : "hover:bg-muted/50"
      }`}
    >
      <div className="flex flex-col items-center justify-center gap-[4px] px-[10px] py-[16px]">
        <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[length:var(--text-base)] leading-[18px] text-card-foreground truncate">
          {label}
        </p>
        <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[16px] leading-[20px] text-card-foreground">
          {value}
        </p>
      </div>
    </button>
  );
}

export function SnapshotChart() {
  const [activeTab, setActiveTab] = useState<TabType>("Affiliate");
  const [activeMetricKey, setActiveMetricKey] = useState<string>("clicks");

  const metrics = activeTab === "Affiliate" ? AFFILIATE_METRICS : CAMPAIGN_METRICS;
  const activeMetric = metrics.find((m) => m.key === activeMetricKey) ?? metrics[0];

  const chartPath = useMemo(() => generateAreaPath(activeMetric.data), [activeMetric]);

  function handleTabChange(tab: TabType) {
    setActiveTab(tab);
    // Reset to first metric in the new tab
    const firstKey = tab === "Affiliate" ? AFFILIATE_METRICS[0].key : CAMPAIGN_METRICS[0].key;
    setActiveMetricKey(firstKey);
  }

  return (
    <div className="bg-card rounded-[var(--radius)] border border-sidebar-border w-full p-[16px] sm:p-[24px] flex flex-col gap-[16px] min-w-0">
      {/* Header */}
      <div className="flex flex-col gap-[12px] md:flex-row md:items-center md:justify-between md:relative md:min-h-[40px]">
        <p className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-medium)] text-[18px] leading-[23px] text-card-foreground">
          Snapshot
        </p>

        {/* Tabs */}
        <div className="bg-muted rounded-[var(--radius-button)] p-[4px] flex gap-[4px] self-start md:absolute md:left-1/2 md:-translate-x-1/2 md:self-auto">
          <TabButton
            label="Affiliate"
            active={activeTab === "Affiliate"}
            onClick={() => handleTabChange("Affiliate")}
          />
          <TabButton
            label="Campaign"
            active={activeTab === "Campaign"}
            onClick={() => handleTabChange("Campaign")}
          />
        </div>

        {/* Date range */}
        <div className="flex items-center gap-[8px] cursor-pointer self-start md:self-auto">
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-base)] leading-[18px] text-card-foreground">
            Jan 01, 2025 - Jan 31, 2025
          </span>
          <svg className="size-[12px]" fill="none" viewBox="0 0 12 12">
            <path d={svgPaths.p1ec8ecf0} fill="var(--foreground)" />
          </svg>
        </div>
      </div>

      {/* Chart area */}
      <div className="relative w-full">
        {/* Y-axis labels + grid + chart */}
        <div className="flex w-full">
          {/* Y-axis labels */}
          <div className="flex flex-col justify-between pr-[8px] shrink-0 w-[40px] text-right" style={{ height: "200px" }}>
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] leading-[normal] text-muted-foreground">
              {activeMetric.yAxisMax}
            </span>
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] leading-[normal] text-muted-foreground">
              {activeMetric.yAxisMid}
            </span>
            <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] leading-[normal] text-muted-foreground">
              0
            </span>
          </div>

          {/* Chart container */}
          <div className="flex-1 min-w-0 relative" style={{ height: "200px" }}>
            {/* Grid lines */}
            <div className="absolute left-0 right-0 top-[6px]">
              <svg
                className="block w-full"
                style={{ height: "1px" }}
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 875 1"
              >
                <line x1="0" y1="0.5" x2="875" y2="0.5" stroke="var(--sidebar-border)" strokeLinecap="square" />
              </svg>
            </div>
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2">
              <svg
                className="block w-full"
                style={{ height: "1px" }}
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 875 1"
              >
                <line x1="0" y1="0.5" x2="875" y2="0.5" stroke="var(--sidebar-border)" strokeLinecap="square" />
              </svg>
            </div>

            {/* Area chart */}
            <div className="absolute bottom-[24px] left-0 right-0" style={{ height: "151px" }}>
              <svg
                className="block w-full h-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox={`0 0 ${CHART_W} ${CHART_H}`}
              >
                <path
                  clipRule="evenodd"
                  d={chartPath}
                  fill="var(--chart-1)"
                  fillRule="evenodd"
                  opacity="0.8"
                  className="transition-all duration-300"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* X-axis labels */}
        <div className="flex justify-between pl-[42px] mt-[4px]">
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] leading-[normal] text-muted-foreground">
            Jan 01
          </span>
          <span className="font-['Sarabun',sans-serif] font-[number:var(--font-weight-normal)] text-[length:var(--text-sm)] leading-[normal] text-muted-foreground">
            Jan 31
          </span>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex gap-[8px] w-full overflow-x-auto">
        {metrics.map((metric) => (
          <StatCard
            key={metric.key}
            label={metric.label}
            value={metric.value}
            active={activeMetric.key === metric.key}
            onClick={() => setActiveMetricKey(metric.key)}
          />
        ))}
      </div>
    </div>
  );
}
