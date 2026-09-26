/** Brand Optimize IA + Measurements & Signals catalog (Styleguide V2 / ReportPageShell). */

export interface OptimizeStat {
  label: string;
  value: string;
  delta?: string;
}

export interface OptimizeTableRow {
  cells: string[];
}

export interface OptimizeReportDefinition {
  id: string;
  title: string;
  subtitle: string;
  path: string;
  stats?: OptimizeStat[];
  sections?: { title: string; body: string }[];
  table?: { headers: string[]; rows: OptimizeTableRow[] };
}

/** Figma Optimize secondary nav (node 23148:87677) + Measurements & Signals. */
export const optimizeNavStructure = [
  {
    label: "Overview",
    defaultExpanded: true,
    secondary: [
      {
        navKey: "opt-total-value-score",
        label: "Total Value Score",
        path: "/optimize/measurements/total-value-score",
      },
      { navKey: "opt-brand-value", label: "Brand Value", path: "/optimize/brand-value" },
    ],
  },
  {
    label: "Measurements & Signals",
    defaultExpanded: true,
    secondary: [
      {
        navKey: "opt-ms-ai-visibility",
        label: "AI Visibility",
        path: "/optimize/measurements/ai-visibility",
      },
      {
        navKey: "opt-ms-halo-effect",
        label: "Halo Effect",
        path: "/optimize/measurements/halo-effect",
      },
      {
        navKey: "opt-ms-content-intelligence",
        label: "Content Intelligence",
        path: "/optimize/measurements/content-intelligence",
      },
      {
        navKey: "opt-ms-brand-consensus",
        label: "Brand Consensus",
        path: "/optimize/measurements/brand-consensus",
      },
      {
        navKey: "opt-ms-influence-weights",
        label: "Influence Weights",
        path: "/optimize/measurements/influence-weights",
      },
      {
        navKey: "opt-ms-ai-search-visibility",
        label: "AI Search Visibility",
        path: "/optimize/measurements/ai-search-visibility",
      },
      {
        navKey: "opt-ms-ai-influence-index",
        label: "AI Influence Index",
        path: "/optimize/measurements/ai-influence-index",
      },
      {
        navKey: "opt-ms-bonus-planning",
        label: "Bonus Planning",
        path: "/optimize/measurements/bonus-planning",
      },
      {
        navKey: "opt-ms-path-attribution",
        label: "Path & Attribution",
        path: "/optimize/measurements/path-attribution",
      },
      {
        navKey: "opt-ms-ai-assisted-commerce",
        label: "AI-Assisted Commerce",
        path: "/optimize/measurements/ai-assisted-commerce",
      },
      {
        navKey: "opt-ms-journey-mix",
        label: "Journey Mix",
        path: "/optimize/measurements/journey-mix",
      },
      {
        navKey: "opt-ms-products-categories",
        label: "Products & Categories",
        path: "/optimize/measurements/products-categories",
      },
    ],
  },
  {
    label: "Exposure",
    defaultExpanded: true,
    secondary: [
      { navKey: "opt-top-paths", label: "Top Paths", path: "/optimize/top-paths" },
      { navKey: "opt-contribute", label: "Contribute", path: "/optimize/contribute" },
      {
        navKey: "opt-ai-visibility-exposure",
        label: "AI Visibility",
        path: "/optimize/measurements/ai-visibility",
      },
    ],
  },
  {
    label: "Attention",
    defaultExpanded: true,
    secondary: [
      { navKey: "opt-behavior", label: "Behavior", path: "/optimize/behavior" },
      { navKey: "opt-events-funnel", label: "Events Funnel", path: "/optimize/events-funnel" },
      {
        navKey: "opt-community-health",
        label: "Community Health",
        path: "/optimize/community-health",
      },
    ],
  },
  {
    label: "Influence",
    defaultExpanded: true,
    secondary: [
      { navKey: "opt-incrementality", label: "Incrementality", path: "/optimize/incrementality" },
      {
        navKey: "opt-crediting-concerns",
        label: "Crediting Concerns",
        path: "/optimize/crediting-concerns",
      },
      {
        navKey: "opt-participation-bonus",
        label: "Participation Bonus",
        path: "/optimize/participation-bonus",
      },
      { navKey: "opt-halo-lift", label: "Halo Lift", path: "/optimize/halo-lift" },
    ],
  },
  {
    label: "Conversion",
    defaultExpanded: true,
    secondary: [
      {
        navKey: "opt-conversion-paths-1",
        label: "Conversion Paths 1",
        path: "/optimize/conversion-paths-1",
        badge: { label: "NEW" as const },
      },
      {
        navKey: "opt-conversion-paths-2",
        label: "Conversion Paths 2",
        path: "/optimize/conversion-paths-2",
        badge: { label: "NEW" as const },
      },
      {
        navKey: "opt-conversion-paths-3",
        label: "Conversion Paths 3",
        path: "/optimize/conversion-paths-3",
        badge: { label: "NEW" as const },
      },
      {
        navKey: "opt-conversion-paths-4",
        label: "Conversion Paths 4",
        path: "/optimize/conversion-paths-4",
        badge: { label: "NEW" as const },
      },
      { navKey: "opt-customer-value", label: "Customer Value", path: "/optimize/customer-value" },
      {
        navKey: "opt-engagement-by-partner",
        label: "Engagement by Partner",
        path: "/optimize/engagement-by-partner",
      },
    ],
  },
  {
    label: "Planning",
    defaultExpanded: true,
    secondary: [
      {
        navKey: "opt-influence-weighting",
        label: "Influence Weighting",
        path: "/optimize/measurements/influence-weights",
      },
      { navKey: "opt-media-planner", label: "Media Planner", path: "/optimize/media-planner" },
    ],
  },
  {
    label: "Settings",
    path: "/optimize/settings",
  },
] as const;

const stub = (
  id: string,
  title: string,
  path: string,
  subtitle: string,
): OptimizeReportDefinition => ({
  id,
  title,
  path,
  subtitle,
  stats: [
    { label: "Status", value: "Prototype" },
    { label: "Period", value: "Jan 2026" },
  ],
  sections: [
    {
      title: "About this report",
      body: subtitle,
    },
  ],
});

/** Content from gap_reports_with_content.html. Six Measurement reports render dedicated pages
 * (src/app/pages/measurements/*) with full charts; catalog entries kept for nav/metadata. */
export const optimizeReports: Record<string, OptimizeReportDefinition> = {
  "total-value": stub(
    "total-value",
    "Total Value",
    "/optimize/total-value",
    "Program-level total value across conversion, brand, and assist signals.",
  ),
  "brand-value": stub(
    "brand-value",
    "Brand Value",
    "/optimize/brand-value",
    "Brand lift, EMV, and awareness contribution from partner activity.",
  ),
  "top-paths": stub(
    "top-paths",
    "Top Paths",
    "/optimize/top-paths",
    "Highest-value conversion and assist paths across partners and channels.",
  ),
  contribute: stub(
    "contribute",
    "Contribute",
    "/optimize/contribute",
    "Partner contribution to assisted and influenced revenue.",
  ),
  behavior: stub(
    "behavior",
    "Behavior",
    "/optimize/behavior",
    "Audience and engagement behavior signals across partner touchpoints.",
  ),
  "events-funnel": stub(
    "events-funnel",
    "Events Funnel",
    "/optimize/events-funnel",
    "Funnel progression from exposure through conversion events.",
  ),
  "community-health": stub(
    "community-health",
    "Community Health",
    "/optimize/community-health",
    "Health of your partner community — activity, retention, and quality.",
  ),
  incrementality: stub(
    "incrementality",
    "Incrementality",
    "/optimize/incrementality",
    "Incremental lift attributable to partner-driven demand.",
  ),
  "crediting-concerns": stub(
    "crediting-concerns",
    "Crediting Concerns",
    "/optimize/crediting-concerns",
    "Flagged crediting conflicts, overlaps, and dispute candidates.",
  ),
  "participation-bonus": stub(
    "participation-bonus",
    "Participation Bonus",
    "/optimize/participation-bonus",
    "Participation incentives and bonus performance by partner cohort.",
  ),
  "halo-lift": stub(
    "halo-lift",
    "Halo Lift",
    "/optimize/halo-lift",
    "Organic and branded search lift following creator and partner activity.",
  ),
  "customer-value": stub(
    "customer-value",
    "Customer Value",
    "/optimize/customer-value",
    "Customer lifetime and cohort value influenced by partners.",
  ),
  "conversion-paths-1": {
    id: "conversion-paths-1",
    title: "Conversion Paths 1",
    path: "/optimize/conversion-paths-1",
    subtitle: "Referral callouts — multi-touch influencer, affiliate, and AI-search paths.",
  },
  "conversion-paths-2": {
    id: "conversion-paths-2",
    title: "Conversion Paths 2",
    path: "/optimize/conversion-paths-2",
    subtitle: "Citation winner — Wired.com ChatGPT attribution journeys.",
  },
  "conversion-paths-3": {
    id: "conversion-paths-3",
    title: "Conversion Paths 3",
    path: "/optimize/conversion-paths-3",
    subtitle: "Multiple citations with strength weighting on the path timeline.",
  },
  "conversion-paths-4": {
    id: "conversion-paths-4",
    title: "Conversion Paths 4",
    path: "/optimize/conversion-paths-4",
    subtitle: "Today vs after — last-click referral vs TVR zero-click citation model.",
  },
  "engagement-by-partner": stub(
    "engagement-by-partner",
    "Engagement by Partner",
    "/optimize/engagement-by-partner",
    "Engagement depth and quality broken down by partner.",
  ),
  "media-planner": stub(
    "media-planner",
    "Media Planner",
    "/optimize/media-planner",
    "Plan partner media mix against measurement goals and budget.",
  ),
  settings: stub(
    "settings",
    "Settings",
    "/optimize/settings",
    "Optimize measurement settings, attribution defaults, and studio preferences.",
  ),

  "ai-visibility": {
    id: "ai-visibility",
    title: "AI Visibility",
    path: "/optimize/measurements/ai-visibility",
    subtitle:
      "AI Visibility & Zero-Click — how often your brand and partners appear in LLM answers and zero-click surfaces.",
    stats: [
      { label: "AI Visibility Index", value: "68 /100", delta: "+8% vs last period" },
      { label: "Total LLM Citations", value: "2.4M", delta: "+22% vs last period" },
      { label: "Zero-Click Revenue (Est.)", value: "$4.2M", delta: "+15% vs last period" },
      { label: "AI Share of Voice", value: "34%", delta: "+3pp vs last period" },
    ],
    sections: [
      {
        title: "What this measures",
        body: "Tracks LLM citation volume, AI surface coverage (ChatGPT, Gemini, and others), and estimated zero-click revenue versus traditional last-click attribution.",
      },
      {
        title: "How to use it",
        body: "Prioritize partners with rising AI Visibility scores, and investigate zero-click paths that traditional last-click reporting understates.",
      },
    ],
    table: {
      headers: ["Partner", "AI Visibility Score", "LLM Citations", "ZC Revenue Est."],
      rows: [
        { cells: ["StyleEdit Daily", "92", "184K", "$612K"] },
        { cells: ["FitLife Collective", "88", "156K", "$498K"] },
        { cells: ["HomeNest Reviews", "81", "121K", "$376K"] },
        { cells: ["TechStack Weekly", "74", "98K", "$290K"] },
        { cells: ["WanderList Guides", "69", "84K", "$241K"] },
      ],
    },
  },

  "halo-effect": {
    id: "halo-effect",
    title: "Halo Effect",
    path: "/optimize/measurements/halo-effect",
    subtitle:
      "Halo Effect & Organic Lift — organic and branded search lift after creator and partner activity.",
    stats: [
      { label: "Organic Traffic Lift", value: "+23%", delta: "vs pre-campaign baseline" },
      { label: "Branded Search Uplift", value: "$1.2M", delta: "+18% vs last period" },
      { label: "Halo Attributed Revenue", value: "$3.1M", delta: "+12% vs last period" },
      { label: "Avg Creator → Organic Lag", value: "4.2 days", delta: "−3.0 days vs last period" },
    ],
    sections: [
      {
        title: "What this measures",
        body: "Quantifies branded search and direct traffic lift following creator posts, including lag between content publish and organic response by creator tier.",
      },
      {
        title: "How to use it",
        body: "Reallocate budget toward creator tiers with the strongest halo, and account for the typical multi-day lag when reading same-day performance.",
      },
    ],
    table: {
      headers: ["Creator Tier", "Avg Traffic Lift", "Halo Revenue", "Lag (days)"],
      rows: [
        { cells: ["Hero", "+38%", "$1.4M", "3.1"] },
        { cells: ["Growth", "+24%", "$980K", "4.4"] },
        { cells: ["Emerging", "+15%", "$420K", "5.6"] },
        { cells: ["Test", "+7%", "$110K", "6.2"] },
      ],
    },
  },

  "content-intelligence": {
    id: "content-intelligence",
    title: "Content Intelligence",
    path: "/optimize/measurements/content-intelligence",
    subtitle:
      "Content readiness for AI discovery — indexed, transcribed, cited, and featured across platforms.",
    stats: [
      { label: "Total Content Published", value: "1,847", delta: "+14% vs last period" },
      { label: "AI-Indexed Content Rate", value: "62%", delta: "+8pp vs last period" },
      { label: "Content ZC Revenue (Est.)", value: "$3.8M", delta: "+19% vs last period" },
      { label: "Avg Content AI Score", value: "74 /100", delta: "+6 pts vs last period" },
    ],
    sections: [
      {
        title: "What this measures",
        body: "Maps published partner content against AI surfaces: cited by AI, indexed, transcribed, and featured — by platform combinations such as YouTube · Cited by AI.",
      },
      {
        title: "How to use it",
        body: "Close indexing gaps on high-performing platforms and brief partners on formats that earn AI citations.",
      },
    ],
    table: {
      headers: ["Platform × Status", "Posts", "AI Score", "ZC Revenue Est."],
      rows: [
        { cells: ["YouTube · Cited by AI", "2", "91", "$840K"] },
        { cells: ["YouTube · Indexed", "2", "78", "$410K"] },
        { cells: ["Instagram · Cited by AI", "1", "86", "$290K"] },
        { cells: ["Blog · Featured", "1", "82", "$220K"] },
        { cells: ["Blog · Indexed", "1", "71", "$160K"] },
      ],
    },
  },

  "total-value-score": {
    id: "total-value-score",
    title: "Total Value Score",
    path: "/optimize/measurements/total-value-score",
    subtitle:
      "1,000-point program score across conversion, brand, AI, and multi-touch pillars.",
    stats: [
      { label: "Total Program Value Score", value: "847 /1000", delta: "+34 pts vs last period" },
      { label: "Rating", value: "Excellent" },
      { label: "vs Industry Peers", value: "+62 pts" },
      { label: "vs Segment Avg", value: "+41 pts" },
    ],
    sections: [
      {
        title: "Score composition",
        body: "Pillars contribute toward a 1,000-point Total Value Score: Conversion (300), Brand Influence, AI / Zero-Click, and Multi-Touch Assist. Component rows show raw value, score contribution, benchmark delta, and trend.",
      },
    ],
    table: {
      headers: ["Pillar", "Component", "Raw Value", "Score", "vs Benchmark"],
      rows: [
        { cells: ["Conversion", "Attributed Revenue", "$25.36M", "187 pts", "+12%"] },
        { cells: ["Conversion", "ROAS", "458%", "89 pts", "+5%"] },
        { cells: ["AI / Zero-Click", "AI Visibility Index", "68/100", "108 pts", "+22%"] },
        { cells: ["Brand", "Branded Search Uplift", "$1.2M", "74 pts", "+18%"] },
        { cells: ["Multi-Touch", "Halo Attributed Revenue", "$3.1M", "66 pts", "+12%"] },
      ],
    },
  },

  "brand-consensus": {
    id: "brand-consensus",
    title: "Brand Consensus",
    path: "/optimize/measurements/brand-consensus",
    subtitle:
      "Entity & AI Brand Consensus — consistency of brand representation across AI and authority sources.",
    stats: [
      { label: "Brand Consensus Score", value: "82 /100", delta: "+5 pts vs last period" },
      { label: "Surfaces Monitored", value: "9", delta: "5 AI · 4 Authority" },
      { label: "Semantic Drift Alerts", value: "3", delta: "2 critical · 1 warning" },
      { label: "Message Consistency", value: "91%", delta: "+4% vs last period" },
    ],
    sections: [
      {
        title: "What this measures",
        body: "Compares brand representation quality across AI discovery platforms and authority ground-truth sources (Wikipedia, G2, LinkedIn, press, Reddit, YouTube, Quora, podcasts).",
      },
      {
        title: "Semantic drift",
        body: "Alerts when AI-generated brand descriptions diverge from approved messaging — prioritize critical alerts that affect consideration and trust.",
      },
    ],
    table: {
      headers: ["Authority Source", "Completeness", "Status"],
      rows: [
        { cells: ["Wikipedia", "94", "Healthy"] },
        { cells: ["G2 / Review Sites", "88", "Healthy"] },
        { cells: ["LinkedIn Company", "79", "Watch"] },
        { cells: ["Industry Press", "73", "Watch"] },
        { cells: ["Reddit Communities", "61", "Gap"] },
      ],
    },
  },

  "influence-weights": {
    id: "influence-weights",
    title: "Influence Weights",
    path: "/optimize/measurements/influence-weights",
    subtitle:
      "Influence Weighting Studio — configure signal weights that reshape Total Value Score.",
    stats: [
      { label: "Conversion (Last-Click)", value: "35%" },
      { label: "Brand Influence", value: "30%" },
      { label: "AI / Zero-Click", value: "20%" },
      { label: "Multi-Touch Assist", value: "15%" },
    ],
    sections: [
      {
        title: "Weight configuration",
        body: "Adjust the relative weight of each signal to reflect your measurement strategy. Weights must sum to 100%. Current Total Value Score 847 → Adjusted 847 (delta +0 pts with default mix).",
      },
      {
        title: "Signal definitions",
        body: "Conversion: direct attributable sales via last-click. Brand Influence: impressions, engagement, EMV, brand lift. AI / Zero-Click: LLM citations and AI visibility. Multi-Touch Assist: assisted conversions, halo, and path contribution.",
      },
    ],
    table: {
      headers: ["Signal", "Weight", "Description"],
      rows: [
        { cells: ["Conversion (Last-Click)", "35%", "Direct attributable sales"] },
        { cells: ["Brand Influence", "30%", "Impressions, EMV, brand lift"] },
        { cells: ["AI / Zero-Click", "20%", "LLM citations & AI visibility"] },
        { cells: ["Multi-Touch Assist", "15%", "Assists, halo, path contribution"] },
      ],
    },
  },

  "ai-search-visibility": {
    id: "ai-search-visibility",
    title: "AI Search Visibility",
    path: "/optimize/measurements/ai-search-visibility",
    subtitle:
      "How visible is Adidas in AI answers, and which sources shape that visibility? Evertune-powered · AIM v0.1",
  },

  "ai-influence-index": {
    id: "ai-influence-index",
    title: "AI Influence Index",
    path: "/optimize/measurements/ai-influence-index",
    subtitle:
      "Evidence-ranked partner AI influence — observed footprint and modeled signals · AIM v0.1",
  },

  "bonus-planning": {
    id: "bonus-planning",
    title: "Bonus Planning",
    path: "/optimize/measurements/bonus-planning",
    subtitle:
      "Simulate AI evidence bonus allocation across eligible partners ($54.5K pool) · AIM v0.1",
  },

  "path-attribution": {
    id: "path-attribution",
    title: "Path & Attribution",
    path: "/optimize/measurements/path-attribution",
    subtitle:
      "AI-origin path mix and credit shifts vs last-click (1,211 AI-origin conversions) · AIM v0.1",
  },

  "ai-assisted-commerce": {
    id: "ai-assisted-commerce",
    title: "AI-Assisted Commerce",
    path: "/optimize/measurements/ai-assisted-commerce",
    subtitle:
      "AI-assisted journeys, partner overlap, and path mix — Claude zip data with interactive slideouts.",
    stats: [
      { label: "61% of AI-assisted revenue", value: "$1.51M" },
      { label: "in AI-assisted journeys", value: "4,120" },
      { label: "on those attributed conversions", value: "$124K" },
      { label: "no affiliate touchpoint observed", value: "$970K" },
    ],
  },

  "journey-mix": {
    id: "journey-mix",
    title: "Journey Mix",
    path: "/optimize/measurements/journey-mix",
    subtitle:
      "Media composition, common AI-assisted paths, and partner presence vs credit.",
    stats: [
      { label: "Top path share", value: "29%" },
      { label: "AI → Affiliate", value: "$610K" },
      { label: "Partners ranked", value: "9" },
      { label: "High enrichment", value: "3.5×" },
    ],
  },

  "products-categories": {
    id: "products-categories",
    title: "Products & Categories",
    path: "/optimize/measurements/products-categories",
    subtitle: "Where AI-assisted demand concentrates across catalog.",
    stats: [
      { label: "Running Shoes share", value: "42%" },
      { label: "Top product", value: "Ultraboost 5" },
      { label: "AI product revenue", value: "$412K" },
      { label: "Categories tracked", value: "5" },
    ],
  },
};

export function getOptimizeReport(slug: string): OptimizeReportDefinition | undefined {
  return optimizeReports[slug];
}

export const OPTIMIZE_DEFAULT_PATH = "/optimize/measurements/total-value-score";

