import { type ReactNode, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { ChevronLeft } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ReportPageShell, chartTokens, surfaceCardStyle, widgetTitleStyle } from "../components/ReportPageShell";
import { TvrInsightInjection, wrapCampaignInsights } from "../components/TvrInsightInjection";
import { Button } from "../components/ui/button";
import { canOpenWrap, COMPLETED_CAMPAIGN_LISTING, getCampaignReport } from "./campaignReportData";
import { useProgram } from "../programContext";

function deltaColor(up?: boolean) {
  if (up === false) return chartTokens.error;
  if (up === true) return chartTokens.success;
  return "var(--muted-foreground)";
}

function Section({
  title,
  headline,
  children,
}: {
  title: string;
  headline: string;
  children: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col gap-[10px]">
      <div
        className="font-['Sarabun',sans-serif]"
        style={{ fontSize: 12, color: "var(--accent, #0077DB)", fontWeight: 600 }}
      >
        {title}
      </div>
      <div
        className="font-['Sarabun',sans-serif] text-foreground"
        style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.4 }}
      >
        {headline}
      </div>
      {children}
    </div>
  );
}

function ChartCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="p-[14px]" style={surfaceCardStyle}>
      <div className="mb-[10px] text-foreground" style={widgetTitleStyle}>
        {label}
      </div>
      {children}
    </div>
  );
}

function Chip({ good, children }: { good: boolean; children: ReactNode }) {
  return (
    <span
      className="inline-block rounded-full px-[8px] py-[2px]"
      style={{
        background: good ? chartTokens.successBg : chartTokens.errorBg,
        color: good ? chartTokens.success : chartTokens.error,
        fontSize: 12,
        fontWeight: 600,
      }}
    >
      {children}
    </span>
  );
}

function StatusPill({ label }: { label: string }) {
  return (
    <span
      className="inline-flex h-[22px] items-center rounded-button px-[10px] font-['Sarabun',sans-serif]"
      style={{
        background: "var(--positive-bg)",
        color: "var(--positive)",
        fontSize: "var(--text-sm)",
        fontWeight: 600,
      }}
    >
      {label}
    </span>
  );
}

export function CampaignPerformanceReportPage() {
  const { campaignId } = useParams();
  const navigate = useNavigate();
  const { selectedProgram } = useProgram();
  const report = getCampaignReport(campaignId);
  const p = report.performance;
  const wrapReady = canOpenWrap(report);

  useEffect(() => {
    const row = COMPLETED_CAMPAIGN_LISTING.find((c) => c.id === report.id);
    if (row && row.programId !== selectedProgram.programId) {
      navigate("/campaigns", { replace: true, state: { tab: "completed", programSwitched: true } });
    }
  }, [report.id, selectedProgram.programId, navigate]);

  return (
    <ReportPageShell
      title={report.name}
      breadcrumbs={[
        { label: "Campaigns", to: "/campaigns" },
        { label: "Performance Report" },
        { label: report.name },
      ]}
      subtitle={`${report.advertiser} · ${report.timeline} · ${p.statusLabel}`}
      actions={
        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={() => navigate("/campaigns")}
            className="inline-flex h-[40px] items-center gap-[6px] px-[16px] font-['Sarabun',sans-serif] text-foreground"
            style={{
              borderRadius: "var(--radius-button)",
              background: "var(--muted)",
              border: "1px solid var(--muted)",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            <ChevronLeft className="size-[16px]" />
            Campaigns
          </button>
          {wrapReady && (
            <Button
              className="h-[40px] rounded-button px-[16px]"
              onClick={() => navigate(`/reports/campaign-wrap/${report.id}`)}
            >
              View Wrap Report
            </Button>
          )}
        </div>
      }
    >
      <div className="flex w-full flex-col gap-[16px]">
        <TvrInsightInjection
          insights={wrapCampaignInsights(report.name)}
          surfaceLabel="TVR insight injection · Creator Campaign Report"
        />

        <div
          className="bg-card p-[16px]"
          style={{ borderRadius: "var(--radius)", border: "1px solid var(--border)" }}
        >
          <div className="mb-[8px] flex flex-wrap items-center gap-[10px]">
            <div
              className="font-['Sarabun',sans-serif] text-[11px] tracking-[0.4px]"
              style={{ color: "var(--accent, #0077DB)", fontWeight: 600 }}
            >
              {p.takeawayTitle}
            </div>
            <StatusPill label={p.statusLabel} />
          </div>
          <div
            className="font-['Sarabun',sans-serif] text-foreground"
            style={{ fontSize: "var(--text-lg)", fontWeight: 600, lineHeight: 1.4 }}
          >
            {p.takeaway}
          </div>
          <div
            className="mt-[8px] font-['Sarabun',sans-serif] text-muted-foreground"
            style={{ fontSize: "var(--text-base)", lineHeight: 1.5 }}
          >
            {p.takeawayBody}
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-[12px] lg:grid-cols-5">
          {p.kpis.map((k) => (
            <div
              key={k.label}
              className="bg-card p-[14px]"
              style={{ borderRadius: "var(--radius)", border: "1px solid var(--border)" }}
            >
              <div className="text-foreground" style={widgetTitleStyle}>
                {k.label}
              </div>
              <div
                className="mt-[6px] font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: 20, fontWeight: 700 }}
              >
                {k.value}
              </div>
              <div
                className="mt-[4px]"
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: deltaColor(k.up),
                }}
              >
                {k.delta}
              </div>
            </div>
          ))}
        </div>

        <Section title="01 · By campaign" headline={p.byCampaignHeadline}>
          <div className="grid grid-cols-2 gap-[12px] lg:grid-cols-4">
            {[
              { label: "Categories", value: report.categories.join(" · ") },
              { label: "Goal", value: report.goal },
              { label: "Flight", value: report.timeline },
              { label: "Advertiser", value: report.advertiser },
            ].map((item) => (
              <ChartCard key={item.label} label={item.label}>
                <div className="font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.4 }}>
                  {item.value}
                </div>
              </ChartCard>
            ))}
          </div>
        </Section>

        <Section title="02 · By post" headline={p.byPostHeadline}>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-['Sarabun',sans-serif]" style={{ fontSize: 13 }}>
              <thead>
                <tr className="text-left text-muted-foreground">
                  {["Post", "Platform", "Impressions", "Engagements", "Sales"].map((h) => (
                    <th key={h} className="px-[10px] py-[8px]" style={{ fontWeight: 500 }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.posts.map((post) => (
                  <tr key={post.title} style={{ borderTop: "1px solid var(--border)" }}>
                    <td className="px-[10px] py-[10px] text-foreground" style={{ fontWeight: 600 }}>
                      {post.title}
                    </td>
                    <td className="px-[10px] py-[10px] text-foreground">{post.platform}</td>
                    <td className="px-[10px] py-[10px] text-foreground">{post.impressions}</td>
                    <td className="px-[10px] py-[10px] text-foreground">{post.eng}</td>
                    <td className="px-[10px] py-[10px] text-foreground">{post.sales}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="03 · By platform" headline={p.byPlatformHeadline}>
          <ChartCard label="Posts by platform">
            <ResponsiveContainer width="100%" height={Math.max(160, p.platforms.length * 44)}>
              <BarChart
                layout="vertical"
                data={p.platforms.map((plat) => ({
                  platform: plat.platform,
                  posts: plat.posts,
                  pct: plat.pct,
                }))}
                margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray={chartTokens.gridDash} stroke={chartTokens.gridStroke} horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={chartTokens.axisTick}
                  axisLine={chartTokens.axisLine}
                  tickLine={false}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <YAxis
                  type="category"
                  dataKey="platform"
                  width={100}
                  tick={chartTokens.axisTick}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={chartTokens.tooltipStyle}
                  labelStyle={chartTokens.tooltipLabelStyle}
                  itemStyle={chartTokens.tooltipItemStyle}
                  formatter={(value: number, _name: string, item: { payload?: { posts?: number } }) => [
                    `${item.payload?.posts ?? 0} posts · ${value}%`,
                    "Share",
                  ]}
                />
                <Bar dataKey="pct" name="Share" radius={[0, 3, 3, 0]} maxBarSize={18}>
                  {p.platforms.map((_, i) => (
                    <Cell key={i} fill={chartTokens.series[i % chartTokens.series.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Section>

        <Section title="04 · By creator" headline={p.byCreatorHeadline}>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-['Sarabun',sans-serif]" style={{ fontSize: 13 }}>
              <thead>
                <tr className="text-left text-muted-foreground">
                  {["Creator", "Status", "Spend", "Impressions", "Conv.", "Sales", "ROAS"].map((h) => (
                    <th key={h} className="px-[10px] py-[8px]" style={{ fontWeight: 500 }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.creators.map((c) => (
                  <tr key={c.name} style={{ borderTop: "1px solid var(--border)" }}>
                    <td className="px-[10px] py-[10px] text-foreground" style={{ fontWeight: 600 }}>
                      {c.name}
                    </td>
                    <td className="px-[10px] py-[10px] text-foreground">{c.status}</td>
                    <td className="px-[10px] py-[10px] text-foreground">{c.spend}</td>
                    <td className="px-[10px] py-[10px] text-foreground">{c.impressions}</td>
                    <td className="px-[10px] py-[10px] text-foreground">{c.conversions}</td>
                    <td className="px-[10px] py-[10px] text-foreground">{c.sales}</td>
                    <td className="px-[10px] py-[10px]">
                      <Chip good={c.good}>{c.roas}</Chip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <div
          className="bg-card p-[14px]"
          style={{
            borderRadius: "var(--radius)",
            border: "1px solid var(--accent, #0077DB)",
          }}
        >
          <div
            className="mb-[6px] font-['Sarabun',sans-serif] text-[11px] tracking-[0.4px]"
            style={{ color: "var(--accent, #0077DB)", fontWeight: 600 }}
          >
            RECOMMENDED NEXT ACTIONS
          </div>
          <ol
            className="m-0 pl-[18px] font-['Sarabun',sans-serif] text-foreground"
            style={{ lineHeight: 1.7, fontSize: 14 }}
          >
            {p.recommendations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </div>
    </ReportPageShell>
  );
}
