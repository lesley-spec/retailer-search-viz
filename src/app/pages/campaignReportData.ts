/**
 * Campaign Wrap / Performance report data.
 * Completed campaigns are sourced from creator-campaign-wrap export
 * (wrapCompletedCampaigns.json). Active campaigns keep lightweight stubs.
 */

import wrapData from "../data/wrapCompletedCampaigns.json";

export type CampaignStatus = "active" | "drafts" | "completed" | "evergreen";

export type ReportKpi = {
  label: string;
  value: string;
  delta: string;
  up?: boolean;
  subheader?: string;
};

export type CreatorRow = {
  name: string;
  displayName?: string;
  username?: string | null;
  status: string;
  budget: string;
  spend: string;
  impressions: string;
  conversions: string;
  sales: string;
  roas: string;
  good: boolean;
  followers?: string;
  posts?: string;
  engagements?: string;
  engRate?: string;
  clicks?: string;
  profileUrl?: string | null;
  thumbnailUrl?: string | null;
};

export type PlatformMix = { platform: string; posts: number; pct: number };

export type FunnelStep = { label: string; value: string; pct: number };

export type WrapSentiment = {
  positive: number;
  neutral: number;
  negative: number;
  total: number;
  positivePct: number;
  neutralPct: number;
  negativePct: number;
};

export type WrapTheme = { name: string; posts: number };

export type WrapPostType = {
  postType: string;
  posts: number;
  impressions: number;
  engagements: number;
  clicks: number;
  actions: number;
  sales: number;
  spend: number;
  roas: number | null;
  engRate: number | null;
  impressionsLabel: string;
  engagementsLabel: string;
  salesLabel: string;
  spendLabel: string;
  roasLabel: string;
  engRateLabel: string;
};

export type WrapRichContent = {
  postsWithStats: number;
  reels: number;
  stories: number;
  reelPlays: number;
  reelSaves: number;
  storyViews: number;
  storyTapsForward: number;
  storyTapsBack: number;
  storySkips: number;
  storyExits: number;
  storyProfileVisits: number;
  storyFollows: number;
  storyReplies: number;
  reelPlaysLabel: string;
  storyViewsLabel: string;
};

export type WrapFinancialLens = {
  label: string;
  sales: string;
  spend: string;
  roas: string;
  salesRaw?: number;
  spendRaw?: number;
  roasRaw?: number | null;
  excludedPartnerDays?: number;
};

export type WrapTaskFunnel = {
  total: number;
  submitted: number;
  approved: number;
  approvedSubmitted: number;
  pending: number;
  rejected: number;
  unknown: number;
};

export type WrapDemographics = {
  creatorsWithData: number;
  age: Record<string, number>;
  gender: Record<string, number>;
  geo: { country: string; pct: number }[];
  inMarketPct?: number;
  inMarketCountry?: string;
};

export type CampaignReport = {
  id: string;
  name: string;
  advertiser: string;
  status: CampaignStatus;
  timeline: string;
  goal: string;
  categories: string[];
  coverImage?: string | null;
  wrap: {
    takeawayTitle: string;
    takeaway: string;
    takeawayBody: string;
    kpis: ReportKpi[];
    budgetHeadline: string;
    budgetBody: string;
    deliveryHeadline: string;
    spendBars: number[];
    recruitment: { label: string; value: string; sub?: string }[];
    performanceHeadline: string;
    funnel: FunnelStep[];
    cadenceBars: number[];
    cadenceLabels?: string[] | null;
    creatorsHeadline: string;
    creators: CreatorRow[];
    creativeHeadline: string;
    platforms: PlatformMix[];
    worked: string[];
    didnt: string[];
    nextTime: string[];
    /** Expanded creator-wrap fields */
    posts?: number;
    reach?: number;
    impressions?: number;
    engagements?: number;
    efficiency?: {
      cpc: string;
      cpa: string;
      ctr: string;
      cvr: string;
      engRate: string;
      frequency: string;
    };
    engagementBreakdown?: {
      likes: number;
      comments: number;
      shares: number;
      likesLabel: string;
      commentsLabel: string;
      sharesLabel: string;
    };
    financialLenses?: {
      direct: WrapFinancialLens;
      partner: WrapFinancialLens;
      overlap: WrapFinancialLens;
    };
    taskFunnel?: WrapTaskFunnel;
    monthlyPosts?: { month: string; label: string; posts: number }[];
    sentiment?: WrapSentiment | null;
    themes?: WrapTheme[];
    postTypes?: WrapPostType[];
    richContent?: WrapRichContent | null;
    demographics?: WrapDemographics | null;
    retention?: {
      returningPct?: number;
      returningN?: number;
      total?: number;
      avgPrior?: number;
    };
    overlapCampaigns?: {
      id: string;
      name: string;
      overlapDays: number;
      sharedCreators: number;
      overlapStart?: string;
      overlapEnd?: string;
    }[];
    benchmarks?: {
      id: string;
      name: string;
      spend: string;
      sales: string;
      roas: string;
      engagements: string;
      peerScore?: number;
      peerReasons?: string[];
    }[];
    peerRank?: number | null;
    availability?: Record<string, boolean | string> | null;
    metricsWindow?: string | null;
  };
  performance: {
    takeawayTitle: string;
    takeaway: string;
    takeawayBody: string;
    statusLabel: string;
    kpis: ReportKpi[];
    byCampaignHeadline: string;
    byPostHeadline: string;
    posts: { title: string; platform: string; impressions: string; eng: string; sales: string }[];
    byPlatformHeadline: string;
    platforms: PlatformMix[];
    byCreatorHeadline: string;
    creators: CreatorRow[];
    recommendations: string[];
  };
};

export type CompletedListingRow = {
  id: string;
  name: string;
  image: string | null;
  platforms: string[];
  timeline: string;
  budgetSpent: number;
  budgetTotal: number;
  applied: number;
  invited: number;
  inNegotiation: number;
  hired: number;
  tasks: number;
  status: "completed";
  partner: string;
  type: string;
  advertiser: string;
  programId: number;
  endDate: string;
  impressions: number;
  sales: number;
};

const COMPLETED_REPORTS = wrapData.reports as Record<string, CampaignReport>;

export const COMPLETED_CAMPAIGN_LISTING = wrapData.listing as CompletedListingRow[];

/** Lightweight performance payloads for active campaigns (Manage / View Performance). */
function activePerformance(
  id: string,
  name: string,
  extras: { timeline: string; budget: string },
): CampaignReport {
  const sample = COMPLETED_REPORTS[Object.keys(COMPLETED_REPORTS)[0]];
  return {
    id,
    name,
    advertiser: "Adidas Performance",
    status: "active",
    timeline: extras.timeline,
    goal: "In-flight creator campaign",
    categories: ["Live"],
    wrap: sample.wrap,
    performance: {
      takeawayTitle: "CAMPAIGN PERFORMANCE · ACTIVE",
      takeaway: `${name} is live — use this unified report for campaign, post, platform, and creator pacing.`,
      takeawayBody: `Status: Active. ${extras.timeline}. Wrap Report unlocks when the campaign is completed.`,
      statusLabel: "Active",
      kpis: [
        { label: "Budget / Spend", value: extras.budget, delta: "In flight", up: true },
        { label: "Impressions", value: "2.4M", delta: "On pace", up: true },
        { label: "Engagements", value: "410K", delta: "4.2% rate", up: true },
        { label: "Conversions", value: "612", delta: "Watch CVR", up: false },
        { label: "Sales / ROAS", value: "$48K · 2.6×", delta: "Tracking", up: true },
      ],
      byCampaignHeadline: "Live campaign totals update daily from the unified creator model.",
      byPostHeadline: "Recent posts — monitor creative that is under-engaging.",
      posts: [
        { title: "Launch teaser", platform: "Instagram", impressions: "180K", eng: "14K", sales: "$4.2K" },
        { title: "Mid-flight product cut", platform: "TikTok", impressions: "220K", eng: "19K", sales: "$5.1K" },
      ],
      byPlatformHeadline: "Platform mix for the live flight.",
      platforms: [
        { platform: "Instagram", posts: 24, pct: 40 },
        { platform: "TikTok", posts: 20, pct: 33 },
        { platform: "YouTube", posts: 10, pct: 17 },
        { platform: "Web", posts: 6, pct: 10 },
      ],
      byCreatorHeadline: "Active roster snapshot.",
      creators: [
        {
          name: "@creator.one",
          status: "Hired",
          budget: "$2,000",
          spend: "$1,400",
          impressions: "210K",
          conversions: "88",
          sales: "$6,200",
          roas: "4.4×",
          good: true,
        },
        {
          name: "@creator.two",
          status: "In negotiation",
          budget: "$1,800",
          spend: "$900",
          impressions: "120K",
          conversions: "41",
          sales: "$2,800",
          roas: "3.1×",
          good: true,
        },
      ],
      recommendations: [
        "Keep weekly pacing reviews in Campaign Manager.",
        "When the campaign completes, open the Wrap Report for the executive summary.",
      ],
    },
  };
}

const ACTIVE_REPORTS: Record<string, CampaignReport> = {
  c1: activePerformance("c1", "Holiday Campaign", { timeline: "Evergreen", budget: "$23.6K / $45K" }),
  c2: activePerformance("c2", "#Summer - Workout Outfit Trends", {
    timeline: "Evergreen",
    budget: "$31.2K / $45K",
  }),
  c3: activePerformance("c3", "Review Your Top Island Getaways", {
    timeline: "Jul 25, 2022 – Sep 25, 2022",
    budget: "$18.9K / $32K",
  }),
  c4: activePerformance("c4", "Back to School Essentials", {
    timeline: "Jul 25, 2022 – Sep 25, 2022",
    budget: "$27.5K / $50K",
  }),
};

const FALLBACK_ID = COMPLETED_CAMPAIGN_LISTING[0]?.id;

export function getCampaignReport(id: string | undefined): CampaignReport {
  if (id && ACTIVE_REPORTS[id]) return ACTIVE_REPORTS[id];
  if (id && COMPLETED_REPORTS[id]) return COMPLETED_REPORTS[id];
  if (FALLBACK_ID && COMPLETED_REPORTS[FALLBACK_ID]) return COMPLETED_REPORTS[FALLBACK_ID];
  return ACTIVE_REPORTS.c1;
}

export function canOpenWrap(report: CampaignReport) {
  return report.status === "completed";
}

export function getCompletedCampaignCount() {
  return COMPLETED_CAMPAIGN_LISTING.length;
}
