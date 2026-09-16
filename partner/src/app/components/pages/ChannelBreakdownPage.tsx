import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
} from "recharts";
import { Calendar, TrendingUp, TrendingDown, Download, ArrowUpDown } from "lucide-react";
import { useBrandProfile } from "../BrandProfileContext";

/* ───────── Mock data ───────── */

const programs = [
  { name: "TechCrunch", earnings: 4680, clicks: 2341, conv: 156, rate: 6.7, trend: "up" as const, share: 32.3, color: "var(--chart-1)" },
  { name: "Boldbody", earnings: 3000, clicks: 324, conv: 12, rate: 3.7, trend: "up" as const, share: 20.7, color: "var(--chart-2)" },
  { name: "Nike", earnings: 2113, clicks: 982, conv: 64, rate: 6.5, trend: "up" as const, share: 14.6, color: "var(--chart-3)" },
  { name: "Shopify", earnings: 1682, clicks: 876, conv: 29, rate: 3.3, trend: "down" as const, share: 11.6, color: "var(--chart-4)" },
  { name: "Adidas", earnings: 1435, clicks: 1243, conv: 87, rate: 7.0, trend: "up" as const, share: 9.9, color: "var(--chart-5)" },
  { name: "Others", earnings: 1585, clicks: 1734, conv: 31, rate: 1.8, trend: "down" as const, share: 10.9, color: "var(--sidebar-border)" },
];

const monthlyByBrand = [
  { month: "Sep", TechCrunch: 680, Boldbody: 420, Nike: 310, Shopify: 340, Adidas: 250, Others: 400 },
  { month: "Oct", TechCrunch: 820, Boldbody: 500, Nike: 350, Shopify: 320, Adidas: 280, Others: 330 },
  { month: "Nov", TechCrunch: 750, Boldbody: 480, Nike: 280, Shopify: 310, Adidas: 220, Others: 260 },
  { month: "Dec", TechCrunch: 940, Boldbody: 560, Nike: 420, Shopify: 280, Adidas: 310, Others: 290 },
  { month: "Jan", TechCrunch: 710, Boldbody: 520, Nike: 380, Shopify: 260, Adidas: 195, Others: 235 },
  { month: "Feb", TechCrunch: 780, Boldbody: 520, Nike: 373, Shopify: 172, Adidas: 180, Others: 70 },
];

const convRateData = programs.slice(0, 5).map((p) => ({
  name: p.name,
  value: p.rate,
  fill: p.color,
}));

const actionTypes = [
  { name: "Sales", value: 62, color: "var(--chart-1)" },
  { name: "Leads", value: 24, color: "var(--chart-2)" },
  { name: "Installs", value: 9, color: "var(--chart-3)" },
  { name: "Sign-ups", value: 5, color: "var(--chart-4)" },
];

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

const brandColors: Record<string, string> = {
  TechCrunch: "var(--chart-1)",
  Boldbody: "var(--chart-2)",
  Nike: "var(--chart-3)",
  Shopify: "var(--chart-4)",
  Adidas: "var(--chart-5)",
  Others: "var(--sidebar-border)",
};

/* ───────── Component ───────── */

export function ChannelBreakdownPage() {
  const [sortBy, setSortBy] = useState<"earnings" | "clicks" | "rate">("earnings");
  const { openBrandProfile } = useBrandProfile();

  const sorted = [...programs].sort((a, b) => {
    if (sortBy === "earnings") return b.earnings - a.earnings;
    if (sortBy === "clicks") return b.clicks - a.clicks;
    return b.rate - a.rate;
  });
  const maxVal = Math.max(...sorted.map((p) => (sortBy === "earnings" ? p.earnings : sortBy === "clicks" ? p.clicks : p.rate)));

  return (
    <div className="flex flex-col gap-[24px] p-[32px] max-w-[1200px] mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-['Sarabun',sans-serif] text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">
            Channel Breakdown
          </h2>
          <p className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-muted-foreground mt-[4px]">
            See which programs and brands drive the most value
          </p>
        </div>
        <button className="h-[40px] px-[16px] rounded-[var(--radius)] border border-sidebar-border bg-card text-card-foreground flex items-center gap-[8px] cursor-pointer hover:bg-muted transition-colors font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">
          <Calendar className="size-[14px]" />
          Last 6 Months
        </button>
      </div>

      {/* Top-level summary cards */}
      <div className="grid grid-cols-4 gap-[16px]">
        {[
          { label: "Active Programs", value: "8", sub: "2 new this month", isBrand: false },
          { label: "Top Earner", value: "TechCrunch", sub: "$4,680 earned", isBrand: true },
          { label: "Highest Conv. Rate", value: "Adidas", sub: "7.0% conversion", isBrand: true },
          { label: "Total Earnings", value: "$14,495", sub: "Across all programs", isBrand: false },
        ].map((c) => (
          <div
            key={c.label}
            className={`bg-card rounded-[var(--radius)] border border-sidebar-border p-[20px]${c.isBrand ? " cursor-pointer hover:border-muted-foreground transition-colors" : ""}`}
            onClick={() => { if (c.isBrand) openBrandProfile({ name: c.value }); }}
          >
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{c.label}</span>
            <p className="font-['Sarabun',sans-serif] text-[24px] font-[number:var(--font-weight-medium)] text-card-foreground leading-[1.2] mt-[4px]">{c.value}</p>
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground mt-[2px] block">{c.sub}</span>
          </div>
        ))}
      </div>

      {/* Horizontal bar ranking + Pie */}
      <div className="grid grid-cols-3 gap-[16px]">
        {/* Ranking bars */}
        <div className="col-span-2 bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px]">
          <div className="flex items-center justify-between mb-[20px]">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground">Program Rankings</span>
            <div className="flex bg-muted rounded-[var(--radius)] p-[2px]">
              {(["earnings", "clicks", "rate"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSortBy(s)}
                  className={`px-[12px] py-[4px] rounded-[6px] font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] capitalize cursor-pointer transition-colors ${
                    sortBy === s ? "bg-card text-card-foreground shadow-[var(--elevation-sm)]" : "text-muted-foreground"
                  }`}
                >
                  {s === "rate" ? "Conv. Rate" : s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[12px]">
            {sorted.map((p, i) => {
              const val = sortBy === "earnings" ? p.earnings : sortBy === "clicks" ? p.clicks : p.rate;
              const pct = (val / maxVal) * 100;
              const displayVal = sortBy === "earnings" ? `$${p.earnings.toLocaleString()}` : sortBy === "clicks" ? p.clicks.toLocaleString() : `${p.rate}%`;

              return (
                <div key={p.name} className="flex items-center gap-[12px]">
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground w-[16px]">{i + 1}</span>
                  <div className="bg-muted rounded-[var(--radius)] size-[28px] flex items-center justify-center shrink-0">
                    <span className="font-['Sarabun',sans-serif] text-[10px] font-[number:var(--font-weight-medium)] text-card-foreground">
                      {p.name.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <span
                    className={`font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground w-[100px] shrink-0 cursor-pointer hover:text-accent transition-colors`}
                    onClick={() => openBrandProfile({ name: p.name })}
                  >{p.name}</span>
                  <div className="flex-1 h-[24px] bg-muted rounded-[4px] overflow-hidden relative">
                    <div
                      className="h-full rounded-[4px] transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: p.color }}
                    />
                  </div>
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground w-[80px] text-right">{displayVal}</span>
                  {p.trend === "up" ? (
                    <TrendingUp className="size-[14px] text-[#275143] shrink-0" />
                  ) : (
                    <TrendingDown className="size-[14px] text-destructive-foreground shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Action types pie */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px] min-w-0">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground block mb-[12px]">Action Types</span>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={actionTypes} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3}>
                {actionTypes.map((e) => (
                  <Cell key={e.name} fill={e.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [`${v}%`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-[8px] mt-[8px]">
            {actionTypes.map((a) => (
              <div key={a.name} className="flex items-center justify-between">
                <div className="flex items-center gap-[8px]">
                  <div className="size-[10px] rounded-[2px]" style={{ backgroundColor: a.color }} />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">{a.name}</span>
                </div>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">{a.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stacked bar chart: Monthly earnings by brand */}
      <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px]">
        <div className="flex items-center justify-between mb-[20px]">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground">Monthly Earnings by Program</span>
          <div className="flex gap-[16px]">
            {Object.entries(brandColors).slice(0, 5).map(([name, color]) => (
              <div key={name} className="flex items-center gap-[6px]">
                <div className="size-[8px] rounded-full" style={{ backgroundColor: color }} />
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{name}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyByBrand} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--sidebar-border)" vertical={false} />
            <XAxis dataKey="month" tick={axisTick} axisLine={{ stroke: "var(--sidebar-border)" }} tickLine={false} />
            <YAxis tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
            <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} />
            <Bar dataKey="TechCrunch" stackId="a" fill={brandColors.TechCrunch} radius={[0, 0, 0, 0]} />
            <Bar dataKey="Boldbody" stackId="a" fill={brandColors.Boldbody} />
            <Bar dataKey="Nike" stackId="a" fill={brandColors.Nike} />
            <Bar dataKey="Shopify" stackId="a" fill={brandColors.Shopify} />
            <Bar dataKey="Adidas" stackId="a" fill={brandColors.Adidas} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Conversion rate radial + Detailed table */}
      <div className="grid grid-cols-3 gap-[16px]">
        {/* Radial chart */}
        <div className="bg-card rounded-[var(--radius)] border border-sidebar-border p-[24px] min-w-0">
          <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground block mb-[16px]">Conversion Rate</span>
          <ResponsiveContainer width="100%" height={200}>
            <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={convRateData} startAngle={180} endAngle={0}>
              <RadialBar dataKey="value" background={{ fill: "var(--muted)" }} cornerRadius={4} />
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: number) => [`${v}%`, ""]} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-[6px] mt-[4px]">
            {convRateData.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-[8px]">
                  <div className="size-[10px] rounded-full" style={{ backgroundColor: c.fill }} />
                  <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-card-foreground">{c.name}</span>
                </div>
                <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-card-foreground">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed program table */}
        <div className="col-span-2 bg-card rounded-[var(--radius)] border border-sidebar-border overflow-hidden">
          <div className="px-[24px] py-[16px] border-b border-sidebar-border flex items-center justify-between">
            <span className="font-['Sarabun',sans-serif] text-[length:var(--text-lg)] font-[number:var(--font-weight-medium)] text-card-foreground">All Programs Detail</span>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-sidebar-border">
                {["Program", "Clicks", "Conv.", "Rate", "Earnings", "Share"].map((h) => (
                  <th key={h} className="text-left px-[16px] py-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-sm)] font-[number:var(--font-weight-medium)] text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {programs.map((p) => (
                <tr
                  key={p.name}
                  className={`border-b border-sidebar-border last:border-b-0 hover:bg-muted/40 transition-colors cursor-pointer`}
                  onClick={() => openBrandProfile({ name: p.name })}
                >
                  <td className="px-[16px] py-[12px]">
                    <div className="flex items-center gap-[10px]">
                      <div className="rounded-[var(--radius)] size-[28px] flex items-center justify-center shrink-0" style={{ backgroundColor: p.color, opacity: 0.15 }}>
                        <span className="font-['Sarabun',sans-serif] text-[10px] font-[number:var(--font-weight-medium)] text-card-foreground">{p.name.substring(0, 2).toUpperCase()}</span>
                      </div>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-[16px] py-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground">{p.clicks.toLocaleString()}</td>
                  <td className="px-[16px] py-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] text-card-foreground">{p.conv}</td>
                  <td className="px-[16px] py-[12px]">
                    <span className={`font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] ${p.trend === "up" ? "text-[#275143]" : "text-destructive-foreground"}`}>
                      {p.rate}%
                    </span>
                  </td>
                  <td className="px-[16px] py-[12px] font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">${p.earnings.toLocaleString()}</td>
                  <td className="px-[16px] py-[12px]">
                    <div className="flex items-center gap-[8px]">
                      <div className="w-[60px] h-[6px] bg-muted rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${p.share}%`, backgroundColor: p.color }} />
                      </div>
                      <span className="font-['Sarabun',sans-serif] text-[length:var(--text-sm)] text-muted-foreground">{p.share}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}