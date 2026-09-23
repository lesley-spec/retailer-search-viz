import { useMemo, useState } from "react";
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
  InsightBox,
  MeasurementShell,
  StatRow,
  ToneTag,
} from "./MeasurementChrome.v3";
import {
  ReportSelect,
  ReportTableCard,
  Th,
  Td,
  chartTokens,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../../components/ReportPageShell";
import {
  blogIndexability,
  blogVolume,
  contentPosts,
  contentStats,
  contentTimeline,
  igCiteRate,
  igDonut,
  ytVideoTypes,
} from "../../data/gapMeasurements.v2";

type PlatformFilter = "all" | "Instagram" | "YouTube" | "Blog";

/**
 * Content Intelligence — ported from gap_reports_with_content.html view-content.
 */
export function ContentIntelligenceReportPage() {
  const [period, setPeriod] = useState("Jan 2026");
  const [platform, setPlatform] = useState<PlatformFilter>("all");

  const filteredPosts = useMemo(() => {
    if (platform === "all") return contentPosts;
    return contentPosts.filter((p) => p.platform === platform);
  }, [platform]);

  const showIg = platform === "all" || platform === "Instagram";
  const showYt = platform === "all" || platform === "YouTube";
  const showBlog = platform === "all" || platform === "Blog";

  return (
    <MeasurementShell
      title="Content Intelligence"
      subtitle="Content readiness for AI discovery — indexed, transcribed, cited, and featured across platforms."
      period={period}
      onPeriodChange={setPeriod}
    >
      <div className="flex gap-[10px] items-center w-full flex-wrap">
        <ReportSelect
          value={platform}
          onChange={(v) => setPlatform(v as PlatformFilter)}
          options={[
            { value: "all", label: "All Platforms" },
            { value: "Instagram", label: "Instagram" },
            { value: "YouTube", label: "YouTube" },
            { value: "Blog", label: "Blog" },
          ]}
        />
        <span
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: "var(--text-sm)" }}
        >
          Platform × Status combos in source: YT Cited/Indexed/Transcribed (2 each), IG Cited (1) /
          Indexed (2), Blog Cited/Indexed/Featured (1 each)
        </span>
      </div>

      <StatRow stats={contentStats} />

      <ChartBlock
        title="Content Activity Over Time"
        subtitle="Weekly content output by platform — correlates directly with AI citation volume and zero-click assists"
      >
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={contentTimeline} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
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
              tickFormatter={(v: number) => `${v}`}
            />
            <Tooltip
              contentStyle={chartTokens.tooltipStyle}
              formatter={(v: number) => [`${v} posts`, undefined]}
            />
            <Legend wrapperStyle={chartTokens.legendStyle} />
            <Line
              type="monotone"
              dataKey="Instagram"
              stroke="var(--chart-1)"
              strokeWidth={2}
              dot={{ r: 3, fill: "var(--chart-1)", strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="YouTube"
              stroke="var(--chart-2)"
              strokeWidth={2}
              dot={{ r: 3, fill: "var(--chart-2)", strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="Blog"
              stroke="var(--chart-3)"
              strokeWidth={2}
              dot={{ r: 3, fill: "var(--chart-3)", strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartBlock>

      {showIg && (
        <div className="w-full flex flex-col gap-[12px]">
          <p className="text-foreground" style={widgetTitleStyle}>
            Instagram
          </p>
          <div className="grid grid-cols-2 gap-[12px]">
            <ChartBlock
              title="Post Type Breakdown"
              subtitle="Distribution of content formats published this period — 1,072 posts total"
            >
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={igDonut}
                    dataKey="value"
                    nameKey="name"
                    cx="42%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={2}
                  >
                    {igDonut.map((_, i) => (
                      <Cell key={i} fill={chartTokens.series[i % chartTokens.series.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={chartTokens.tooltipStyle}
                    formatter={(v: number) => [`${v}%`, undefined]}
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

            <ChartBlock
              title="AI Citation Rate by Format"
              subtitle="Probability of AI models citing content by format type — based on LLM crawl analysis"
            >
              <ResponsiveContainer width="100%" height={160}>
                <BarChart
                  data={igCiteRate}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray={chartTokens.gridDash}
                    stroke={chartTokens.gridStroke}
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={chartTokens.axisTick}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${v}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="format"
                    width={90}
                    tick={chartTokens.axisTick}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={chartTokens.tooltipStyle}
                    formatter={(v: number) => [`${v}% citation rate`, undefined]}
                  />
                  <Bar dataKey="rate" radius={[0, 6, 6, 0]}>
                    {igCiteRate.map((_, i) => (
                      <Cell key={i} fill={chartTokens.series[i % chartTokens.series.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <InsightBox label="Insight">
                Reels are <strong>2.3× more likely</strong> to be cited by AI than static posts.
                Partners shifting output from static to Reels could unlock an estimated{" "}
                <strong>+$420K</strong> in additional zero-click revenue this quarter.
              </InsightBox>
            </ChartBlock>
          </div>
        </div>
      )}

      {showYt && (
        <div className="w-full flex flex-col gap-[12px]">
          <p className="text-foreground" style={widgetTitleStyle}>
            YouTube
          </p>
          <div className="grid grid-cols-2 gap-[12px]">
            <ChartBlock
              title="Video Type Performance"
              subtitle="Average AI score and zero-click citation rate by video format — longer, structured content dominates"
            >
              <ResponsiveContainer width="100%" height={240}>
                <BarChart
                  data={ytVideoTypes}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray={chartTokens.gridDash}
                    stroke={chartTokens.gridStroke}
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={chartTokens.axisTick}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="type"
                    width={120}
                    tick={chartTokens.axisTick}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={chartTokens.tooltipStyle}
                    formatter={(v: number) => [`${v} / 100 avg AI score`, undefined]}
                  />
                  <Bar dataKey="score" name="Avg AI Score" radius={[0, 6, 6, 0]}>
                    {ytVideoTypes.map((_, i) => (
                      <Cell key={i} fill={chartTokens.series[i % chartTokens.series.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartBlock>

            <div className="p-[20px]" style={surfaceCardStyle}>
              <p className="text-foreground mb-[4px]" style={widgetTitleStyle}>
                Content Quality Signals
              </p>
              <p
                className="font-['Sarabun',sans-serif] text-muted-foreground mb-[12px]"
                style={{ fontSize: "var(--text-sm)" }}
              >
                Structural signals that improve AI indexability — averaged across all YouTube content
                in program
              </p>
              <InsightBox label="Critical Gap" tone="warn">
                Only <strong>31%</strong> of YouTube videos have manual transcripts. Transcripts are
                a primary LLM training data source — uploading them is estimated to{" "}
                <strong>increase citation rate by 2.1×</strong> for affected videos.
              </InsightBox>
            </div>
          </div>
        </div>
      )}

      {showBlog && (
        <div className="w-full flex flex-col gap-[12px]">
          <p className="text-foreground" style={widgetTitleStyle}>
            Blog & Articles
          </p>
          <div className="grid grid-cols-2 gap-[12px]">
            <ChartBlock
              title="AI Indexability by Article Category"
              subtitle="How likely each article category is to be indexed and cited by AI models — structured, comparative content wins"
            >
              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  data={blogIndexability}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray={chartTokens.gridDash}
                    stroke={chartTokens.gridStroke}
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={chartTokens.axisTick}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${v}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    width={140}
                    tick={chartTokens.axisTick}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={chartTokens.tooltipStyle}
                    formatter={(v: number) => [`${v}% indexability`, undefined]}
                  />
                  <Bar dataKey="score" name="AI Indexability" radius={[0, 6, 6, 0]}>
                    {blogIndexability.map((_, i) => (
                      <Cell key={i} fill={chartTokens.series[i % chartTokens.series.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartBlock>

            <ChartBlock
              title="Articles Published by Category"
              subtitle="Volume vs indexability reveals misalignment — lifestyle output is high but AI pick-up rate is low"
            >
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={blogVolume} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid
                    strokeDasharray={chartTokens.gridDash}
                    stroke={chartTokens.gridStroke}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="category"
                    tick={chartTokens.axisTick}
                    axisLine={chartTokens.axisLine}
                    tickLine={false}
                  />
                  <YAxis tick={chartTokens.axisTick} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={chartTokens.tooltipStyle}
                    formatter={(v: number) => [`${v} articles`, undefined]}
                  />
                  <Bar dataKey="count" name="Articles Published" radius={[6, 6, 0, 0]}>
                    {blogVolume.map((_, i) => (
                      <Cell key={i} fill={chartTokens.series[i % chartTokens.series.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartBlock>
          </div>
        </div>
      )}

      <div className="w-full overflow-hidden" style={surfaceCardStyle}>
        <ReportTableCard
          title="Creator Content Performance Log"
          count={filteredPosts.length}
          countLabel="posts"
        >
          <p
            className="font-['Sarabun',sans-serif] text-muted-foreground px-[20px] pb-[10px]"
            style={{ fontSize: "var(--text-sm)" }}
          >
            Analytics log of campaign posts, zero-click citation outcomes, and estimated value
            contribution
          </p>
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <Th>Post Detail</Th>
                <Th>Platform</Th>
                <Th>Creator</Th>
                <Th>Views / Reach</Th>
                <Th>AI Citation Score</Th>
                <Th>Status</Th>
                <Th align="right">Est. Value</Th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((row) => (
                <tr
                  key={row.title}
                  className="hover:bg-muted/30"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <Td>
                    <div className="flex flex-col gap-[2px]">
                      <span style={{ fontWeight: 600 }}>{row.title}</span>
                      <span className="text-muted-foreground" style={{ fontSize: "var(--text-sm)" }}>
                        Published: {row.published}
                      </span>
                    </div>
                  </Td>
                  <Td>{row.platform}</Td>
                  <Td>{row.creator}</Td>
                  <Td>{row.reach}</Td>
                  <Td bold>{row.aiScore}</Td>
                  <Td>
                    <div className="flex flex-wrap gap-[4px]">
                      {row.statuses.map((s) => (
                        <ToneTag
                          key={s}
                          tone={
                            s === "Cited by AI" || s === "Featured"
                              ? "good"
                              : s === "Transcribed"
                                ? "warn"
                                : "neu"
                          }
                        >
                          {s}
                        </ToneTag>
                      ))}
                    </div>
                  </Td>
                  <Td align="right" bold>
                    {row.value}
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
