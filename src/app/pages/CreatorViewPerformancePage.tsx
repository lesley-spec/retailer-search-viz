import { useNavigate, useParams } from "react-router";
import { ChevronLeft } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ReportPageShell,
  chartTokens,
  surfaceCardStyle,
  widgetTitleStyle,
} from "../components/ReportPageShell";
import { TvrInsightInjection, viewPerformanceInsights } from "../components/TvrInsightInjection";
import { Button } from "../components/ui/button";
import { getMyCreator } from "./MyCreatorsPage";

const WEEKLY = [
  { week: "W1", views: 120, clicks: 18 },
  { week: "W2", views: 180, clicks: 24 },
  { week: "W3", views: 260, clicks: 31 },
  { week: "W4", views: 310, clicks: 28 },
];

/**
 * My Creators → View Performance destination.
 * Primary TVR mock: conditional insight injection + activation CTAs (Discover / improve / Contracting).
 */
export function CreatorViewPerformancePage() {
  const { creatorId } = useParams();
  const navigate = useNavigate();
  const creator = getMyCreator(creatorId);
  const insights = viewPerformanceInsights(creator.name);

  return (
    <ReportPageShell
      title={`${creator.name} · Performance`}
      breadcrumbs={[
        { label: "Partners", to: "/partners" },
        { label: "My Creators", to: "/partners/my-creators" },
        { label: "View Performance" },
      ]}
      subtitle={`${creator.handle} · ${creator.joinedLabel} · upper-funnel ${creator.upperFunnel}`}
      actions={
        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={() => navigate("/partners/my-creators")}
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
            My Creators
          </button>
          <Button
            variant="secondary"
            className="h-[40px] rounded-button px-[16px]"
            onClick={() => navigate("/reports/partner-intelligence")}
          >
            Open Discover
          </Button>
        </div>
      }
    >
      <div className="flex w-full flex-col gap-[16px]">
        <TvrInsightInjection
          insights={insights}
          creatorId={creator.id}
          surfaceLabel="TVR insight injection · View Performance"
        />

        <div className="grid w-full grid-cols-2 gap-[12px] lg:grid-cols-4">
          {[
            { label: "Upper-funnel reach", value: "1.8M", delta: "Top quartile" },
            { label: "Engagement rate", value: "4.6%", delta: "+0.8 pts vs peer" },
            { label: "Time to activation", value: `${creator.daysToActivation ?? "—"} days`, delta: "Baseline 14 days" },
            { label: "Last-click ROAS", value: creator.lastClickRoas, delta: "May understate TVR" },
          ].map((k) => (
            <div key={k.label} className="p-[14px]" style={surfaceCardStyle}>
              <div className="text-foreground" style={widgetTitleStyle}>
                {k.label}
              </div>
              <div
                className="mt-[6px] font-['Sarabun',sans-serif] text-foreground"
                style={{ fontSize: 20, fontWeight: 700 }}
              >
                {k.value}
              </div>
              <div className="mt-[4px] font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
                {k.delta}
              </div>
            </div>
          ))}
        </div>

        <div className="p-[14px]" style={surfaceCardStyle}>
          <div className="mb-[10px] text-foreground" style={widgetTitleStyle}>
            Views & clicks (weekly)
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={WEEKLY} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray={chartTokens.gridDash} stroke={chartTokens.gridStroke} />
              <XAxis dataKey="week" tick={chartTokens.axisTick} axisLine={chartTokens.axisLine} tickLine={false} />
              <YAxis tick={chartTokens.axisTick} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={chartTokens.tooltipStyle}
                labelStyle={chartTokens.tooltipLabelStyle}
                itemStyle={chartTokens.tooltipItemStyle}
              />
              <Bar dataKey="views" name="Views (K)" fill={chartTokens.primary} radius={[3, 3, 0, 0]} maxBarSize={28} />
              <Bar dataKey="clicks" name="Clicks (K)" fill={chartTokens.secondary} radius={[3, 3, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="p-[14px]" style={surfaceCardStyle}>
          <div className="mb-[8px] text-foreground" style={widgetTitleStyle}>
            Relationship playbook (current partner)
          </div>
          <ul
            className="m-0 pl-[18px] font-['Sarabun',sans-serif] text-foreground"
            style={{ fontSize: 14, lineHeight: 1.7 }}
          >
            <li>Send a mid-flight brief refresh tied to top-performing content themes.</li>
            <li>Invite to next campaign flight while upper-funnel momentum is high.</li>
            <li>If last-click continues to understate value, open Contracting with upper-funnel payload.</li>
          </ul>
        </div>
      </div>
    </ReportPageShell>
  );
}
