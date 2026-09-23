import { type CSSProperties, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { surfaceCardStyle, widgetTitleStyle } from "./ReportPageShell";
import { Button } from "./ui/button";

export type TvrInsightAction =
  | { kind: "discover"; label: string; href?: string }
  | { kind: "improve"; label: string; href?: string }
  | { kind: "contract"; label: string; href?: string };

export type TvrInsight = {
  /** Condition that fired this insight — shown as evidence footnote */
  condition: string;
  /** Steer id for governance (one active steer at a time) */
  steerId: string;
  headline: string;
  body: string;
  evidence: string;
  primary: TvrInsightAction;
  secondary?: TvrInsightAction;
};

const ACTION_HINT: Record<TvrInsightAction["kind"], string> = {
  discover: "Discover",
  improve: "Deepen relationship",
  contract: "Contracting",
};

function actionPath(action: TvrInsightAction, creatorId?: string): string {
  if (action.href) return action.href;
  if (action.kind === "discover") return "/reports/partner-intelligence";
  if (action.kind === "contract") return "/contracts/custom-terms";
  if (creatorId) return `/partners/my-creators/${creatorId}/performance`;
  return "/partners/my-creators";
}

const badgeStyle: CSSProperties = {
  fontFamily: "Sarabun, sans-serif",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.4px",
  color: "var(--accent, #0077DB)",
  textTransform: "uppercase",
};

/**
 * Styleguide-aligned TVR insight injection block.
 * Renders only when insights are provided (benchmark-overlay pattern: omit when thresholds unmet).
 */
export function TvrInsightInjection({
  insights,
  creatorId,
  surfaceLabel = "Insight injection",
}: {
  insights: TvrInsight[];
  creatorId?: string;
  surfaceLabel?: string;
}) {
  const navigate = useNavigate();
  if (!insights.length) return null;

  return (
    <div className="flex w-full flex-col gap-[12px]">
      <div className="flex flex-wrap items-center justify-between gap-[8px]">
        <div style={badgeStyle}>{surfaceLabel}</div>
        <div
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: 12 }}
        >
          Conditional layer · shown only when thresholds fire
        </div>
      </div>
      {insights.map((insight) => (
        <div
          key={insight.steerId + insight.headline}
          className="overflow-hidden"
          style={{
            ...surfaceCardStyle,
            borderColor: "var(--accent, #0077DB)",
          }}
        >
          <div
            className="flex flex-wrap items-center gap-[8px] px-[16px] py-[10px]"
            style={{
              borderBottom: "1px solid var(--border-default)",
              background: "color-mix(in srgb, var(--accent, #0077DB) 6%, var(--background-on-surface))",
            }}
          >
            <span className="text-foreground" style={widgetTitleStyle}>
              {insight.headline}
            </span>
            <span
              className="rounded-button px-[8px] py-[2px] font-['Sarabun',sans-serif]"
              style={{
                fontSize: 11,
                fontWeight: 600,
                background: "var(--muted)",
                color: "var(--muted-foreground)",
              }}
            >
              Steer · {insight.steerId}
            </span>
          </div>
          <div className="flex flex-col gap-[12px] px-[16px] py-[14px]">
            <p
              className="m-0 font-['Sarabun',sans-serif] text-foreground"
              style={{ fontSize: 14, lineHeight: 1.5 }}
            >
              {insight.body}
            </p>
            <p
              className="m-0 font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: 12, lineHeight: 1.45 }}
            >
              <span style={{ fontWeight: 600 }}>Condition:</span> {insight.condition}
              {" · "}
              <span style={{ fontWeight: 600 }}>Evidence:</span> {insight.evidence}
            </p>
            <div className="flex flex-wrap gap-[8px]">
              <Button
                className="h-[36px] rounded-button px-[14px]"
                onClick={() => navigate(actionPath(insight.primary, creatorId))}
              >
                {insight.primary.label}
                <span className="opacity-70" style={{ fontSize: 11, fontWeight: 500 }}>
                  · {ACTION_HINT[insight.primary.kind]}
                </span>
              </Button>
              {insight.secondary && (
                <Button
                  variant="secondary"
                  className="h-[36px] rounded-button px-[14px]"
                  onClick={() => navigate(actionPath(insight.secondary!, creatorId))}
                >
                  {insight.secondary.label}
                  <span className="opacity-70" style={{ fontSize: 11, fontWeight: 500 }}>
                    · {ACTION_HINT[insight.secondary.kind]}
                  </span>
                </Button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Demo insights for View Performance (My Creators entry). */
export function viewPerformanceInsights(creatorName: string): TvrInsight[] {
  return [
    {
      steerId: "activation-concentration",
      condition: "Partner activation share < 10% of joined roster · peer campaigns average 5+ active creators",
      headline: "Activity is concentrated — recruit to de-risk",
      body: `${creatorName} is among only 2 creators driving measurable activity this period. Similar campaigns average 5+ active creators. Upper-funnel reach on this partner is strong; the gap is roster breadth.`,
      evidence: "2 active of 18 joined · peer median 5.4 · time-to-activation 24 days vs baseline 14",
      primary: {
        kind: "discover",
        label: "Find lookalike creators",
      },
      secondary: {
        kind: "improve",
        label: "Improve this relationship",
      },
    },
    {
      steerId: "upper-funnel-credit",
      condition: "Upper-funnel score in top quartile · last-click ROAS below peer median",
      headline: "Upper-funnel value may be under-credited",
      body: `${creatorName} ranks top-quartile on views and engagement but last-click ROAS understates contribution. Adjusting payout tier is a valid next step when upper-funnel evidence supports it.`,
      evidence: "Reach 1.8M · eng rate 4.6% · last-click ROAS 1.9× vs peer 2.8×",
      primary: {
        kind: "contract",
        label: "Review payout tier",
      },
      secondary: {
        kind: "improve",
        label: "Send brief + next flight invite",
      },
    },
  ];
}

/** Demo insights for Creator Campaign Wrap (same injection pattern). */
export function wrapCampaignInsights(campaignName: string): TvrInsight[] {
  return [
    {
      steerId: "new-creator-upper-funnel",
      condition: "New label (Marketplace Verified < 90 days) AND upper-funnel in campaign top 5",
      headline: "New creators are carrying upper-funnel — activate or credit them",
      body: `Two creators who joined in the last 90 days sit among the top five for views on ${campaignName}. View their profiles to recruit peers, or adjust payout so upper-funnel contribution is reflected.`,
      evidence: "2 New creators in top-5 views · campaign activation 11% joined → active",
      primary: {
        kind: "discover",
        label: "Recruit similar New creators",
      },
      secondary: {
        kind: "contract",
        label: "Adjust contract for top New creator",
      },
    },
  ];
}

export function TvrInsightEmptyNote({ children }: { children?: ReactNode }) {
  return (
    <div
      className="font-['Sarabun',sans-serif] text-muted-foreground"
      style={{
        ...surfaceCardStyle,
        padding: "12px 16px",
        fontSize: 13,
        lineHeight: 1.45,
        borderStyle: "dashed",
      }}
    >
      {children ??
        "No insight injection — thresholds not met for the current filters / time range (benchmark-overlay pattern)."}
    </div>
  );
}
