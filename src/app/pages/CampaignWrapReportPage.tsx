import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ReportPageShell, chartTokens, surfaceCardStyle, widgetTitleStyle } from "../components/ReportPageShell";
import { TvrInsightInjection, wrapCampaignInsights } from "../components/TvrInsightInjection";
import { Skeleton } from "../components/ui/skeleton";
import {
  isNavReportPinned,
  PINNED_NAV_EVENT,
  toggleNavReportPin,
} from "../pinnedNavReports";
import { canOpenWrap, COMPLETED_CAMPAIGN_LISTING, getCampaignReport } from "./campaignReportData";
import {
  buildWrapStory,
  wrapPinFor,
  type ChartAnomaly,
  type WrapStory,
} from "./campaignWrapStory";
import { useProgram } from "../programContext";
import pinIcon from "./ai-narrative-assets/pin.svg";
import refreshIcon from "./ai-narrative-assets/refresh.svg";
import historyIcon from "./ai-narrative-assets/history.svg";
import copyIcon from "./ai-narrative-assets/copy.svg";
import downloadIcon from "./ai-narrative-assets/download.svg";

type WrapTab = "prompt" | "markdown";
type DrawerView = "edit" | "history";

/** Styleguide V2 status tokens — never use --destructive for text (light mode = bg tint). */
function anomalyToneStyles(tone: ChartAnomaly["tone"]) {
  if (tone === "good") {
    return {
      border: chartTokens.successBorder,
      background: chartTokens.successBg,
      label: chartTokens.success,
    };
  }
  if (tone === "warn") {
    return {
      border: chartTokens.errorBorder,
      background: chartTokens.errorBg,
      label: chartTokens.error,
    };
  }
  return {
    border: "color-mix(in srgb, var(--accent) 40%, var(--border))",
    background: "color-mix(in srgb, var(--accent) 10%, var(--card))",
    label: "var(--accent)",
  };
}

function deltaColor(up?: boolean) {
  if (up === false) return chartTokens.error;
  if (up === true) return chartTokens.success;
  return "var(--muted-foreground)";
}

function AnomalyCallout({ items }: { items: ChartAnomaly[] }) {
  if (!items.length) return null;
  return (
    <div className="mt-[12px] flex flex-col gap-[8px]">
      {items.map((a) => {
        const tone = anomalyToneStyles(a.tone);
        return (
          <div
            key={a.label + a.detail.slice(0, 24)}
            className="rounded-[8px] px-[10px] py-[8px] font-['Sarabun',sans-serif]"
            style={{
              border: `1px solid ${tone.border}`,
              background: tone.background,
            }}
          >
            <div className="text-[11px] tracking-[0.3px]" style={{ color: tone.label, fontWeight: 600 }}>
              {a.tone === "warn" ? "ANOMALY" : a.tone === "good" ? "SIGNAL" : "NOTE"} · {a.label}
            </div>
            <div className="mt-[2px] text-[13px] leading-[18px] text-foreground">{a.detail}</div>
          </div>
        );
      })}
    </div>
  );
}

/** Figma DataViz section header: numbered label (subheader token) → bold insight → subdued body */
function Section({
  id,
  label,
  headline,
  body,
  children,
  anomalies,
}: {
  id: string;
  label: string;
  headline: string;
  body?: string;
  children: ReactNode;
  anomalies?: ChartAnomaly[];
}) {
  return (
    <section id={id} className="flex w-full flex-col gap-[16px]">
      <div className="flex w-full flex-col gap-[6px] font-['Sarabun',sans-serif]">
        <p
          className="m-0 text-foreground"
          style={{
            fontFamily: "var(--typography-font-family-font-family, Sarabun), Sarabun, sans-serif",
            fontSize: "var(--typography-font-size-subheader, 18px)",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: "var(--typography-line-height-subheader, 23px)",
          }}
        >
          {label}
        </p>
        <p className="m-0 text-[18px] leading-[normal] text-foreground" style={{ fontWeight: 700 }}>
          {headline}
        </p>
        {body && (
          <p className="m-0 text-[14px] leading-[normal] text-muted-foreground" style={{ fontWeight: 400 }}>
            {body}
          </p>
        )}
      </div>
      {children}
      {anomalies && <AnomalyCallout items={anomalies} />}
    </section>
  );
}

function ChartCard({
  label,
  note,
  children,
}: {
  label: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <div className="p-[14px]" style={surfaceCardStyle}>
      <div className="mb-[4px] text-foreground" style={widgetTitleStyle}>
        {label}
      </div>
      {note && (
        <div className="mb-[10px] font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
          {note}
        </div>
      )}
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

function InsightList({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "good" | "bad" | "next";
}) {
  const styles =
    tone === "good"
      ? { color: chartTokens.success, border: chartTokens.successBorder, background: chartTokens.successBg }
      : tone === "bad"
        ? { color: chartTokens.error, border: chartTokens.errorBorder, background: chartTokens.errorBg }
        : {
            color: "var(--accent)",
            border: "color-mix(in srgb, var(--accent) 40%, var(--border))",
            background: "color-mix(in srgb, var(--accent) 8%, var(--card))",
          };
  return (
    <div
      className="flex flex-col gap-[8px] p-[14px]"
      style={{
        borderRadius: "var(--radius)",
        border: `1px solid ${styles.border}`,
        background: styles.background,
      }}
    >
      <div
        style={{ ...widgetTitleStyle, color: styles.color }}
      >
        {title}
      </div>
      <ul
        className="m-0 list-disc pl-[18px] font-['Sarabun',sans-serif] text-foreground"
        style={{ fontSize: 14, lineHeight: 1.6 }}
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function PillTab({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full px-[12px] py-[6px] font-['Sarabun',sans-serif] text-[12px] cursor-pointer border-0"
      style={{
        background: active ? "var(--card)" : "transparent",
        color: active ? "var(--foreground)" : "var(--muted-foreground)",
        fontWeight: 600,
      }}
    >
      {children}
    </button>
  );
}

function CloseXIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ReportSkeleton() {
  return (
    <div className="flex w-full flex-col gap-[16px]" aria-busy="true" aria-label="Generating wrap report">
      <Skeleton className="h-[96px] w-full" />
      <div className="grid grid-cols-5 gap-[12px]">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-[88px] w-full" />
        ))}
      </div>
      <Skeleton className="h-[180px] w-full" />
    </div>
  );
}

export function CampaignWrapReportPage() {
  const { campaignId } = useParams();
  const navigate = useNavigate();
  const { selectedProgram } = useProgram();
  const report = getCampaignReport(campaignId);
  const story = useMemo(() => buildWrapStory(report), [report]);
  const pinTarget = useMemo(() => wrapPinFor(report), [report]);

  /* Leave wrap if the selected brand/program no longer owns this campaign */
  useEffect(() => {
    const row = COMPLETED_CAMPAIGN_LISTING.find((c) => c.id === report.id);
    if (row && row.programId !== selectedProgram.programId) {
      navigate("/campaigns", { replace: true, state: { tab: "completed", programSwitched: true } });
    }
  }, [report.id, selectedProgram.programId, navigate]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerView, setDrawerView] = useState<DrawerView>("edit");
  const [tab, setTab] = useState<WrapTab>("prompt");
  const [prompt, setPrompt] = useState(story.prompt);
  const [markdown, setMarkdown] = useState(story.markdown);
  const [isLoading, setIsLoading] = useState(false);
  const [pinned, setPinned] = useState(() => isNavReportPinned(pinTarget.id));
  const [historyStamp, setHistoryStamp] = useState(() => new Date().toLocaleString());

  useEffect(() => {
    setPrompt(story.prompt);
    setMarkdown(story.markdown);
    setPinned(isNavReportPinned(pinTarget.id));
  }, [story, pinTarget.id]);

  useEffect(() => {
    const sync = () => setPinned(isNavReportPinned(pinTarget.id));
    window.addEventListener(PINNED_NAV_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PINNED_NAV_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [pinTarget.id]);

  useEffect(() => {
    if (!isLoading) return;
    const t = window.setTimeout(() => setIsLoading(false), 1200);
    return () => window.clearTimeout(t);
  }, [isLoading]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (drawerView === "history") setDrawerView("edit");
        else setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, drawerView]);

  if (!canOpenWrap(report)) {
    return (
      <ReportPageShell
        title={report.name}
        breadcrumbs={[
          { label: "Campaigns", to: "/campaigns" },
          { label: "Wrap Report" },
        ]}
        subtitle="Completed campaigns only"
      >
        <div
          className="bg-card p-[16px] font-['Sarabun',sans-serif] text-foreground"
          style={{ borderRadius: "var(--radius)", border: "1px solid var(--border)" }}
        >
          Wrap Reports unlock when a campaign is completed.{" "}
          <Link className="text-accent underline" to={`/reports/campaign-performance/${report.id}`}>
            Open Campaign Performance instead
          </Link>
          .
        </div>
      </ReportPageShell>
    );
  }

  const w = report.wrap;

  function handleRegenerate() {
    setDrawerOpen(false);
    setHistoryStamp(new Date().toLocaleString());
    setIsLoading(true);
  }

  function handleGenerate() {
    setMarkdown(buildWrapStory(report).markdown);
    setDrawerOpen(false);
    setHistoryStamp(new Date().toLocaleString());
    setIsLoading(true);
  }

  function handleDownload() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.name.replace(/[^\w.-]+/g, "-").toLowerCase()}-wrap.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const sectionById = Object.fromEntries(story.sections.map((s) => [s.id, s])) as Record<
    string,
    WrapStory["sections"][number]
  >;

  return (
    <>
      <ReportPageShell
        title={report.name}
        breadcrumbs={[
          { label: "Campaigns", to: "/campaigns" },
          { label: "Wrap Report" },
          { label: report.name },
        ]}
        subtitle={`AI-generated Campaign Wrap · ${report.advertiser} · ${report.timeline}`}
        actions={
          <div className="flex items-center gap-[10px]">
            <button
              type="button"
              onClick={() => toggleNavReportPin(pinTarget)}
              disabled={isLoading}
              className="inline-flex h-[40px] min-w-[65px] shrink-0 cursor-pointer items-center justify-center gap-[8px] px-[16px] font-['Sarabun',sans-serif] disabled:opacity-60"
              style={{
                borderRadius: "var(--radius-button, 9999px)",
                background: pinned ? "transparent" : "var(--muted)",
                border: pinned ? "1px solid transparent" : "1px solid var(--muted)",
                color: "var(--foreground)",
                fontSize: 14,
                lineHeight: "18px",
                fontWeight: 600,
              }}
            >
              <img src={pinIcon} alt="" width={16} height={16} className="block size-[16px]" />
              {pinned ? "Unpin" : "Pin to sidenav"}
            </button>
            <button
              type="button"
              onClick={handleRegenerate}
              disabled={isLoading}
              className="inline-flex h-[40px] min-w-[65px] shrink-0 cursor-pointer items-center justify-center gap-[8px] px-[16px] font-['Sarabun',sans-serif] disabled:cursor-wait disabled:opacity-60"
              style={{
                borderRadius: "var(--radius-button, 9999px)",
                background: "var(--muted)",
                border: "1px solid var(--muted)",
                color: "var(--foreground)",
                fontSize: 14,
                lineHeight: "18px",
                fontWeight: 600,
              }}
            >
              <img src={refreshIcon} alt="" width={16} height={16} className="block size-[16px]" />
              Regenerate
            </button>
            <button
              type="button"
              onClick={() => {
                setDrawerView("edit");
                setTab("prompt");
                setDrawerOpen(true);
              }}
              disabled={isLoading}
              className="inline-flex h-[40px] min-w-[65px] cursor-pointer items-center justify-center gap-[8px] px-[16px] font-['Sarabun',sans-serif] text-white disabled:opacity-60"
              style={{
                borderRadius: "var(--radius-button, 9999px)",
                background: "var(--button-primary, #1D66DE)",
                border: "none",
                fontSize: 14,
                lineHeight: "18px",
                fontWeight: 600,
              }}
            >
              Edit prompt
            </button>
          </div>
        }
      >
        {isLoading ? (
          <ReportSkeleton />
        ) : (
          <div
            className="flex w-full flex-col gap-[40px]"
            style={{ opacity: drawerOpen ? 0.55 : 1, transition: "opacity 0.2s ease" }}
          >
              <div
                className="bg-card overflow-hidden"
                style={{ borderRadius: "var(--radius)", border: "1px solid var(--border)" }}
              >
                <div className="flex flex-col gap-[14px] p-[16px] lg:flex-row lg:items-start">
                  {report.coverImage && (
                    <img
                      src={report.coverImage}
                      alt=""
                      className="h-[96px] w-[96px] shrink-0 rounded-[8px] object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div
                      className="mb-[6px] font-['Sarabun',sans-serif] text-[11px] tracking-[0.4px]"
                      style={{ color: "var(--accent, #0077DB)", fontWeight: 600 }}
                    >
                      {story.takeawayTitle}
                    </div>
                    <div
                      className="font-['Sarabun',sans-serif] text-foreground"
                      style={{ fontSize: "var(--text-lg)", fontWeight: 600, lineHeight: 1.4 }}
                    >
                      {story.takeaway}
                    </div>
                    <div
                      className="mt-[8px] font-['Sarabun',sans-serif] text-muted-foreground"
                      style={{ fontSize: "var(--text-base)", lineHeight: 1.5 }}
                    >
                      {story.takeawayBody}
                    </div>
                    {report.categories.length > 0 && (
                      <div className="mt-[10px] flex flex-wrap gap-[6px]">
                        {report.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-full px-[10px] py-[3px] font-['Sarabun',sans-serif] text-foreground"
                            style={{ fontSize: 12, fontWeight: 600, background: "var(--muted)" }}
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Hide TVR conditional layer only on Speak Closer wrap */}
              {report.id !== "4892" && (
                <TvrInsightInjection
                  insights={wrapCampaignInsights(report.name)}
                  surfaceLabel="TVR insight injection · Campaign Wrap"
                />
              )}

              <div className="grid w-full grid-cols-2 gap-[12px] lg:grid-cols-5">
                {w.kpis.map((k) => (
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
                    {k.subheader && (
                      <div
                        className="mt-[2px] font-['Sarabun',sans-serif] text-muted-foreground"
                        style={{ fontSize: 11 }}
                      >
                        {k.subheader}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {w.efficiency && (
                <div className="grid w-full grid-cols-2 gap-[12px] lg:grid-cols-6">
                  {[
                    { label: "CPC", value: w.efficiency.cpc },
                    { label: "CPA", value: w.efficiency.cpa },
                    { label: "CTR", value: w.efficiency.ctr },
                    { label: "CVR", value: w.efficiency.cvr },
                    { label: "Eng. rate", value: w.efficiency.engRate },
                    { label: "Frequency", value: w.efficiency.frequency },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="bg-card px-[12px] py-[10px]"
                      style={{ borderRadius: "var(--radius)", border: "1px solid var(--border)" }}
                    >
                      <div className="text-foreground" style={widgetTitleStyle}>
                        {item.label}
                      </div>
                      <div
                        className="mt-[4px] font-['Sarabun',sans-serif] text-foreground"
                        style={{ fontSize: 16, fontWeight: 700 }}
                      >
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 01 Budget */}
              <Section
                id="budget"
                label="01  Budget"
                headline={sectionById.budget.headline}
                body={sectionById.budget.body}
                anomalies={sectionById.budget.anomalies}
              >
                <ul className="m-0 list-disc pl-[18px] font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 14, lineHeight: 1.6 }}>
                  {sectionById.budget.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {w.financialLenses && (
                  <div className="mt-[12px] grid grid-cols-1 gap-[12px] lg:grid-cols-3">
                    {[w.financialLenses.direct, w.financialLenses.partner, w.financialLenses.overlap].map((lens) => (
                      <ChartCard key={lens.label} label={lens.label}>
                        <div className="grid grid-cols-3 gap-[8px]">
                          <div>
                            <div className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 11 }}>
                              Sales
                            </div>
                            <div className="font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 16, fontWeight: 700 }}>
                              {lens.sales}
                            </div>
                          </div>
                          <div>
                            <div className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 11 }}>
                              Spend
                            </div>
                            <div className="font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 16, fontWeight: 700 }}>
                              {lens.spend}
                            </div>
                          </div>
                          <div>
                            <div className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 11 }}>
                              ROAS
                            </div>
                            <div className="font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 16, fontWeight: 700 }}>
                              {lens.roas}
                            </div>
                          </div>
                        </div>
                        {"excludedPartnerDays" in lens && lens.excludedPartnerDays ? (
                          <div className="mt-[8px] font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 11 }}>
                            {lens.excludedPartnerDays} partner-days excluded for overlap
                          </div>
                        ) : null}
                      </ChartCard>
                    ))}
                  </div>
                )}
                {(w.benchmarks?.length || w.overlapCampaigns?.length) && (
                  <div className="mt-[12px] grid grid-cols-1 gap-[12px] lg:grid-cols-2">
                    {!!w.benchmarks?.length && (
                      <ChartCard label={w.peerRank ? `Matched peers (you #${w.peerRank})` : "Matched peers"}>
                        <div className="flex flex-col gap-[8px]">
                          {w.benchmarks.slice(0, 4).map((b) => (
                            <div key={b.id} className="flex items-start justify-between gap-[8px]">
                              <div className="min-w-0">
                                <div className="truncate font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 13, fontWeight: 600 }}>
                                  {b.name}
                                </div>
                                {!!b.peerReasons?.length && (
                                  <div className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 11 }}>
                                    {b.peerReasons.slice(0, 2).join(" · ")}
                                  </div>
                                )}
                              </div>
                              <div className="shrink-0 text-right font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 12 }}>
                                {b.roas}
                                <div className="text-muted-foreground">{b.spend}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </ChartCard>
                    )}
                    {!!w.overlapCampaigns?.length && (
                      <ChartCard label="Overlapping campaigns">
                        <div className="flex flex-col gap-[8px]">
                          {w.overlapCampaigns.map((o) => (
                            <div key={o.id} className="flex items-start justify-between gap-[8px]">
                              <div className="min-w-0 truncate font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 13, fontWeight: 600 }}>
                                {o.name}
                              </div>
                              <div className="shrink-0 font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
                                {o.overlapDays}d · {o.sharedCreators} shared
                              </div>
                            </div>
                          ))}
                        </div>
                      </ChartCard>
                    )}
                  </div>
                )}
              </Section>

              {/* 02 Delivery */}
              <Section
                id="delivery"
                label="02  Spend & delivery"
                headline={sectionById.delivery.headline}
                body={sectionById.delivery.body}
                anomalies={story.spendAnomalies}
              >
                <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-2">
                  <ChartCard label="Budget pacing" note="Cumulative % of recorded budget spent">
                    <ResponsiveContainer width="100%" height={160}>
                      <BarChart
                        data={w.spendBars.map((value, i) => ({
                          period: `P${i + 1}`,
                          value,
                          flagged: story.spendAnomalies.some((a) => a.index === i),
                        }))}
                        margin={{ top: 4, right: 4, left: -18, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray={chartTokens.gridDash} stroke={chartTokens.gridStroke} vertical={false} />
                        <XAxis dataKey="period" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} interval={1} />
                        <YAxis
                          tick={chartTokens.axisTick}
                          axisLine={false}
                          tickLine={false}
                          domain={[0, 100]}
                          tickFormatter={(v: number) => `${v}%`}
                        />
                        <Tooltip
                          contentStyle={chartTokens.tooltipStyle}
                          labelStyle={chartTokens.tooltipLabelStyle}
                          itemStyle={chartTokens.tooltipItemStyle}
                          formatter={(value: number) => [`${value}%`, "Pace"]}
                        />
                        <Bar dataKey="value" name="Pace" radius={[3, 3, 0, 0]} maxBarSize={28}>
                          {w.spendBars.map((_, i) => {
                            const flagged = story.spendAnomalies.some((a) => a.index === i);
                            return (
                              <Cell
                                key={i}
                                fill={flagged ? chartTokens.error : chartTokens.primary}
                                fillOpacity={flagged || i > 8 ? 1 : 0.55}
                              />
                            );
                          })}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartCard>
                  <ChartCard label="Creator recruitment">
                    <div className="grid grid-cols-2 gap-[10px]">
                      {w.recruitment.map((r) => (
                        <div key={r.label}>
                          <div className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
                            {r.label}
                          </div>
                          <div
                            className="font-['Sarabun',sans-serif] text-foreground"
                            style={{ fontSize: 18, fontWeight: 700 }}
                          >
                            {r.value}
                          </div>
                          {r.sub && (
                            <div className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 11 }}>
                              {r.sub}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </ChartCard>
                </div>
                {w.taskFunnel && w.taskFunnel.total > 0 && (
                  <div className="mt-[12px]">
                    <ChartCard label="Task completion funnel" note={`${w.taskFunnel.total} total tasks`}>
                      <ResponsiveContainer width="100%" height={180}>
                        <BarChart
                          data={[
                            { step: "Submitted", value: w.taskFunnel.submitted },
                            { step: "Approved", value: w.taskFunnel.approved },
                            { step: "Pending", value: w.taskFunnel.pending },
                            { step: "Rejected", value: w.taskFunnel.rejected },
                            { step: "Unknown", value: w.taskFunnel.unknown },
                          ]}
                          margin={{ top: 4, right: 8, left: -8, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray={chartTokens.gridDash} stroke={chartTokens.gridStroke} vertical={false} />
                          <XAxis dataKey="step" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
                          <YAxis tick={chartTokens.axisTick} axisLine={false} tickLine={false} />
                          <Tooltip
                            contentStyle={chartTokens.tooltipStyle}
                            labelStyle={chartTokens.tooltipLabelStyle}
                            itemStyle={chartTokens.tooltipItemStyle}
                          />
                          <Bar dataKey="value" name="Tasks" radius={[3, 3, 0, 0]} maxBarSize={40}>
                            {["Submitted", "Approved", "Pending", "Rejected", "Unknown"].map((step, i) => (
                              <Cell
                                key={step}
                                fill={
                                  step === "Pending" || step === "Rejected" || step === "Unknown"
                                    ? chartTokens.error
                                    : step === "Approved"
                                      ? chartTokens.success
                                      : chartTokens.primary
                                }
                                fillOpacity={i === 4 ? 0.7 : 1}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartCard>
                  </div>
                )}
              </Section>

              {/* 03 Performance */}
              <Section
                id="performance"
                label="03  Performance drivers"
                headline={sectionById.performance.headline}
                body={sectionById.performance.body}
                anomalies={[...story.funnelAnomalies, ...story.cadenceAnomalies].slice(0, 3)}
              >
                <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-2">
                  <ChartCard label="Tracked funnel">
                    <ResponsiveContainer width="100%" height={Math.max(140, w.funnel.length * 36)}>
                      <BarChart
                        layout="vertical"
                        data={w.funnel.map((step, i) => ({
                          label: step.label,
                          display: step.value,
                          pct: step.pct,
                          flagged: story.funnelAnomalies.some((a) => a.index === i),
                        }))}
                        margin={{ top: 4, right: 12, left: 8, bottom: 0 }}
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
                          dataKey="label"
                          width={88}
                          tick={chartTokens.axisTick}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          contentStyle={chartTokens.tooltipStyle}
                          labelStyle={chartTokens.tooltipLabelStyle}
                          itemStyle={chartTokens.tooltipItemStyle}
                          formatter={(_value: number, _name: string, item: { payload?: { display?: string; flagged?: boolean } }) => [
                            item.payload?.display ?? "",
                            item.payload?.flagged ? "Leak" : "Volume",
                          ]}
                        />
                        <Bar dataKey="pct" name="Funnel" radius={[0, 3, 3, 0]} maxBarSize={18}>
                          {w.funnel.map((_, i) => {
                            const flagged = story.funnelAnomalies.some((a) => a.index === i);
                            return <Cell key={i} fill={flagged ? chartTokens.error : chartTokens.primary} />;
                          })}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartCard>
                  <ChartCard
                    label="Publishing cadence"
                    note={w.monthlyPosts?.length ? "Posts by month" : "Distinct published posts by period"}
                  >
                    <ResponsiveContainer width="100%" height={160}>
                      <BarChart
                        data={(w.monthlyPosts?.length
                          ? w.monthlyPosts.map((mp, i) => ({
                              period: mp.label,
                              value: mp.posts,
                              flagged: story.cadenceAnomalies.some((a) => a.index === i),
                            }))
                          : w.cadenceBars.map((value, i) => ({
                              period: w.cadenceLabels?.[i] || `P${i + 1}`,
                              value,
                              flagged: story.cadenceAnomalies.some((a) => a.index === i),
                            }))
                        )}
                        margin={{ top: 4, right: 4, left: -18, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray={chartTokens.gridDash} stroke={chartTokens.gridStroke} vertical={false} />
                        <XAxis dataKey="period" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
                        <YAxis tick={chartTokens.axisTick} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={chartTokens.tooltipStyle}
                          labelStyle={chartTokens.tooltipLabelStyle}
                          itemStyle={chartTokens.tooltipItemStyle}
                          formatter={(value: number) => [value, "Posts"]}
                        />
                        <Bar dataKey="value" name="Posts" fill={chartTokens.secondary} radius={[3, 3, 0, 0]} maxBarSize={36}>
                          {(w.monthlyPosts?.length ? w.monthlyPosts : w.cadenceBars).map((_, i) => {
                            const flagged = story.cadenceAnomalies.some((a) => a.index === i);
                            return <Cell key={i} fill={flagged ? chartTokens.error : chartTokens.secondary} />;
                          })}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartCard>
                </div>
                {w.engagementBreakdown && (
                  <div className="mt-[12px] grid grid-cols-3 gap-[12px]">
                    {[
                      { label: "Likes", value: w.engagementBreakdown.likesLabel },
                      { label: "Comments", value: w.engagementBreakdown.commentsLabel },
                      { label: "Shares", value: w.engagementBreakdown.sharesLabel },
                    ].map((item) => (
                      <ChartCard key={item.label} label={item.label}>
                        <div className="font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 22, fontWeight: 700 }}>
                          {item.value}
                        </div>
                      </ChartCard>
                    ))}
                  </div>
                )}
              </Section>

              {/* 04 Creators */}
              <Section
                id="creators"
                label="04  Creator allocation"
                headline={sectionById.creators.headline}
                body={sectionById.creators.body}
                anomalies={story.creatorAnomalies}
              >
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse font-['Sarabun',sans-serif]" style={{ fontSize: 13 }}>
                    <thead>
                      <tr className="text-left text-muted-foreground">
                        {["Creator", "Followers", "Posts", "Eng. rate", "Spend", "Sales", "ROAS"].map((h) => (
                          <th key={h} className="px-[10px] py-[8px]" style={{ fontWeight: 500 }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {w.creators.map((c, i) => {
                        const flagged = story.creatorAnomalies.some(
                          (a) => a.index === i || (a.tone === "warn" && i === 0 && /concentration/i.test(a.label)),
                        );
                        return (
                          <tr
                            key={c.name}
                            style={{
                              borderTop: "1px solid var(--border)",
                              background: flagged ? chartTokens.errorBg : undefined,
                            }}
                          >
                            <td className="px-[10px] py-[10px] text-foreground" style={{ fontWeight: 600 }}>
                              <div>{c.displayName || c.name}</div>
                              <div className="text-muted-foreground" style={{ fontSize: 11, fontWeight: 400 }}>
                                {c.name}
                              </div>
                            </td>
                            <td className="px-[10px] py-[10px] text-foreground">{c.followers || "—"}</td>
                            <td className="px-[10px] py-[10px] text-foreground">{c.posts || "—"}</td>
                            <td className="px-[10px] py-[10px] text-foreground">{c.engRate || "—"}</td>
                            <td className="px-[10px] py-[10px] text-foreground">{c.spend}</td>
                            <td className="px-[10px] py-[10px] text-foreground">{c.sales}</td>
                            <td className="px-[10px] py-[10px]">
                              <Chip good={c.good}>{c.roas}</Chip>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {w.demographics && (
                  <div className="mt-[12px] grid grid-cols-1 gap-[12px] lg:grid-cols-3">
                    <ChartCard label="Audience age">
                      <ResponsiveContainer width="100%" height={160}>
                        <BarChart
                          data={Object.entries(w.demographics.age || {}).map(([bucket, pct]) => ({
                            bucket,
                            pct: Number(pct) || 0,
                          }))}
                          margin={{ top: 4, right: 4, left: -18, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray={chartTokens.gridDash} stroke={chartTokens.gridStroke} vertical={false} />
                          <XAxis dataKey="bucket" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
                          <YAxis tick={chartTokens.axisTick} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}%`} />
                          <Tooltip
                            contentStyle={chartTokens.tooltipStyle}
                            labelStyle={chartTokens.tooltipLabelStyle}
                            itemStyle={chartTokens.tooltipItemStyle}
                            formatter={(value: number) => [`${value}%`, "Share"]}
                          />
                          <Bar dataKey="pct" name="Share" fill={chartTokens.primary} radius={[3, 3, 0, 0]} maxBarSize={28} />
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartCard>
                    <ChartCard label="Audience gender">
                      <div className="flex flex-col gap-[8px]">
                        {Object.entries(w.demographics.gender || {}).map(([g, pct]) => (
                          <div key={g} className="flex justify-between font-['Sarabun',sans-serif]" style={{ fontSize: 13 }}>
                            <span className="text-muted-foreground">{g === "F" ? "Female" : g === "M" ? "Male" : "Unknown"}</span>
                            <span className="text-foreground" style={{ fontWeight: 600 }}>
                              {pct}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </ChartCard>
                    <ChartCard label="In-market / geo">
                      {w.demographics.inMarketPct != null && (
                        <div className="mb-[10px]">
                          <div className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 11 }}>
                            In-market ({w.demographics.inMarketCountry || "—"})
                          </div>
                          <div className="font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 22, fontWeight: 700 }}>
                            {w.demographics.inMarketPct}%
                          </div>
                        </div>
                      )}
                      <div className="flex flex-col gap-[6px]">
                        {(w.demographics.geo || []).slice(0, 4).map((g) => (
                          <div key={g.country} className="flex justify-between font-['Sarabun',sans-serif]" style={{ fontSize: 12 }}>
                            <span className="text-muted-foreground">{g.country}</span>
                            <span className="text-foreground" style={{ fontWeight: 600 }}>
                              {g.pct}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </ChartCard>
                  </div>
                )}
              </Section>

              {/* 05 Creative */}
              <Section
                id="creative"
                label="05  Creative readout"
                headline={sectionById.creative.headline}
                body={sectionById.creative.body}
                anomalies={sectionById.creative.anomalies}
              >
                <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-2">
                  {!!w.platforms.length && (
                    <ChartCard label="Posts by platform">
                      <ResponsiveContainer width="100%" height={Math.max(140, w.platforms.length * 40)}>
                        <BarChart
                          layout="vertical"
                          data={w.platforms.map((p, i) => ({
                            platform: p.platform,
                            posts: p.posts,
                            pct: p.pct,
                            flagged: story.platformAnomalies.some((a) => a.index === i),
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
                            {w.platforms.map((_, i) => {
                              const flagged = story.platformAnomalies.some((a) => a.index === i);
                              return <Cell key={i} fill={flagged ? chartTokens.error : chartTokens.primary} />;
                            })}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartCard>
                  )}
                  {w.sentiment && (
                    <ChartCard label={`Post sentiment (${w.sentiment.total} classified)`}>
                      <div className="flex items-center gap-[16px]">
                        <ResponsiveContainer width="45%" height={140}>
                          <PieChart>
                            <Pie
                              data={[
                                { name: "Positive", value: w.sentiment.positive, fill: chartTokens.success },
                                { name: "Neutral", value: w.sentiment.neutral, fill: chartTokens.secondary },
                                { name: "Negative", value: w.sentiment.negative, fill: chartTokens.error },
                              ].filter((d) => d.value > 0)}
                              dataKey="value"
                              nameKey="name"
                              innerRadius={32}
                              outerRadius={56}
                              stroke="var(--card)"
                              strokeWidth={2}
                            >
                              {[
                                { name: "Positive", value: w.sentiment.positive, fill: chartTokens.success },
                                { name: "Neutral", value: w.sentiment.neutral, fill: chartTokens.secondary },
                                { name: "Negative", value: w.sentiment.negative, fill: chartTokens.error },
                              ]
                                .filter((d) => d.value > 0)
                                .map((d) => (
                                  <Cell key={d.name} fill={d.fill} />
                                ))}
                            </Pie>
                            <Tooltip
                              contentStyle={chartTokens.tooltipStyle}
                              labelStyle={chartTokens.tooltipLabelStyle}
                              itemStyle={chartTokens.tooltipItemStyle}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="flex flex-1 flex-col gap-[8px]">
                          {[
                            { label: "Positive", pct: w.sentiment.positivePct, color: chartTokens.success },
                            { label: "Neutral", pct: w.sentiment.neutralPct, color: chartTokens.secondary },
                            { label: "Negative", pct: w.sentiment.negativePct, color: chartTokens.error },
                          ].map((row) => (
                            <div key={row.label} className="flex items-center justify-between gap-[8px]">
                              <div className="flex items-center gap-[8px]">
                                <span className="inline-block size-[8px] rounded-full" style={{ background: row.color }} />
                                <span className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 13 }}>
                                  {row.label}
                                </span>
                              </div>
                              <span className="font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 13, fontWeight: 700 }}>
                                {row.pct}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </ChartCard>
                  )}
                </div>

                {!!w.postTypes?.length && (
                  <div className="mt-[12px] overflow-x-auto">
                    <ChartCard label="Format economics">
                      <table className="w-full border-collapse font-['Sarabun',sans-serif]" style={{ fontSize: 13 }}>
                        <thead>
                          <tr className="text-left text-muted-foreground">
                            {["Format", "Posts", "Impressions", "Engagements", "Eng. rate", "Sales", "ROAS"].map((h) => (
                              <th key={h} className="px-[10px] py-[8px]" style={{ fontWeight: 500 }}>
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {w.postTypes.map((pt) => (
                            <tr key={pt.postType} style={{ borderTop: "1px solid var(--border)" }}>
                              <td className="px-[10px] py-[10px] text-foreground" style={{ fontWeight: 600 }}>
                                {pt.postType}
                              </td>
                              <td className="px-[10px] py-[10px] text-foreground">{pt.posts}</td>
                              <td className="px-[10px] py-[10px] text-foreground">{pt.impressionsLabel}</td>
                              <td className="px-[10px] py-[10px] text-foreground">{pt.engagementsLabel}</td>
                              <td className="px-[10px] py-[10px] text-foreground">{pt.engRateLabel}</td>
                              <td className="px-[10px] py-[10px] text-foreground">{pt.salesLabel}</td>
                              <td className="px-[10px] py-[10px] text-foreground">{pt.roasLabel}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </ChartCard>
                  </div>
                )}

                {(!!w.themes?.length || w.richContent) && (
                  <div className="mt-[12px] grid grid-cols-1 gap-[12px] lg:grid-cols-2">
                    {!!w.themes?.length && (
                      <ChartCard label="Classified themes">
                        <ResponsiveContainer width="100%" height={Math.max(140, w.themes.length * 36)}>
                          <BarChart
                            layout="vertical"
                            data={w.themes.map((t) => ({ name: t.name, posts: t.posts }))}
                            margin={{ top: 4, right: 12, left: 8, bottom: 0 }}
                          >
                            <CartesianGrid strokeDasharray={chartTokens.gridDash} stroke={chartTokens.gridStroke} horizontal={false} />
                            <XAxis type="number" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
                            <YAxis
                              type="category"
                              dataKey="name"
                              width={100}
                              tick={chartTokens.axisTick}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip
                              contentStyle={chartTokens.tooltipStyle}
                              labelStyle={chartTokens.tooltipLabelStyle}
                              itemStyle={chartTokens.tooltipItemStyle}
                              formatter={(value: number) => [value, "Posts"]}
                            />
                            <Bar dataKey="posts" name="Posts" fill={chartTokens.accent} radius={[0, 3, 3, 0]} maxBarSize={18} />
                          </BarChart>
                        </ResponsiveContainer>
                      </ChartCard>
                    )}
                    {w.richContent && (w.richContent.reels > 0 || w.richContent.stories > 0) && (
                      <ChartCard label="Instagram Reels & Stories">
                        <div className="grid grid-cols-2 gap-[12px]">
                          <div>
                            <div className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
                              Reels
                            </div>
                            <div className="font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 22, fontWeight: 700 }}>
                              {w.richContent.reels}
                            </div>
                            <div className="mt-[4px] font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
                              {w.richContent.reelPlaysLabel} plays · {w.richContent.reelSaves} saves
                            </div>
                          </div>
                          <div>
                            <div className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
                              Stories
                            </div>
                            <div className="font-['Sarabun',sans-serif] text-foreground" style={{ fontSize: 22, fontWeight: 700 }}>
                              {w.richContent.stories}
                            </div>
                            <div className="mt-[4px] font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
                              {w.richContent.storyViewsLabel} views · {w.richContent.storyReplies} replies
                            </div>
                          </div>
                        </div>
                        <div className="mt-[12px] grid grid-cols-2 gap-[8px] font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
                          <div>Taps forward: {w.richContent.storyTapsForward.toLocaleString()}</div>
                          <div>Taps back: {w.richContent.storyTapsBack.toLocaleString()}</div>
                          <div>Skips: {w.richContent.storySkips.toLocaleString()}</div>
                          <div>Exits: {w.richContent.storyExits.toLocaleString()}</div>
                          <div>Profile visits: {w.richContent.storyProfileVisits.toLocaleString()}</div>
                          <div>Follows: {w.richContent.storyFollows.toLocaleString()}</div>
                        </div>
                      </ChartCard>
                    )}
                  </div>
                )}

                {!w.platforms.length && !w.sentiment && !w.postTypes?.length && (
                  <div
                    className="rounded-[8px] px-[12px] py-[10px] font-['Sarabun',sans-serif] text-muted-foreground"
                    style={{ fontSize: 13, border: "1px solid var(--border)", background: "var(--muted)" }}
                  >
                    This flight has limited creative / post-level tracking (sparse profile). Delivery and budget sections above are still authoritative.
                  </div>
                )}
              </Section>

              <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-3">
                <InsightList title="WHAT WORKED" items={story.worked} tone="good" />
                <InsightList title="WHAT DIDN'T" items={story.didnt} tone="bad" />
                <InsightList title="WHAT TO CHANGE NEXT TIME" items={story.nextTime} tone="next" />
              </div>

              <div
                className="bg-card p-[14px]"
                style={{ borderRadius: "var(--radius)", border: "1px solid var(--accent, #0077DB)" }}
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
                  {story.recommendations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>

              <div className="flex items-center gap-[10px]">
                <button
                  type="button"
                  onClick={() => navigate(`/reports/campaign-performance/${report.id}`)}
                  className="inline-flex h-[40px] items-center px-[16px] font-['Sarabun',sans-serif] text-foreground"
                  style={{
                    borderRadius: "var(--radius-button)",
                    background: "var(--muted)",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  View Performance
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/campaigns")}
                  className="inline-flex h-[40px] items-center gap-[6px] px-[16px] font-['Sarabun',sans-serif] text-foreground"
                  style={{
                    borderRadius: "var(--radius-button)",
                    background: "transparent",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  <ChevronLeft className="size-[16px]" />
                  Back to Campaigns
                </button>
              </div>
          </div>
        )}
      </ReportPageShell>

      {drawerOpen && (
        <>
          <button
            type="button"
            aria-label="Close prompt drawer overlay"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-[200] cursor-pointer border-0"
            style={{ background: "rgba(0,0,0,0.35)" }}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={drawerView === "history" ? "History" : "Campaign Wrap"}
            className="fixed bottom-0 right-0 top-0 z-[201] flex flex-col overflow-hidden"
            style={{
              width: "min(517px, 100vw)",
              background: "var(--card)",
              borderLeft: "1px solid var(--border)",
              boxShadow: "var(--elevation-sm, -12px 0 40px rgba(0,0,0,0.18))",
              animation: "aiPromptDrawerIn 180ms ease-out",
            }}
          >
            <style>{`@keyframes aiPromptDrawerIn { from { transform: translateX(24px); opacity: 0.6; } to { transform: translateX(0); opacity: 1; } }`}</style>

            <div
              className="flex shrink-0 flex-col gap-[16px] p-[32px]"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              {drawerView === "edit" ? (
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setDrawerOpen(false)}
                  className="flex size-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-button,9999px)] border-0"
                  style={{ background: "var(--muted)" }}
                >
                  <CloseXIcon />
                </button>
              ) : (
                <button
                  type="button"
                  aria-label="Back"
                  onClick={() => setDrawerView("edit")}
                  className="flex size-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-button,9999px)] border-0"
                  style={{ background: "var(--muted)", color: "var(--foreground)" }}
                >
                  <ChevronLeft size={18} />
                </button>
              )}
              <div className="flex w-full flex-col items-start gap-[8px]">
                <h2
                  className="m-0 font-['Sarabun',sans-serif] capitalize"
                  style={{ color: "var(--foreground)", fontWeight: 700, fontSize: 24, lineHeight: "30px" }}
                >
                  {drawerView === "history" ? "History" : "Campaign Wrap"}
                </h2>
                {drawerView === "edit" && (
                  <p
                    className="m-0 font-['Sarabun',sans-serif]"
                    style={{ color: "var(--muted-foreground)", fontWeight: 400, fontSize: 14, lineHeight: "18px" }}
                  >
                    Executive wrap prompt for {report.name}
                  </p>
                )}
              </div>
            </div>

            {drawerView === "history" ? (
              <div className="flex min-h-0 flex-1 flex-col gap-[24px] overflow-auto p-[32px]">
                <button
                  type="button"
                  onClick={() => setDrawerView("edit")}
                  className="flex w-full cursor-pointer items-center justify-between border-0 bg-transparent px-0 pb-[20px] text-left"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <div className="flex min-w-0 flex-col gap-[2px]">
                    <div className="flex items-center gap-[8px]">
                      <span
                        className="font-['Sarabun',sans-serif]"
                        style={{ color: "var(--foreground)", fontWeight: 700, fontSize: 14 }}
                      >
                        Version 1
                      </span>
                      <span
                        className="inline-flex size-[16px] shrink-0 items-center justify-center rounded-full"
                        style={{ background: "var(--foreground)", color: "var(--card)" }}
                      >
                        <Check size={10} strokeWidth={3} />
                      </span>
                    </div>
                    <span
                      className="font-['Sarabun',sans-serif]"
                      style={{ color: "var(--muted-foreground)", fontSize: 12 }}
                    >
                      {historyStamp}
                    </span>
                  </div>
                  <ChevronRight size={16} style={{ color: "var(--muted-foreground)" }} />
                </button>
              </div>
            ) : (
              <>
                <div className="min-h-0 flex-1 overflow-auto p-[32px]">
                  <div
                    className="flex h-full min-h-[420px] flex-col gap-[8px] overflow-hidden p-[12px]"
                    style={{ background: "#18191d", border: "1px solid var(--border)", borderRadius: 8 }}
                  >
                    <div className="flex w-full items-start gap-[8px]">
                      <div
                        className="flex items-center gap-[4px] rounded-full p-[4px]"
                        style={{ background: "var(--muted)" }}
                      >
                        <PillTab active={tab === "prompt"} onClick={() => setTab("prompt")}>
                          Prompt
                        </PillTab>
                        <PillTab active={tab === "markdown"} onClick={() => setTab("markdown")}>
                          Markdown
                        </PillTab>
                      </div>
                      <div className="ml-auto flex items-center gap-[4px]">
                        <button
                          type="button"
                          aria-label="History"
                          onClick={() => setDrawerView("history")}
                          className="flex size-[32px] cursor-pointer items-center justify-center rounded-full border-0"
                          style={{ background: "transparent" }}
                        >
                          <img src={historyIcon} alt="" className="size-[16px]" />
                        </button>
                        <button
                          type="button"
                          aria-label="Copy"
                          onClick={() => navigator.clipboard?.writeText(tab === "prompt" ? prompt : markdown)}
                          className="flex size-[32px] cursor-pointer items-center justify-center rounded-full border-0"
                          style={{ background: "transparent" }}
                        >
                          <img src={copyIcon} alt="" className="size-[16px]" />
                        </button>
                        <button
                          type="button"
                          aria-label="Download"
                          onClick={handleDownload}
                          className="flex size-[32px] cursor-pointer items-center justify-center rounded-full border-0"
                          style={{ background: "transparent" }}
                        >
                          <img src={downloadIcon} alt="" className="size-[16px]" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      value={tab === "prompt" ? prompt : markdown}
                      onChange={(e) =>
                        tab === "prompt" ? setPrompt(e.target.value) : setMarkdown(e.target.value)
                      }
                      className="min-h-0 flex-1 w-full resize-none border-0 bg-transparent p-[8px] font-['Sarabun',sans-serif] text-[13px] leading-[18px] text-[#e4e5e8] outline-none"
                    />
                  </div>
                </div>
                <div
                  className="flex shrink-0 items-center justify-end gap-[10px] p-[24px]"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="h-[40px] cursor-pointer rounded-button px-[16px] font-['Sarabun',sans-serif] text-foreground"
                    style={{ background: "var(--muted)", fontSize: 14, fontWeight: 600 }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleGenerate}
                    className="h-[40px] cursor-pointer rounded-button px-[16px] font-['Sarabun',sans-serif] text-white"
                    style={{ background: "var(--button-primary, #1D66DE)", fontSize: 14, fontWeight: 600 }}
                  >
                    Generate
                  </button>
                </div>
              </>
            )}
          </aside>
        </>
      )}
    </>
  );
}
