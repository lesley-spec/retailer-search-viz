/**
 * Faithful data extract from gap_reports_with_content.html
 * (views: ai, halo, score, consensus, weights, content).
 * v2 — cache-bust for Vite stale module graph.
 */

export const STAT_ACCENTS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--accent)",
] as const;

/* ─── AI Visibility & Zero-Click ─── */

export const aiVisibilityStats = [
  { label: "AI Visibility Index", value: "68 /100", delta: "↑ +8% vs last period" },
  { label: "Total LLM Citations", value: "2.4M", delta: "↑ +22% vs last period" },
  { label: "Zero-Click Revenue (Est.)", value: "$4.2M", delta: "↑ +15% vs last period" },
  { label: "AI Share of Voice", value: "34%", delta: "↑ +3pp vs last period" },
] as const;

export const aiCiteTrend = [
  { day: "Jan 2", ChatGPT: 62, Gemini: 40, Perplexity: 28 },
  { day: "Jan 5", ChatGPT: 70, Gemini: 48, Perplexity: 32 },
  { day: "Jan 8", ChatGPT: 78, Gemini: 52, Perplexity: 36 },
  { day: "Jan 11", ChatGPT: 82, Gemini: 55, Perplexity: 38 },
  { day: "Jan 14", ChatGPT: 79, Gemini: 58, Perplexity: 40 },
  { day: "Jan 17", ChatGPT: 88, Gemini: 62, Perplexity: 44 },
  { day: "Jan 20", ChatGPT: 92, Gemini: 60, Perplexity: 46 },
  { day: "Jan 23", ChatGPT: 96, Gemini: 65, Perplexity: 48 },
  { day: "Jan 26", ChatGPT: 91, Gemini: 68, Perplexity: 46 },
  { day: "Jan 29", ChatGPT: 98, Gemini: 72, Perplexity: 50 },
  { day: "Jan 31", ChatGPT: 102, Gemini: 75, Perplexity: 54 },
];

export const aiLlmDonut = [
  { name: "ChatGPT", value: 35 },
  { name: "Gemini", value: 26 },
  { name: "Perplexity", value: 21 },
  { name: "Google SGE", value: 13 },
  { name: "Claude", value: 3 },
  { name: "Other", value: 2 },
];

export const aiZcBar = [
  { week: "Jan 1–7", lastClick: 3.8, zeroClick: 0.8 },
  { week: "Jan 8–14", lastClick: 4.1, zeroClick: 1.1 },
  { week: "Jan 15–21", lastClick: 3.9, zeroClick: 1.0 },
  { week: "Jan 22–28", lastClick: 4.4, zeroClick: 1.4 },
  { week: "Jan 29–31", lastClick: 2.1, zeroClick: 0.9 },
];

export const aiSurfaces = [
  { name: "ChatGPT", citations: "847K", score: 72 },
  { name: "Gemini", citations: "612K", score: 58 },
  { name: "Perplexity", citations: "498K", score: 65 },
  { name: "Google SGE", citations: "374K", score: 44 },
  { name: "Claude", citations: "52K", score: 31 },
  { name: "Other LLMs", citations: "17K", score: 12 },
];

export const aiPartnerRows = [
  {
    partner: "Partner 30",
    score: "98",
    citations: "2.4M",
    assistRate: "34%",
    structured: "✓ Optimised",
    structuredTone: "good" as const,
    zcRevenue: "$842K",
  },
  {
    partner: "Partner 40",
    score: "94",
    citations: "275K",
    assistRate: "41%",
    structured: "✓ Optimised",
    structuredTone: "good" as const,
    zcRevenue: "$310K",
  },
  {
    partner: "Partner 20",
    score: "84",
    citations: "920K",
    assistRate: "28%",
    structured: "⚠ Partial",
    structuredTone: "warn" as const,
    zcRevenue: "$412K",
  },
  {
    partner: "Partner 1",
    score: "80",
    citations: "1.2M",
    assistRate: "18%",
    structured: "⚠ Partial",
    structuredTone: "warn" as const,
    zcRevenue: "$284K",
  },
  {
    partner: "Partner 50",
    score: "70",
    citations: "840K",
    assistRate: "14%",
    structured: "✗ Not optimised",
    structuredTone: "bad" as const,
    zcRevenue: "$156K",
  },
];

/* ─── Halo Effect & Organic Lift ─── */

export const haloStats = [
  { label: "Organic Traffic Lift", value: "+23%", delta: "↑ vs pre-campaign baseline" },
  { label: "Branded Search Uplift", value: "$1.2M", delta: "↑ +18% vs last period" },
  { label: "Halo Attributed Revenue", value: "$3.1M", delta: "↑ +12% vs last period" },
  { label: "Avg Creator → Organic Lag", value: "4.2 days", delta: "↓ −3.0 days vs last period" },
] as const;

const HALO_POSTS = [
  5, 8, 12, 6, 4, 3, 14, 18, 22, 16, 8, 5, 3, 7, 12, 18, 24, 20, 14, 8, 6, 4, 9, 15, 22, 18, 12, 8, 6, 4,
  10,
];
const HALO_BSEARCH = [
  100, 102, 104, 108, 112, 110, 108, 116, 124, 132, 138, 136, 130, 128, 130, 134, 140, 148, 154, 150,
  144, 140, 138, 136, 140, 148, 156, 152, 146, 142, 144,
];

export const haloMainSeries = Array.from({ length: 31 }, (_, i) => ({
  day: `Jan ${i + 1}`,
  posts: HALO_POSTS[i],
  brandedSearch: HALO_BSEARCH[i],
  baseline: 100,
}));

export const haloTier = [
  { tier: "Nano 1K–10K", lift: 8 },
  { tier: "Micro 10K–100K", lift: 18 },
  { tier: "Macro 100K–1M", lift: 24 },
  { tier: "Mega 1M+", lift: 31 },
];

export const haloAttrShift = [
  { period: "Before Campaign", Direct: 22, Organic: 35, Paid: 28, Referral: 15 },
  { period: "During Campaign", Direct: 28, Organic: 41, Paid: 18, Referral: 13 },
];

export const haloCampaignRows = [
  {
    campaign: "Spring Launch",
    posts: "89",
    organic: "+31%",
    branded: "+24%",
    direct: "+18%",
    lag: "3.8 days",
    revenue: "$1.2M",
  },
  {
    campaign: "Valentine's Day",
    posts: "44",
    organic: "+19%",
    branded: "+15%",
    direct: "+11%",
    lag: "4.1 days",
    revenue: "$620K",
  },
  {
    campaign: "Always On",
    posts: "198",
    organic: "+23%",
    branded: "+18%",
    direct: "+9%",
    lag: "5.2 days",
    revenue: "$1.28M",
  },
];

/* ─── Total Value Score ─── */

export const scoreComposition = [
  { pillar: "Conversion", pts: 276 },
  { pillar: "Brand Value", pts: 222 },
  { pillar: "AI / Zero-Click", pts: 108 },
  { pillar: "Halo Lift", pts: 82 },
  { pillar: "Community", pts: 85 },
  { pillar: "Multi-Touch", pts: 74 },
];

export const scoreTrend = [
  { month: "Feb", score: 698 },
  { month: "Mar", score: 712 },
  { month: "Apr", score: 724 },
  { month: "May", score: 738 },
  { month: "Jun", score: 745 },
  { month: "Jul", score: 752 },
  { month: "Aug", score: 768 },
  { month: "Sep", score: 779 },
  { month: "Oct", score: 792 },
  { month: "Nov", score: 808 },
  { month: "Dec", score: 824 },
  { month: "Jan", score: 847 },
];

export const scoreBench = [
  { name: "Adidas (You)", score: 847, highlight: true },
  { name: "Nike", score: 901, highlight: false },
  { name: "Levi's", score: 791, highlight: false },
  { name: "Ind. Avg", score: 724, highlight: false },
  { name: "Puma", score: 668, highlight: false },
  { name: "Under Armour", score: 612, highlight: false },
];

export const scoreComponentRows: {
  kind: "group" | "row";
  pillar?: string;
  component?: string;
  raw?: string;
  score?: string;
  vsBench?: string;
  trend?: string;
  tone?: "up" | "dn" | "neu";
}[] = [
  { kind: "group", pillar: "Conversion (300 pts max)" },
  {
    kind: "row",
    pillar: "Revenue",
    component: "Total Attributed Revenue",
    raw: "$25.36M",
    score: "187 pts",
    vsBench: "+12%",
    trend: "↑",
    tone: "up",
  },
  {
    kind: "row",
    pillar: "ROAS",
    component: "Return on Ad Spend",
    raw: "458%",
    score: "89 pts",
    vsBench: "+5%",
    trend: "↑",
    tone: "up",
  },
  { kind: "group", pillar: "Brand Value (300 pts max)" },
  {
    kind: "row",
    pillar: "Exposure",
    component: "Impressions × Quality Weight",
    raw: "11.3M",
    score: "124 pts",
    vsBench: "+8%",
    trend: "↑",
    tone: "up",
  },
  {
    kind: "row",
    pillar: "Attention",
    component: "Engagement Quality Score",
    raw: "88/100",
    score: "98 pts",
    vsBench: "+3%",
    trend: "↑",
    tone: "up",
  },
  { kind: "group", pillar: "Influence (400 pts max)" },
  {
    kind: "row",
    pillar: "AI / Zero-Click",
    component: "AI Visibility Index",
    raw: "68/100",
    score: "108 pts",
    vsBench: "+22%",
    trend: "↑",
    tone: "up",
  },
  {
    kind: "row",
    pillar: "Halo Lift",
    component: "Organic Traffic Lift (attributed)",
    raw: "+23%",
    score: "82 pts",
    vsBench: "+11%",
    trend: "↑",
    tone: "up",
  },
  {
    kind: "row",
    pillar: "Multi-Touch",
    component: "Assisted Conversion Count",
    raw: "4,892",
    score: "74 pts",
    vsBench: "0%",
    trend: "→",
    tone: "neu",
  },
  {
    kind: "row",
    pillar: "Community",
    component: "Follower Growth + Authenticity",
    raw: "10.2%",
    score: "85 pts",
    vsBench: "−2%",
    trend: "↓",
    tone: "dn",
  },
];

/* ─── Brand Consensus ─── */

export const consensusStats = [
  { label: "Brand Consensus Score", value: "82 /100", delta: "↑ +5 pts vs last period" },
  { label: "Surfaces Monitored", value: "9", delta: "5 AI · 4 Authority sources" },
  { label: "Semantic Drift Alerts", value: "3", delta: "2 critical · 1 warning" },
  { label: "Message Consistency", value: "91%", delta: "↑ +4% vs last period" },
] as const;

export const consensusRadar = [
  { surface: "ChatGPT", Adidas: 84, industry: 71 },
  { surface: "Gemini", Adidas: 88, industry: 74 },
  { surface: "Perplexity", Adidas: 78, industry: 68 },
  { surface: "Google SGE", Adidas: 80, industry: 72 },
  { surface: "Claude", Adidas: 89, industry: 66 },
  { surface: "Wikipedia", Adidas: 94, industry: 80 },
  { surface: "G2", Adidas: 88, industry: 74 },
  { surface: "LinkedIn", Adidas: 79, industry: 70 },
];

export const authoritySources = [
  { name: "Wikipedia", score: 94, tone: "good" as const },
  { name: "G2 / Review Sites", score: 88, tone: "good" as const },
  { name: "LinkedIn Company", score: 79, tone: "good" as const },
  { name: "Industry Press", score: 73, tone: "warn" as const },
  { name: "Reddit Communities", score: 61, tone: "warn" as const },
  { name: "YouTube (Organic)", score: 58, tone: "warn" as const },
  { name: "Quora / Forums", score: 44, tone: "bad" as const },
  { name: "Podcast Mentions", score: 37, tone: "bad" as const },
];

export const driftAlerts = [
  {
    title: "Perplexity: Product Category Misclassification",
    severity: "Critical" as const,
    date: "Jan 12, 2026",
    body: 'Perplexity is classifying Adidas as a "luxury sportswear" brand in 34% of product queries, diverging from your "performance athletic" positioning. Likely source: 3 high-authority fashion blog articles published Dec 2025. Recommended: Engage those publications with updated brand briefs.',
  },
  {
    title: "ChatGPT: Price Anchor Drift",
    severity: "Critical" as const,
    date: "Jan 9, 2026",
    body: 'ChatGPT cites an average price point 18% higher than current retail in "affordable running shoes" queries. Source: a stale price comparison article that has since been updated. Recommended: Request re-indexing of updated article.',
  },
  {
    title: "Google SGE: Sustainability Claims Gap",
    severity: "Warning" as const,
    date: "Jan 7, 2026",
    body: "Google SGE omits 2025 sustainability initiatives in brand summaries. Wikipedia has not been updated with the latest ESG report data. Recommended: Update Wikipedia entity with 2025 report citations.",
  },
];

export const messageConsistencyRows = [
  {
    surface: "ChatGPT",
    performance: "✓ 94%",
    sustainability: "✓ 87%",
    price: "✗ 64%",
    innovation: "✓ 91%",
    overall: "84/100",
    priceBad: true,
  },
  {
    surface: "Gemini",
    performance: "✓ 91%",
    sustainability: "✓ 89%",
    price: "✓ 82%",
    innovation: "✓ 88%",
    overall: "88/100",
    priceBad: false,
  },
  {
    surface: "Perplexity",
    performance: "✗ 66%",
    sustainability: "✓ 83%",
    price: "✓ 79%",
    innovation: "✓ 85%",
    overall: "78/100",
    priceBad: false,
    perfBad: true,
  },
  {
    surface: "Google SGE",
    performance: "✓ 90%",
    sustainability: "✗ 58%",
    price: "✓ 84%",
    innovation: "✓ 87%",
    overall: "80/100",
    priceBad: false,
    sustBad: true,
  },
  {
    surface: "Claude",
    performance: "✓ 88%",
    sustainability: "✓ 91%",
    price: "✓ 86%",
    innovation: "✓ 90%",
    overall: "89/100",
    priceBad: false,
  },
];

/* ─── Influence Weights ─── */

export const weightDefaults = { conv: 35, brand: 30, ai: 20, mt: 15 };

export const weightPresets = {
  balanced: { conv: 35, brand: 30, ai: 20, mt: 15, label: "Balanced", detail: "35% conv · 30% brand · 20% AI · 15% assist" },
  conversion: {
    conv: 60,
    brand: 20,
    ai: 10,
    mt: 10,
    label: "Conversion-First",
    detail: "60% conv · 20% brand · 10% AI · 10% assist",
  },
  brand: {
    conv: 20,
    brand: 50,
    ai: 20,
    mt: 10,
    label: "Brand-First",
    detail: "20% conv · 50% brand · 20% AI · 10% assist",
  },
  ai: {
    conv: 20,
    brand: 20,
    ai: 45,
    mt: 15,
    label: "AI-Era Forward",
    detail: "20% conv · 20% brand · 45% AI · 15% assist",
  },
} as const;

export const weightPartnerScores = [
  { id: "p30", partner: "Partner 30", c: 62, b: 88, a: 98, m: 74, baseline: 1 },
  { id: "p40", partner: "Partner 40", c: 91, b: 74, a: 94, m: 82, baseline: 2 },
  { id: "p20", partner: "Partner 20", c: 78, b: 82, a: 84, m: 68, baseline: 3 },
  { id: "p1", partner: "Partner 1", c: 88, b: 71, a: 80, m: 76, baseline: 4 },
  { id: "p50", partner: "Partner 50", c: 82, b: 68, a: 70, m: 72, baseline: 5 },
];

export const weightComps = { c: 276, b: 222, a: 108, m: 82 };
export const weightBaseVal = { c: 35, b: 30, a: 20, m: 15 };

export function computeAdjustedScore(w: { conv: number; brand: number; ai: number; mt: number }) {
  const tot = w.conv + w.brand + w.ai + w.mt;
  const wf = tot > 0 ? 100 / tot : 1;
  let adj = 0;
  const pairs: [keyof typeof weightComps, number][] = [
    ["c", w.conv],
    ["b", w.brand],
    ["a", w.ai],
    ["m", w.mt],
  ];
  for (const [k, raw] of pairs) {
    const nw = (raw * wf) / 100;
    const ow = weightBaseVal[k] / 100;
    adj += weightComps[k] * (nw / (ow || 0.01));
  }
  const total847 = 276 + 222 + 108 + 82;
  return Math.round(Math.min(1000, Math.max(200, (adj * 847) / total847)));
}

export function rankPartners(w: { conv: number; brand: number; ai: number; mt: number }) {
  return [...weightPartnerScores]
    .map((p) => ({
      ...p,
      score: p.c * w.conv + p.b * w.brand + p.a * w.ai + p.m * w.mt,
    }))
    .sort((x, y) => y.score - x.score)
    .map((p, i) => ({
      ...p,
      adjustedRank: i + 1,
      change: p.baseline - (i + 1),
    }));
}

/* ─── Content Intelligence ─── */

export const contentStats = [
  { label: "Total Content Published", value: "1,847", delta: "↑ +14% vs last period" },
  { label: "AI-Indexed Content Rate", value: "62%", delta: "↑ +8pp vs last period" },
  { label: "Content ZC Revenue (Est.)", value: "$3.8M", delta: "↑ +19% vs last period" },
  { label: "Avg Content AI Score", value: "74 /100", delta: "↑ +6 pts vs last period" },
] as const;

export const contentTimeline = [
  { week: "Jan 1", Instagram: 58, YouTube: 12, Blog: 6 },
  { week: "Jan 8", Instagram: 72, YouTube: 18, Blog: 8 },
  { week: "Jan 15", Instagram: 88, YouTube: 22, Blog: 11 },
  { week: "Jan 22", Instagram: 94, YouTube: 24, Blog: 12 },
  { week: "Jan 29", Instagram: 62, YouTube: 14, Blog: 7 },
];

export const igDonut = [
  { name: "Reels (58%)", value: 58 },
  { name: "Carousels (28%)", value: 28 },
  { name: "Static (14%)", value: 14 },
];

export const igCiteRate = [
  { format: "Reels", rate: 72 },
  { format: "Carousels", rate: 54 },
  { format: "Static Posts", rate: 31 },
];

export const ytVideoTypes = [
  { type: "Long-form Review", score: 82 },
  { type: "How-to / Tutorial", score: 78 },
  { type: "Unboxing", score: 67 },
  { type: "Shorts", score: 41 },
];

export const blogIndexability = [
  { category: "Comparison Guides", score: 94 },
  { category: "Product Reviews", score: 88 },
  { category: "News / Announcements", score: 71 },
  { category: "Lifestyle Content", score: 52 },
];

export const blogVolume = [
  { category: "Lifestyle", count: 45 },
  { category: "Product Reviews", count: 38 },
  { category: "Comparison Guides", count: 22 },
  { category: "News", count: 17 },
];

export const contentPosts = [
  {
    title: "Adidas Ultraboost 26: Full Performance Review",
    published: "Jan 24, 2026",
    platform: "YouTube",
    creator: "Jessica Neistadt",
    reach: "142.5K",
    aiScore: "89/100",
    statuses: ["Cited by AI", "Indexed", "Transcribed"],
    value: "$24,800",
  },
  {
    title: "My Ultimate Summer Sneaker Haul! ☀️👟",
    published: "Jan 20, 2026",
    platform: "Instagram",
    creator: "Chloe Wen",
    reach: "89.2K",
    aiScore: "76/100",
    statuses: ["Cited by AI", "Indexed"],
    value: "$12,400",
  },
  {
    title: "Why the Adidas Samba is Still the #1 Shoe in 2026",
    published: "Jan 18, 2026",
    platform: "Blog",
    creator: "Sneakerhead Daily",
    reach: "34.1K",
    aiScore: "92/100",
    statuses: ["Cited by AI", "Indexed", "Featured"],
    value: "$8,900",
  },
  {
    title: "5 Ways to Style Adidas Wales Bonner Sambas",
    published: "Jan 15, 2026",
    platform: "Instagram",
    creator: "StyleBySam",
    reach: "62.8K",
    aiScore: "45/100",
    statuses: ["Indexed"],
    value: "—",
  },
  {
    title: "Adidas Adizero Pro 3 Unboxing and First Run!",
    published: "Jan 12, 2026",
    platform: "YouTube",
    creator: "Running Insight",
    reach: "118.4K",
    aiScore: "82/100",
    statuses: ["Cited by AI", "Indexed", "Transcribed"],
    value: "$18,200",
  },
];
