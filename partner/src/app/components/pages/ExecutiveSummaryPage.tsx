import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Calendar, TrendingUp, TrendingDown, Download } from "lucide-react";
import { useBrandProfile } from "../BrandProfileContext";

/* ───────── Mock data ───────── */

const heroMetrics = [
  { label: "Total Earnings", value: "$14,494", change: "+23.1%", trend: "up" as const, sub: "This period" },
  { label: "Total Clicks", value: "36,500", change: "+12.5%", trend: "up" as const, sub: "Across 8 programs" },
  { label: "Conversions", value: "279", change: "+8.2%", trend: "up" as const, sub: "4.6% conversion rate" },
  { label: "Avg. EPC", value: "$0.40", change: "-2.3%", trend: "down" as const, sub: "Earnings per click" },
];

const earningsByMonth = [
  { month: "Sep", earnings: 2400, prev: 1800 },
  { month: "Oct", earnings: 3200, prev: 2600 },
  { month: "Nov", earnings: 2800, prev: 3100 },
  { month: "Dec", earnings: 4100, prev: 3400 },
  { month: "Jan", earnings: 3600, prev: 2900 },
  { month: "Feb", earnings: 4435, prev: 3200 },
];

const channelMix = [
  { name: "Direct Links", value: 42, color: "var(--chart-1)" },
  { name: "Social Media", value: 28, color: "var(--chart-2)" },
  { name: "Content/Blog", value: 18, color: "var(--chart-3)" },
  { name: "Email", value: 12, color: "var(--chart-4)" },
];

const topPrograms = [
  { name: "TechCrunch", earnings: "$4,680", clicks: "2,341", conv: 156, rate: "6.7%", trend: "up" as const },
  { name: "Nike", earnings: "$2,113", clicks: "982", conv: 64, rate: "6.5%", trend: "up" as const },
  { name: "Boldbody", earnings: "$3,000", clicks: "324", conv: 12, rate: "3.7%", trend: "up" as const },
  { name: "Shopify", earnings: "$1,682", clicks: "876", conv: 29, rate: "3.3%", trend: "down" as const },
  { name: "Adidas", earnings: "$1,435", clicks: "1,243", conv: 87, rate: "7.0%", trend: "up" as const },
];

const recentActions = [
  { date: "Feb 15", brand: "TechCrunch", type: "Sale", amount: "$125.00", status: "Approved" },
  { date: "Feb 14", brand: "Nike", type: "Lead", amount: "$45.00", status: "Pending" },
  { date: "Feb 14", brand: "Adidas", type: "Sale", amount: "$67.50", status: "Approved" },
  { date: "Feb 13", brand: "Boldbody", type: "Sale", amount: "$250.00", status: "Approved" },
  { date: "Feb 12", brand: "Shopify", type: "Lead", amount: "$18.00", status: "Pending" },
];

/* ───────── Tooltip ───────── */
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

export function ExecutiveSummaryPage() {
  const [dateRange, setDateRange] = useState("Last 6 Months");
  const { openBrandProfile } = useBrandProfile();

  return (
    <div className="flex flex-col gap-[24px] p-[32px] max-w-[1200px] mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-['Sarabun',sans-serif] text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">
            Executive Summary
          </h2>
          <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground mt-[4px]">
            A high-level snapshot of your affiliate performance
          </p>
        </div>
        <div className="flex gap-[8px]">
          <button
            onClick={() => setDateRange((p) => (p === "Last 6 Months" ? "Last 30 Days" : "Last 6 Months"))}
            className="h-[40px] px-[16px] rounded-[var(--radius)] border border-sidebar-border bg-card text-card-foreground flex items-center gap-[8px] cursor-pointer hover:bg-muted transition-colors font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]"
          >
            <Calendar className="size-[14px]" />
            {dateRange}
          </button>
          <button className="h-[40px] px-[16px] rounded-[var(--radius)] border border-sidebar-border bg-card text-card-foreground flex items-center gap-[8px] cursor-pointer hover:bg-muted transition-colors font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">
            <Download className="size-[14px]" />
            Export
          </button>
        </div>
      </div>

      {/* Hero KPIs */}
      <div className="grid grid-cols-4 gap-[16px]">
        {heroMetrics.map((m) => (
          <div key={m.label} className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px] flex flex-col gap-[8px]">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{m.label}</span>
            <span className="font-['Sarabun',sans-serif] text-[32px] font-[number:var(--font-weight-medium)] text-card-foreground leading-[1.1]">{m.value}</span>
            <div className="flex items-center gap-[6px]">
              {m.trend === "up" ? (
                <div className="flex items-center gap-[4px] bg-[rgba(39,81,67,0.1)] px-[8px] py-[2px] rounded-[var(--radius-button)]">
                  <TrendingUp className="size-[12px] text-[#275143]" />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-[#275143]">{m.change}</span>
                </div>
              ) : (
                <div className="flex items-center gap-[4px] bg-destructive/30 px-[8px] py-[2px] rounded-[var(--radius-button)]">
                  <TrendingDown className="size-[12px] text-destructive-foreground" />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-destructive-foreground">{m.change}</span>
                </div>
              )}
            </div>
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{m.sub}</span>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-[16px]">
        {/* Earnings trend */}
        <div className="col-span-2 bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px] min-w-0">
          <div className="flex items-center justify-between mb-[20px]">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground">Earnings Trend</span>
            <div className="flex gap-[16px]">
              <div className="flex items-center gap-[6px]">
                <div className="size-[8px] rounded-full bg-accent" />
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">This period</span>
              </div>
              <div className="flex items-center gap-[6px]">
                <div className="size-[8px] rounded-full bg-chart-4" />
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">Previous period</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={earningsByMonth}>
              <defs>
                <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--sidebar-border)" vertical={false} />
              <XAxis dataKey="month" tick={axisTick} axisLine={{ stroke: "var(--sidebar-border)" }} tickLine={false} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} />
              <Area type="monotone" dataKey="prev" stroke="var(--chart-4)" strokeWidth={1.5} strokeDasharray="4 4" fill="none" />
              <Area type="monotone" dataKey="earnings" stroke="var(--accent)" strokeWidth={2} fill="url(#earningsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Channel mix donut */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px] min-w-0">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground block mb-[12px]">Earnings by Channel</span>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={channelMix} dataKey="value" cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3}>
                {channelMix.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [`${v}%`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-[8px] mt-[8px]">
            {channelMix.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-[8px]">
                  <div className="size-[10px] rounded-[2px]" style={{ backgroundColor: c.color }} />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">{c.name}</span>
                </div>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top programs */}
      <div className="bg-card rounded-[var(--radius)] border border-sidebar-border overflow-hidden">
        <div className="px-[24px] py-[16px] border-b border-sidebar-border flex items-center justify-between">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground">Top Performing Programs</span>
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-accent cursor-pointer hover:underline">View all programs</span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-sidebar-border">
              {["Program", "Clicks", "Conversions", "Conv. Rate", "Earnings"].map((h) => (
                <th key={h} className="text-left px-[16px] py-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topPrograms.map((p) => (
              <tr
                key={p.name}
                className={`border-b border-sidebar-border last:border-b-0 hover:bg-muted/40 transition-colors cursor-pointer`}
                onClick={() => openBrandProfile({ name: p.name })}
              >
                <td className="px-[16px] py-[14px]">
                  <div className="flex items-center gap-[10px]">
                    <div className="bg-muted rounded-[var(--radius)] size-[32px] flex items-center justify-center shrink-0">
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">{p.name.substring(0, 2).toUpperCase()}</span>
                    </div>
                    <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{p.name}</span>
                  </div>
                </td>
                <td className="px-[16px] py-[14px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground">{p.clicks}</td>
                <td className="px-[16px] py-[14px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground">{p.conv}</td>
                <td className="px-[16px] py-[14px]">
                  <span className={`font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] ${p.trend === "up" ? "text-[#275143]" : "text-destructive-foreground"}`}>{p.rate}</span>
                </td>
                <td className="px-[16px] py-[14px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{p.earnings}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent actions */}
      <div className="bg-card rounded-[var(--radius)] border border-sidebar-border overflow-hidden">
        <div className="px-[24px] py-[16px] border-b border-sidebar-border">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground">Recent Actions</span>
        </div>
        <div className="divide-y divide-sidebar-border">
          {recentActions.map((a, i) => (
            <div
              key={i}
              className={`flex items-center justify-between px-[24px] py-[14px] hover:bg-muted/40 transition-colors cursor-pointer`}
              onClick={() => openBrandProfile({ name: a.brand })}
            >
              <div className="flex items-center gap-[16px]">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground w-[60px]">{a.date}</span>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{a.brand}</span>
                <span className="bg-muted px-[8px] py-[2px] rounded-[var(--radius-button)] font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">{a.type}</span>
              </div>
              <div className="flex items-center gap-[16px]">
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{a.amount}</span>
                <span
                  className={`px-[10px] py-[2px] rounded-[var(--radius-button)] font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] ${
                    a.status === "Approved"
                      ? "bg-[rgba(39,81,67,0.1)] text-[#275143]"
                      : "bg-[rgba(247,115,0,0.1)] text-[#f77300]"
                  }`}
                >
                  {a.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}