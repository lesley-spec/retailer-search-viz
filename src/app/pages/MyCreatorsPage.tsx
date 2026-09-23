import { useNavigate } from "react-router";
import { ReportPageShell, surfaceCardStyle, widgetTitleStyle } from "../components/ReportPageShell";
import { Button } from "../components/ui/button";

export type MyCreatorRow = {
  id: string;
  name: string;
  handle: string;
  status: "Active" | "Joined" | "Inactive";
  joinedLabel: string;
  daysToActivation: number | null;
  upperFunnel: string;
  lastClickRoas: string;
  activationShare: string;
};

export const MY_CREATORS: MyCreatorRow[] = [
  {
    id: "chenny",
    name: "Chenny",
    handle: "@chenny.creates",
    status: "Active",
    joinedLabel: "New · 42 days",
    daysToActivation: 9,
    upperFunnel: "Top quartile",
    lastClickRoas: "1.9×",
    activationShare: "38% of activity",
  },
  {
    id: "mira-lane",
    name: "Mira Lane",
    handle: "@mira.lane",
    status: "Active",
    joinedLabel: "Joined 7 mo",
    daysToActivation: 18,
    upperFunnel: "High",
    lastClickRoas: "3.4×",
    activationShare: "41% of activity",
  },
  {
    id: "jules-ok",
    name: "Jules Okonkwo",
    handle: "@jules.ok",
    status: "Joined",
    joinedLabel: "New · 21 days",
    daysToActivation: null,
    upperFunnel: "—",
    lastClickRoas: "—",
    activationShare: "0% · not activated",
  },
  {
    id: "rio-park",
    name: "Rio Park",
    handle: "@rio.park",
    status: "Inactive",
    joinedLabel: "Joined 4 mo",
    daysToActivation: null,
    upperFunnel: "Was mid",
    lastClickRoas: "0.6×",
    activationShare: "0% · churned",
  },
];

export function getMyCreator(id: string | undefined): MyCreatorRow {
  return MY_CREATORS.find((c) => c.id === id) ?? MY_CREATORS[0];
}

function StatusChip({ status }: { status: MyCreatorRow["status"] }) {
  const map = {
    Active: { bg: "var(--positive-bg)", fg: "var(--positive)" },
    Joined: { bg: "var(--caution-bg)", fg: "var(--caution)" },
    Inactive: { bg: "var(--muted)", fg: "var(--muted-foreground)" },
  }[status];
  return (
    <span
      className="inline-flex h-[22px] items-center rounded-button px-[10px] font-['Sarabun',sans-serif]"
      style={{ background: map.bg, color: map.fg, fontSize: 12, fontWeight: 600 }}
    >
      {status}
    </span>
  );
}

/**
 * My Creators — entry surface for TVR insight injection via View Performance.
 * Granola action: View Performance must not be a dead end.
 */
export function MyCreatorsPage() {
  const navigate = useNavigate();

  return (
    <ReportPageShell
      title="My Creators"
      breadcrumbs={[
        { label: "Partners", to: "/partners" },
        { label: "My Creators" },
      ]}
      subtitle="Creator roster · View Performance opens TVR insight injection (not a dead end)"
    >
      <div className="flex w-full flex-col gap-[16px]">
        <div className="overflow-hidden" style={surfaceCardStyle}>
          <div
            className="flex items-center justify-between px-[16px] py-[12px]"
            style={{ borderBottom: "1px solid var(--border-default)" }}
          >
            <span className="text-foreground" style={widgetTitleStyle}>
              Creators ({MY_CREATORS.length})
            </span>
            <span className="font-['Sarabun',sans-serif] text-muted-foreground" style={{ fontSize: 12 }}>
              Activation: 2 of 18 joined · peer median 5.4
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-['Sarabun',sans-serif]" style={{ fontSize: 13 }}>
              <thead>
                <tr className="text-left text-muted-foreground">
                  {[
                    "Creator",
                    "Status",
                    "Tenure",
                    "Time to activation",
                    "Upper-funnel",
                    "Last-click ROAS",
                    "Share of activity",
                    "",
                  ].map((h) => (
                    <th key={h || "actions"} className="px-[12px] py-[10px]" style={{ fontWeight: 500 }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MY_CREATORS.map((c) => (
                  <tr key={c.id} style={{ borderTop: "1px solid var(--border-default)" }}>
                    <td className="px-[12px] py-[12px]">
                      <div className="text-foreground" style={{ fontWeight: 600 }}>
                        {c.name}
                      </div>
                      <div className="text-muted-foreground" style={{ fontSize: 12 }}>
                        {c.handle}
                      </div>
                    </td>
                    <td className="px-[12px] py-[12px]">
                      <StatusChip status={c.status} />
                    </td>
                    <td className="px-[12px] py-[12px] text-foreground">{c.joinedLabel}</td>
                    <td className="px-[12px] py-[12px] text-foreground">
                      {c.daysToActivation != null ? `${c.daysToActivation} days` : "—"}
                    </td>
                    <td className="px-[12px] py-[12px] text-foreground">{c.upperFunnel}</td>
                    <td className="px-[12px] py-[12px] text-foreground">{c.lastClickRoas}</td>
                    <td className="px-[12px] py-[12px] text-foreground">{c.activationShare}</td>
                    <td className="px-[12px] py-[12px] text-right">
                      <Button
                        size="sm"
                        className="h-[32px] rounded-button px-[14px]"
                        onClick={() => navigate(`/reports/tvr-view-performance/${c.id}`)}
                      >
                        View Performance
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ReportPageShell>
  );
}
