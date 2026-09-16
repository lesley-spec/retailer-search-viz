import { useState } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Calendar } from "lucide-react";

/* ───────── Mock data ───────── */

const dailyData = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const base = 800 + Math.sin(i * 0.3) * 400 + Math.random() * 200;
  const prevBase = 650 + Math.sin(i * 0.3) * 350 + Math.random() * 180;
  return {
    day: `Feb ${day}`,
    clicks: Math.round(base),
    prevClicks: Math.round(prevBase),
    conversions: Math.round(base * (0.04 + Math.random() * 0.03)),
    prevConversions: Math.round(prevBase * (0.035 + Math.random() * 0.025)),
    earnings: Math.round(base * (0.3 + Math.random() * 0.2)),
    prevEarnings: Math.round(prevBase * (0.25 + Math.random() * 0.15)),
  };
});

const weeklyData = [
  { week: "W1", clicks: 6800, conversions: 52, earnings: 3200, epc: 0.47 },
  { week: "W2", clicks: 7400, conversions: 58, earnings: 3600, epc: 0.49 },
  { week: "W3", clicks: 8100, conversions: 61, earnings: 4100, epc: 0.51 },
  { week: "W4", clicks: 7200, conversions: 55, earnings: 3800, epc: 0.53 },
  { week: "W5", clicks: 8800, conversions: 72, earnings: 4500, epc: 0.51 },
  { week: "W6", clicks: 9100, conversions: 78, earnings: 4800, epc: 0.53 },
];

const hourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  clicks: Math.round(200 + Math.sin((i - 6) * 0.3) * 400 + Math.random() * 100 + (i >= 9 && i <= 21 ? 300 : 0)),
}));

type MetricKey = "clicks" | "conversions" | "earnings";

const metricConfig: Record<MetricKey, { label: string; color: string; formatter: (v: number) => string; currentTotal: string; prevTotal: string; change: string; trend: "up" | "down" }> = {
  clicks: { label: "Clicks", color: "var(--chart-1)", formatter: (v) => v.toLocaleString(), currentTotal: "36,500", prevTotal: "32,400", change: "+12.5%", trend: "up" },
  conversions: { label: "Conversions", color: "var(--chart-2)", formatter: (v) => v.toLocaleString(), currentTotal: "279", prevTotal: "258", change: "+8.2%", trend: "up" },
  earnings: { label: "Earnings", color: "var(--chart-1)", formatter: (v) => `$${v.toLocaleString()}`, currentTotal: "$14,495", prevTotal: "$11,780", change: "+23.1%", trend: "up" },
};

/* ───────── Helpers ───────── */

const chartTooltipStyle = {
  backgroundColor: "var(--card)",
  borderColor: "var(--sidebar-border)",
  borderRadius: "var(--radius)",
  fontFamily: "Sarabun, sans-serif",
  fontSize: "12px",
  color: "var(--card-foreground)",
};
const axisTick = { fill: "var(--muted-foreground)", fontFamily: "Sarabun, sans-serif", fontSize: 12 };

/* ───────── Component ───────── */

export function TrendAnalysisPage() {
  const [metric, setMetric] = useState<MetricKey>("clicks");
  const [showComparison, setShowComparison] = useState(true);
  const [granularity, setGranularity] = useState<"daily" | "weekly">("daily");

  const cfg = metricConfig[metric];
  const prevKey = `prev${metric.charAt(0).toUpperCase() + metric.slice(1)}` as string;

  return (
    <div className="flex flex-col gap-[24px] p-[32px] max-w-[1200px] mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-['Sarabun',sans-serif] text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">
            Trend Analysis
          </h2>
          <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground mt-[4px]">
            Understand how your metrics are changing over time
          </p>
        </div>
        <button className="h-[40px] px-[16px] rounded-[var(--radius)] border border-sidebar-border bg-card text-card-foreground flex items-center gap-[8px] cursor-pointer hover:bg-muted transition-colors font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">
          <Calendar className="size-[14px]" />
          Last 30 Days
        </button>
      </div>

      {/* Insights callouts */}
      <div className="grid grid-cols-3 gap-[16px]">
        {[
          { emoji: "📈", title: "Clicks Up 12.5%", desc: "Your clicks grew consistently over the last 30 days compared to the prior period, indicating stronger audience engagement." },
          { emoji: "💰", title: "Earnings Outpacing Clicks", desc: "Earnings grew 23.1% vs 12.5% for clicks — your audience is converting at higher-value actions." },
          { emoji: "⏰", title: "Peak Hours: 1–4 PM", desc: "Schedule content publishing and social promotion during these hours to maximize click-through rates." },
        ].map((insight) => (
          <div key={insight.title} className="ai-border bg-card rounded-[var(--radius)] p-[20px]">
            <div className="flex items-center gap-[8px] mb-[8px]">
              <span className="text-[20px]">{insight.emoji}</span>
              <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{insight.title}</span>
            </div>
            <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground leading-[18px]">{insight.desc}</p>
          </div>
        ))}
      </div>

      {/* Metric selector cards */}
      <div className="grid grid-cols-3 gap-[16px]">
        {(Object.keys(metricConfig) as MetricKey[]).map((key) => {
          const c = metricConfig[key];
          const isActive = metric === key;
          return (
            <button
              key={key}
              onClick={() => setMetric(key)}
              className={`text-left bg-card rounded-[var(--radius)] border p-[20px] cursor-pointer transition-all ${
                isActive ? "border-accent shadow-[0_0_0_1px_var(--accent)]" : "border-sidebar-border hover:border-muted-foreground"
              }`}
            >
              <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{c.label}</span>
              <div className="flex items-end gap-[12px] mt-[6px]">
                <span className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground leading-[1.1]">{c.currentTotal}</span>
                <div className="flex items-center gap-[4px] mb-[2px]">
                  {c.trend === "up" ? <TrendingUp className="size-[12px] text-[#275143]" /> : <TrendingDown className="size-[12px] text-destructive-foreground" />}
                  <span className={`font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] ${c.trend === "up" ? "text-[#275143]" : "text-destructive-foreground"}`}>{c.change}</span>
                </div>
              </div>
              {showComparison && (
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground mt-[4px] block">
                  Previous: {c.prevTotal}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main trend chart */}
      <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px]">
        <div className="flex items-center justify-between mb-[20px]">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground">
            {cfg.label} Over Time
          </span>
          <div className="flex items-center gap-[16px]">
            {/* Comparison toggle */}
            <label className="flex items-center gap-[8px] cursor-pointer">
              <div
                className={`w-[36px] h-[20px] rounded-full p-[2px] transition-colors ${showComparison ? "bg-accent" : "bg-muted"}`}
                onClick={() => setShowComparison(!showComparison)}
              >
                <div className={`size-[16px] rounded-full bg-card transition-transform ${showComparison ? "translate-x-[16px]" : ""}`} />
              </div>
              <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">Compare</span>
            </label>

            {/* Granularity */}
            <div className="flex bg-muted rounded-[var(--radius)] p-[2px]">
              {(["daily", "weekly"] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => setGranularity(g)}
                  className={`px-[12px] py-[4px] rounded-[6px] font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] capitalize cursor-pointer transition-colors ${
                    granularity === g ? "bg-card text-card-foreground shadow-[var(--elevation-sm)]" : "text-muted-foreground hover:text-card-foreground"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={320}>
          {granularity === "daily" ? (
            <AreaChart data={dailyData}>
              <defs>
                <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={cfg.color} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={cfg.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--sidebar-border)" vertical={false} />
              <XAxis dataKey="day" tick={axisTick} axisLine={{ stroke: "var(--sidebar-border)" }} tickLine={false} interval={4} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => cfg.formatter(v)} />
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [cfg.formatter(v), ""]} />
              {showComparison && <Area type="monotone" dataKey={prevKey} stroke="var(--chart-4)" strokeWidth={1.5} strokeDasharray="4 4" fill="none" name="Previous" />}
              <Area type="monotone" dataKey={metric} stroke={cfg.color} strokeWidth={2} fill="url(#trendGrad)" name="Current" />
              <Legend wrapperStyle={{ fontFamily: "Sarabun, sans-serif", fontSize: "12px" }} />
            </AreaChart>
          ) : (
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--sidebar-border)" vertical={false} />
              <XAxis dataKey="week" tick={axisTick} axisLine={{ stroke: "var(--sidebar-border)" }} tickLine={false} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => cfg.formatter(v)} />
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [cfg.formatter(v), ""]} />
              <Line type="monotone" dataKey={metric} stroke={cfg.color} strokeWidth={2.5} dot={{ fill: cfg.color, r: 4, strokeWidth: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Secondary charts row */}
      <div className="grid grid-cols-2 gap-[16px]">
        {/* Peak hours */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px] min-w-0">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground block mb-[16px]">Peak Activity Hours</span>
          <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground mb-[16px]">
            Clicks by hour of day — your peak is <span className="font-[number:var(--font-weight-medium)] text-accent">2:00 PM</span>
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient id="hourGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--sidebar-border)" vertical={false} />
              <XAxis dataKey="hour" tick={axisTick} axisLine={{ stroke: "var(--sidebar-border)" }} tickLine={false} interval={3} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Area type="monotone" dataKey="clicks" stroke="var(--chart-1)" strokeWidth={2} fill="url(#hourGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly summary */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px] min-w-0">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground block mb-[16px]">Weekly Performance</span>
          <p className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground mb-[16px]">
            EPC trending <span className="font-[number:var(--font-weight-medium)] text-[#275143]">upward</span> — strong monetization improvement
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--sidebar-border)" vertical={false} />
              <XAxis dataKey="week" tick={axisTick} axisLine={{ stroke: "var(--sidebar-border)" }} tickLine={false} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v.toFixed(2)}`} domain={[0.4, 0.6]} />
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [`$${v.toFixed(2)}`, "EPC"]} />
              <Line type="monotone" dataKey="epc" stroke="var(--chart-2)" strokeWidth={2.5} dot={{ fill: "var(--chart-2)", r: 5, strokeWidth: 0 }} activeDot={{ r: 7, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}