/** Conversion Paths 1–4 — from gap_reports_with_content.html (funnels1–4). */

export type PathNode = {
  name: string;
  time: string;
  desc: string;
  color: string;
  isBadge?: boolean;
  isSale?: boolean;
  isCitation?: boolean;
  isWinner?: boolean;
  strength?: number;
  hideStrength?: boolean;
  tooltip?: string;
};

export type PathChip = {
  label: string;
  bg: string;
  color: string;
  dashed?: boolean;
  bold?: boolean;
};

export type ConversionPathRow = {
  pathKey: string;
  chips: PathChip[];
  conversions: string;
  revenue: string;
  roas: string;
  driver: string;
  driverTone: "good" | "ai" | "neu" | "winner" | "tvr";
};

export type ConversionPathReport = {
  id: string;
  slug: string;
  navLabel: string;
  title: string;
  subtitle: string;
  stats: { label: string; value: string; unit?: string; delta: string; deltaUp: boolean }[];
  timelineTitle: string;
  timelineSubtitle: string;
  tabs: { key: string; label: string }[];
  defaultPathKey: string;
  tableSubtitle: string;
  rows: ConversionPathRow[];
  tallTimeline?: boolean;
};

export const PATH_DATA: Record<string, PathNode[]> = {
  omnichannel1: [
    {
      name: "Rakuten Rewards",
      time: "14h",
      desc: "Affiliate Click",
      color: "#2563EB",
      tooltip: "Rakuten Rewards affiliate tracking link clicked.",
    },
    {
      name: "Rakuten Rewards",
      time: "13h",
      desc: "Affiliate Click",
      color: "#2563EB",
      tooltip: "Rakuten Rewards affiliate tracking link clicked.",
    },
    {
      name: "RetailMeNot",
      time: "10h",
      desc: "Cashback Coupon",
      color: "#F97316",
      tooltip: "RetailMeNot cashback offer activated by user.",
    },
    {
      name: "AI Search",
      time: "9h",
      desc: "ChatGPT Citation",
      color: "#EF4444",
      tooltip: "AI search assistant citation leading to product page.",
    },
    {
      name: "Chloe Wen",
      time: "9h",
      desc: "Creator Reel",
      color: "#10B981",
      tooltip: "Chloe Wen Instagram Reel link referral.",
    },
    {
      name: "Natural Intelligence",
      time: "6h",
      desc: "Comparison Review",
      color: "#8B5CF6",
      tooltip: "Top 10 review platform redirect click.",
    },
    {
      name: "Chloe Wen",
      time: "4h",
      desc: "High Impact Post",
      color: "#10B981",
      isBadge: true,
      tooltip: "Chloe Wen second high-impact blog link click.",
    },
    {
      name: "Jessica Neistadt",
      time: "2h",
      desc: "YouTube Link",
      color: "#F97316",
      tooltip: "Jessica Neistadt YouTube video description link click.",
    },
    {
      name: "SALE",
      time: "0h",
      desc: "Order Placed",
      color: "#1E293B",
      isSale: true,
      tooltip: "Conversion completed. Order checkout registered.",
    },
  ],
  "ai-assist1": [
    {
      name: "AI Search (ChatGPT)",
      time: "24h",
      desc: "Zero-Click Citation",
      color: "#EF4444",
      tooltip: "Product was cited in user query response on ChatGPT.",
    },
    {
      name: "Google Search",
      time: "18h",
      desc: "Organic Search",
      color: "#2563EB",
      tooltip: "User clicked organic Google Search result.",
    },
    {
      name: "Partner Blog",
      time: "4h",
      desc: "Affiliate Review",
      color: "#8B5CF6",
      isBadge: true,
      tooltip: "Affiliate link click on partner blog review page.",
    },
    {
      name: "SALE",
      time: "0h",
      desc: "Order Placed",
      color: "#1E293B",
      isSale: true,
      tooltip: "Conversion completed. Order checkout registered.",
    },
  ],
  "social-first1": [
    {
      name: "Chloe Wen (IG Reel)",
      time: "12h",
      desc: "Instagram Referral",
      color: "#10B981",
      tooltip: "User clicked bio link from Instagram Reel.",
    },
    {
      name: "Jessica Neistadt (YT Video)",
      time: "6h",
      desc: "YouTube Link",
      color: "#F97316",
      tooltip: "User clicked video description affiliate link.",
    },
    {
      name: "SALE",
      time: "0h",
      desc: "Order Placed",
      color: "#1E293B",
      isSale: true,
      tooltip: "Conversion completed. Order checkout registered.",
    },
  ],
  "winner-path": [
    {
      name: "Google Search",
      time: "18h",
      desc: "Organic Click",
      color: "#2563EB",
      tooltip: "Google Search click referral.",
    },
    {
      name: "ChatGPT Query",
      time: "12h",
      desc: "Search Click",
      color: "#EF4444",
      tooltip: "User searched ChatGPT for Adidas products.",
    },
    {
      name: "Wired.com",
      time: "8h",
      desc: "Citation Event",
      color: "#A855F7",
      isCitation: true,
      isWinner: true,
      strength: 95,
      tooltip: "Wired.com cited in ChatGPT response. Strength: 95%.",
    },
    {
      name: "Wired.com Click",
      time: "6h",
      desc: "Referral Click",
      color: "#10B981",
      isBadge: true,
      tooltip: "User clicked the link to buy Adidas on Wired.com.",
    },
    {
      name: "SALE",
      time: "0h",
      desc: "Order Placed",
      color: "#1E293B",
      isSale: true,
      tooltip: "Conversion completed. Order checkout registered.",
    },
  ],
  "multi-citations": [
    {
      name: "TikTok Referral",
      time: "24h",
      desc: "Click Before",
      color: "#2563EB",
      tooltip: "TikTok referral link clicked.",
    },
    {
      name: "Google Search",
      time: "20h",
      desc: "Search Click",
      color: "#2563EB",
      tooltip: "Organic search query click.",
    },
    {
      name: "ChatGPT Query",
      time: "16h",
      desc: "Search Click",
      color: "#EF4444",
      tooltip: "User searched ChatGPT.",
    },
    {
      name: "Yahoo Finance",
      time: "12h",
      desc: "Citation Event",
      color: "#A855F7",
      isCitation: true,
      strength: 40,
      tooltip: "Yahoo Finance cited in ChatGPT response. Strength: 40%.",
    },
    {
      name: "Wired.com",
      time: "10h",
      desc: "Citation Event",
      color: "#A855F7",
      isCitation: true,
      strength: 95,
      tooltip: "Wired.com cited in ChatGPT response. Strength: 95%.",
    },
    {
      name: "TechCrunch",
      time: "8h",
      desc: "Citation Event",
      color: "#A855F7",
      isCitation: true,
      strength: 70,
      tooltip: "TechCrunch cited in ChatGPT response. Strength: 70%.",
    },
    {
      name: "Jessica Neistadt YT",
      time: "4h",
      desc: "Creator Click",
      color: "#F97316",
      tooltip: "Jessica Neistadt affiliate link click.",
    },
    {
      name: "SALE",
      time: "0h",
      desc: "Order Placed",
      color: "#1E293B",
      isSale: true,
      tooltip: "Conversion completed. Order checkout registered.",
    },
  ],
  "today-path": [
    {
      name: "Google Search",
      time: "18h",
      desc: "Organic Click",
      color: "#2563EB",
      tooltip: "Google Search click referral.",
    },
    {
      name: "ChatGPT Referral",
      time: "12h",
      desc: "Referral Click",
      color: "#EF4444",
      isBadge: true,
      tooltip: "Standard tracking attributes 100% credit to ChatGPT referral.",
    },
    {
      name: "SALE",
      time: "0h",
      desc: "Order Placed",
      color: "#1E293B",
      isSale: true,
      tooltip: "Conversion completed. Order checkout registered.",
    },
  ],
  "tvr-path": [
    {
      name: "Google Search",
      time: "18h",
      desc: "Organic Click",
      color: "#2563EB",
      tooltip: "Google Search click referral.",
    },
    {
      name: "ChatGPT Query",
      time: "12h",
      desc: "Search Click",
      color: "#EF4444",
      tooltip: "User searched ChatGPT for Adidas products.",
    },
    {
      name: "Wired.com",
      time: "2m",
      desc: "Citation Event",
      color: "#A855F7",
      isCitation: true,
      isWinner: true,
      strength: 95,
      hideStrength: true,
      tooltip: "Wired.com cited in ChatGPT response.",
    },
    {
      name: "Wired.com Click",
      time: "6h",
      desc: "Referral Click",
      color: "#10B981",
      isBadge: true,
      tooltip: "User clicked the link to buy Adidas on Wired.com.",
    },
    {
      name: "SALE",
      time: "0h",
      desc: "Order Placed",
      color: "#1E293B",
      isSale: true,
      tooltip: "Conversion completed. Order checkout registered.",
    },
  ],
};

const chip = (label: string, bg: string, color: string, opts?: { dashed?: boolean; bold?: boolean }): PathChip => ({
  label,
  bg,
  color,
  ...opts,
});

export const CONVERSION_PATH_REPORTS: Record<string, ConversionPathReport> = {
  "conversion-paths-1": {
    id: "conversion-paths-1",
    slug: "conversion-paths-1",
    navLabel: "Conversion Paths 1",
    title: "Conversion Paths 1: Referral Callouts",
    subtitle: "Multi-touch referral sequences with influencer, affiliate, and AI-search callouts.",
    stats: [
      { label: "Avg Touchpoints / Sale", value: "4.8", unit: "touches", delta: "↑ +12% vs last period", deltaUp: true },
      { label: "Click-to-Sale Lag", value: "12.4", unit: "hours", delta: "↓ −3.2h vs last period", deltaUp: false },
      { label: "Zero-Click Influence Rate", value: "64.2%", delta: "↑ +8.5pp vs last period", deltaUp: true },
      {
        label: "Top Attribution Path",
        value: "Influencer → Search → Affiliate",
        delta: "↑ 42% of total volume",
        deltaUp: true,
      },
    ],
    timelineTitle: "Path Attribution Timeline",
    timelineSubtitle: "Click touchpoint sequence leading to conversion, including time lag (hours before sale)",
    tabs: [
      { key: "omnichannel1", label: "Omnichannel Journey" },
      { key: "ai-assist1", label: "AI Search Assist" },
      { key: "social-first1", label: "Social-First Influence" },
    ],
    defaultPathKey: "omnichannel1",
    tableSubtitle:
      "Attribution paths ranked by conversion count and revenue contributions. Click any path to visualize it above.",
    rows: [
      {
        pathKey: "omnichannel1",
        chips: [
          chip("Rakuten", "#DBEAFE", "#1E40AF"),
          chip("Rakuten", "#DBEAFE", "#1E40AF"),
          chip("RetailMeNot", "#FEF3C7", "#92400E"),
          chip("AI Search", "#FEE2E2", "#991B1B"),
          chip("Chloe Wen", "#DCFCE7", "#166534"),
          chip("Natural Intel.", "#F3E8FF", "#6B21A8"),
          chip("Chloe Wen (Badge)", "#DCFCE7", "#166534"),
          chip("Jessica Neistadt", "#FFE4E6", "#9F1239"),
        ],
        conversions: "842",
        revenue: "$124,500",
        roas: "3.4×",
        driver: "Influencer (Chloe Wen)",
        driverTone: "good",
      },
      {
        pathKey: "ai-assist1",
        chips: [
          chip("AI Search (ChatGPT)", "#FEE2E2", "#991B1B"),
          chip("Partner Blog", "#DCFCE7", "#166534"),
        ],
        conversions: "512",
        revenue: "$84,300",
        roas: "4.2×",
        driver: "AI Zero-Click",
        driverTone: "ai",
      },
      {
        pathKey: "social-first1",
        chips: [
          chip("Chloe Wen (IG Reel)", "#DCFCE7", "#166534"),
          chip("Jessica Neistadt (YT Video)", "#DCFCE7", "#166534"),
        ],
        conversions: "389",
        revenue: "$58,200",
        roas: "2.9×",
        driver: "Influencer (Roster Mix)",
        driverTone: "good",
      },
    ],
  },
  "conversion-paths-2": {
    id: "conversion-paths-2",
    slug: "conversion-paths-2",
    navLabel: "Conversion Paths 2",
    title: "Conversion Paths 2: Citation Winner",
    subtitle: "Citation-winner journeys where Wired.com takes primary AI attribution credit.",
    tallTimeline: true,
    stats: [
      { label: "Avg Touchpoints / Sale", value: "5.0", unit: "touches", delta: "↑ +15% vs last period", deltaUp: true },
      { label: "Click-to-Sale Lag", value: "8.2", unit: "hours", delta: "↓ −4.5h vs last period", deltaUp: false },
      { label: "AI Citation Winner Rate", value: "88.5%", delta: "↑ +18.2pp vs last period", deltaUp: true },
      {
        label: "Top Citation Driver",
        value: "Wired.com (ChatGPT Winner)",
        delta: "↑ 62% of referred sales",
        deltaUp: true,
      },
    ],
    timelineTitle: "Path Attribution Timeline",
    timelineSubtitle:
      "Click touchpoint sequence showing Google Search, ChatGPT Query, and Wired.com Winner Citation Event",
    tabs: [{ key: "winner-path", label: "Wired.com Winner Journey" }],
    defaultPathKey: "winner-path",
    tableSubtitle:
      "Attribution paths ranked by conversion count and revenue contributions. Click any path to visualize it above.",
    rows: [
      {
        pathKey: "winner-path",
        chips: [
          chip("Google Search", "#DBEAFE", "#1E40AF"),
          chip("ChatGPT Query", "#FEE2E2", "#991B1B"),
          chip("Wired.com (Citation Event)", "#F3E8FF", "#6B21A8", { dashed: true }),
          chip("Wired.com Click", "#DCFCE7", "#166534"),
        ],
        conversions: "612",
        revenue: "$92,400",
        roas: "4.8×",
        driver: "AI Citation (Wired.com)",
        driverTone: "winner",
      },
    ],
  },
  "conversion-paths-3": {
    id: "conversion-paths-3",
    slug: "conversion-paths-3",
    navLabel: "Conversion Paths 3",
    title: "Conversion Paths 3: Multiple Citations & Strength",
    subtitle: "Multi-citation journeys with citation strength (0–100) on the path timeline.",
    tallTimeline: true,
    stats: [
      { label: "Avg Touchpoints / Sale", value: "7.2", unit: "touches", delta: "↑ +22% vs last period", deltaUp: true },
      { label: "Click-to-Sale Lag", value: "16.8", unit: "hours", delta: "↓ −2.1h vs last period", deltaUp: false },
      { label: "Zero-Click Multi-Citations", value: "3 Events", delta: "↑ +1.2 vs last period", deltaUp: true },
      {
        label: "Strongest Citation Partner",
        value: "Wired.com (95% Strength)",
        delta: "↑ 95/100 citation weight",
        deltaUp: true,
      },
    ],
    timelineTitle: "Path Attribution Timeline",
    timelineSubtitle:
      "Click touchpoint sequence showing click before, search clicks, and 3 citation events at different heights (strength 0-100)",
    tabs: [{ key: "multi-citations", label: "Multi-Citation Journey" }],
    defaultPathKey: "multi-citations",
    tableSubtitle:
      "Attribution paths ranked by conversion count and revenue contributions. Click any path to visualize it above.",
    rows: [
      {
        pathKey: "multi-citations",
        chips: [
          chip("TikTok Click", "#DBEAFE", "#1E40AF"),
          chip("Google Search", "#DBEAFE", "#1E40AF"),
          chip("ChatGPT Query", "#FEE2E2", "#991B1B"),
          chip("Yahoo Fin. (Cit.)", "#F3E8FF", "#6B21A8"),
          chip("Wired.com (Cit.)", "#F3E8FF", "#6B21A8"),
          chip("TechCrunch (Cit.)", "#F3E8FF", "#6B21A8"),
          chip("Jessica Neistadt YT", "#DCFCE7", "#166534"),
        ],
        conversions: "428",
        revenue: "$68,700",
        roas: "3.9×",
        driver: "Multi-Citation Mix",
        driverTone: "good",
      },
    ],
  },
  "conversion-paths-4": {
    id: "conversion-paths-4",
    slug: "conversion-paths-4",
    navLabel: "Conversion Paths 4",
    title: "Conversion Paths 4: Today vs After",
    subtitle: "Last-click referral model vs TVR zero-click citation attribution on the same journey.",
    tallTimeline: true,
    stats: [
      { label: "Avg Touchpoints / Sale", value: "5.0", unit: "touches", delta: "↑ +15% vs last period", deltaUp: true },
      { label: "Click-to-Sale Lag", value: "8.2", unit: "hours", delta: "↓ −4.5h vs last period", deltaUp: false },
      { label: "Zero-Click Citation Rate", value: "100%", delta: "↑ +25.4pp vs last period", deltaUp: true },
      {
        label: "Primary Citation Source",
        value: "Wired.com (95% Attribution)",
        delta: "↑ 62% of referred sales",
        deltaUp: true,
      },
    ],
    timelineTitle: "Path Attribution Timeline (Today vs After)",
    timelineSubtitle:
      "Comparing standard last-click tracking (Today) with TVR Zero-Click attribution showing the hidden citation event (After).",
    tabs: [
      { key: "today-path", label: "Today's Model (ChatGPT Wins)" },
      { key: "tvr-path", label: "TVR Model (Show Citation)" },
    ],
    defaultPathKey: "tvr-path",
    tableSubtitle:
      "Comparison of standard referral attribution vs TVR zero-click attribution. Click a path to visualize the timeline.",
    rows: [
      {
        pathKey: "today-path",
        chips: [
          chip("Google Search", "#DBEAFE", "#1E40AF"),
          chip("ChatGPT Referral (Wins)", "#FEE2E2", "#991B1B", { bold: true }),
        ],
        conversions: "612",
        revenue: "$92,400",
        roas: "4.8×",
        driver: "Last-Touch Referral",
        driverTone: "neu",
      },
      {
        pathKey: "tvr-path",
        chips: [
          chip("Google Search", "#DBEAFE", "#1E40AF"),
          chip("ChatGPT Query", "#FEE2E2", "#991B1B"),
          chip("Wired.com (Citation Event)", "#F3E8FF", "#6B21A8", { dashed: true, bold: true }),
          chip("Wired.com Click", "#DCFCE7", "#166534"),
        ],
        conversions: "612",
        revenue: "$92,400",
        roas: "4.8×",
        driver: "TVR Zero-Click (Wired.com)",
        driverTone: "tvr",
      },
    ],
  },
};

export const CONVERSION_PATH_SLUGS = Object.keys(CONVERSION_PATH_REPORTS);

export function getConversionPathReport(slug: string): ConversionPathReport | undefined {
  return CONVERSION_PATH_REPORTS[slug];
}
