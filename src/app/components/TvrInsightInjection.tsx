import { useState, type CSSProperties, type ReactNode } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { surfaceCardStyle, widgetTitleStyle } from "./ReportPageShell";
import { Button } from "./ui/button";

export type TvrInsightAction =
  | { kind: "discover"; label: string; href?: string; flow?: string }
  | { kind: "improve"; label: string; href?: string; flow?: string }
  | { kind: "contract"; label: string; href?: string; flow?: string };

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
 * Styleguide-aligned insight block (More opportunities).
 * Renders only when insights are provided (benchmark-overlay pattern: omit when thresholds unmet).
 * Collapsible so the report body stays primary; defaults expanded.
 */
export function TvrInsightInjection({
  insights,
  creatorId,
  surfaceLabel = "More opportunities",
  defaultOpen = true,
  onAction,
}: {
  insights: TvrInsight[];
  creatorId?: string;
  surfaceLabel?: string;
  /** When false, starts collapsed (chevron expands the insight cards). */
  defaultOpen?: boolean;
  /** When provided, intercepts CTA clicks so the host can open slideouts / run flows. */
  onAction?: (action: TvrInsightAction, insight: TvrInsight) => void;
}) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(defaultOpen);
  if (!insights.length) return null;

  const handleAction = (action: TvrInsightAction, insight: TvrInsight) => {
    if (onAction) {
      onAction(action, insight);
      return;
    }
    navigate(actionPath(action, creatorId));
  };

  return (
    <div className="flex w-full flex-col gap-[12px]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full flex-wrap items-center justify-between gap-[8px] text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-[8px]">
          {open ? (
            <ChevronDown className="size-[16px] text-muted-foreground shrink-0" aria-hidden />
          ) : (
            <ChevronRight className="size-[16px] text-muted-foreground shrink-0" aria-hidden />
          )}
          <div style={badgeStyle}>{surfaceLabel}</div>
          {!open && (
            <span
              className="font-['Sarabun',sans-serif] text-muted-foreground"
              style={{ fontSize: 12 }}
            >
              {insights.length} insight{insights.length === 1 ? "" : "s"}
            </span>
          )}
        </div>
        <div
          className="font-['Sarabun',sans-serif] text-muted-foreground"
          style={{ fontSize: 12 }}
        >
          Conditional layer · shown only when thresholds fire
        </div>
      </button>
      {open &&
        insights.map((insight) => (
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
                onClick={() => handleAction(insight.primary, insight)}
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
                  onClick={() => handleAction(insight.secondary!, insight)}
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

/** Demo insights for AI-Assisted Commerce (Optimize · Measurements). */
export function aiAssistedCommerceInsights(): TvrInsight[] {
  return [
    {
      steerId: "aic-share-growth",
      condition: "AI-assisted share of tracked revenue ≥ 7% AND WoW share delta ≥ +0.8 pts",
      headline: "AI is already in 7.2% of tracked revenue — and growing",
      body: "$2.48M AI-assisted revenue (+18.4% vs prior). This is observed path participation — not proof AI caused the sale. Pair with Journey Mix to see which partners co-occur before you change payouts.",
      evidence: "Share 7.2% (+1.1 pts) · prior period 6.1% · trend rising across last 8 intervals",
      primary: {
        kind: "improve",
        label: "Open Journey Mix",
        flow: "open-journey-mix",
        href: "/optimize/measurements/journey-mix",
      },
      secondary: {
        kind: "discover",
        label: "Find lookalike content partners",
        flow: "lookalike-content",
      },
    },
    {
      steerId: "aic-affiliate-overlap",
      condition: "AI+Affiliate share of AI-assisted revenue ≥ 55%",
      headline: "61% of AI-assisted revenue already includes an affiliate",
      body: "$1.51M flows through journeys with both AI and an affiliate touchpoint vs $970K AI-only. Partners are already present — gaps may be uncredited influence, not missing partners.",
      evidence: "AI+Affiliate $1.51M (61%) · AI without affiliate $970K · commission paid $124K on 4,120 attributed conversions",
      primary: {
        kind: "improve",
        label: "Review partner enrichment",
        flow: "open-partner-enrichment",
        href: "/optimize/measurements/journey-mix?tab=partners",
      },
      secondary: {
        kind: "contract",
        label: "Draft GEO brief for top partners",
        flow: "geo-brief",
      },
    },
    {
      steerId: "aic-runners-world-enrichment",
      condition: "Partner enrichment ≥ 3.0× AND evidence level High AND modeled range available",
      headline: "Runner's World shows strong enrichment (3.5×) — act without reattributing yet",
      body: "Runner's World appears far more often in AI-assisted paths than expected. Estimated 420–560 conversions · $106K–$141K. Deepen the content partnership or test a GEO brief — do not change last-click credit from this signal alone.",
      evidence: "Present 1,240 · credited 610 (49%) · enrichment 3.5× · High evidence · Ultraboost 5 top product",
      primary: {
        kind: "discover",
        label: "Invite similar review publishers",
        flow: "invite-review-publishers",
      },
      secondary: {
        kind: "improve",
        label: "Open Runner's World detail",
        flow: "open-partner-rw",
        href: "/optimize/measurements/journey-mix?tab=partners&partner=rw",
      },
    },
  ];
}

/** Journey Mix · Partners — enrichment / anomaly flags. */
export function journeyMixPartnerInsights(): TvrInsight[] {
  return [
    {
      steerId: "jm-enrichment-leaders",
      condition: "≥2 partners with enrichment ≥ 2.5× and High/Medium evidence",
      headline: "Two content partners over-index in AI journeys",
      body: "Runner's World (3.5×) and Hypebeast (2.9×) appear in AI-assisted paths far more than baseline. Invite lookalikes in running / streetwear review before testing any bonus on modeled ranges.",
      evidence: "RW present 1,240 · HB present 810 · both Medium–High evidence · estimates available",
      primary: {
        kind: "discover",
        label: "Recruit similar content partners",
        flow: "recruit-content-partners",
      },
      secondary: {
        kind: "improve",
        label: "Send GEO content brief",
        flow: "send-geo-brief",
      },
    },
    {
      steerId: "jm-coupon-anomaly",
      condition: "Coupon/Loyalty partner enrichment ≤ 1.1× AND high credited share (≥70%)",
      headline: "Coupon partners look over-credited vs AI presence",
      body: "RetailMeNot and Rakuten take large credited share but show weak AI enrichment (≈1.0×) and Insufficient evidence. Treat as last-click heavy — not candidates for AI influence bonus.",
      evidence: "RMN credited 1,010 / present 1,420 · Rakuten 820 / 1,110 · enrich 1.0× · Insufficient",
      primary: {
        kind: "contract",
        label: "Keep current coupon terms",
        flow: "keep-coupon-terms",
      },
      secondary: {
        kind: "improve",
        label: "Compare to content partners",
        flow: "compare-content-partners",
        href: "/optimize/measurements/journey-mix?tab=partners",
      },
    },
  ];
}

/** Products & Categories — actionable catalog insights. */
export function productsCategoriesInsights(): TvrInsight[] {
  return [
    {
      steerId: "pc-running-concentration",
      condition: "Top category share of AI-assisted revenue ≥ 40%",
      headline: "Running Shoes carry 42% of AI-assisted revenue",
      body: "Ultraboost 5 and Adizero Boston 12 dominate AI-assisted product paths. Brief running publishers (Runner's World, Men's Health) on those SKUs — the catalog signal already matches partner enrichment.",
      evidence: "Running Shoes 42% · Ultraboost 5 $412K · Adizero Boston 12 $186K",
      primary: {
        kind: "improve",
        label: "Brief running partners on top SKUs",
        flow: "brief-running-skus",
      },
      secondary: {
        kind: "discover",
        label: "Find more running reviewers",
        flow: "find-running-reviewers",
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
