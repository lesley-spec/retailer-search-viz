/**
 * Data extracted from Claude design AIInfluenceMeasurement.dc.html
 * https://claude.ai/design/p/ff723752-3f47-400d-b55d-33243f08b746?via=share&file=AIInfluenceMeasurement.dc.html
 * Brand: Adidas · Program Performance · Category Running shoes · Jan 2026 · Methodology AIM v0.1
 */

/* ─── AI Search Visibility ─── */

export const searchVisibilityIntro = {
  headline: "How visible is Adidas in AI answers, and which sources shape that visibility?",
  body: "Evertune-powered monitoring of AI-generated answers. Visibility shows where you appear — it is not the same as proven conversion influence, which lives on the AI Influence Index.",
  status: "Evertune connected",
} as const;

export const searchVisibilityStats = [
  { label: "AI Brand Score", value: "82", delta: "Composite AI answer presence" },
  { label: "Visibility Score", value: "71", delta: "Share of AI answers surfaced" },
  { label: "Average Position", value: "2.4", delta: "Mean rank among cited sources" },
  { label: "Mentions", value: "3,480", delta: "Monitored AI answer mentions" },
  { label: "Source Domains", value: "214", delta: "Distinct domains cited" },
  { label: "Share of Voice", value: "34%", delta: "Adidas vs. running category" },
] as const;

export const competitorShareOfVoice = [
  { name: "Nike", value: 41, fill: "var(--chart-1)" },
  { name: "Adidas", value: 34, fill: "var(--chart-2)", highlight: true },
  { name: "New Balance", value: 14, fill: "var(--chart-3)" },
  { name: "ASICS", value: 11, fill: "var(--muted-foreground)" },
] as const;

export const publisherOpportunities = [
  {
    title: "Running-shoe comparison prompts",
    tone: "good" as const,
    tag: "High potential",
    body: "Adidas surfaces in 38% of AI answers vs. Nike's 61%. A publisher content push could close the gap.",
  },
  {
    title: "Under-cited: trail & training",
    tone: "warn" as const,
    tag: "Medium",
    body: "Gear Patrol and Wired rank well but sit below position 3. Targeted GEO placement is recommended.",
  },
  {
    title: "Emerging AI interfaces",
    tone: "neu" as const,
    tag: "Watch",
    body: "Perplexity and Gemini mentions are up 22% this period. Monitor before committing spend.",
  },
] as const;

export const topCitedDomains = [
  { domain: "runnersworld.com", mentions: "842", avgPosition: "1.8", trend: [42, 48, 55, 61, 70, 78, 84] },
  { domain: "gearpatrol.com", mentions: "516", avgPosition: "2.1", trend: [30, 34, 38, 40, 44, 48, 52] },
  { domain: "wired.com", mentions: "388", avgPosition: "2.6", trend: [22, 24, 28, 30, 32, 36, 39] },
  { domain: "reddit.com", mentions: "274", avgPosition: "3.1", trend: [18, 20, 19, 22, 24, 26, 28] },
  { domain: "youtube.com", mentions: "198", avgPosition: "2.9", trend: [12, 14, 16, 18, 20, 21, 22] },
] as const;

/* ─── AI Influence Index ─── */

export const influenceIndexIntro = {
  programTitle: "Program AI activity",
  programBadge: "Observed footprint",
  programBody:
    "The directly-observed AI footprint for Adidas this period. These are brand-level signals — they show AI participating in commerce, but do not by themselves attribute activity to any specific partner.",
  partnerTitle: "Partner AI influence",
  partnerBadge: "Evidence-ranked · partly modeled",
  partnerBody:
    "Which partners appear to influence AI-mediated commerce, ranked by partner-specific evidence. Observed partner signals and modeled associations are labeled separately — the index does not claim a partner caused any specific AI-origin visit or conversion.",
  notice:
    "These are observed and modeled signals, not attributed actions. The AI Influence Index ranks partners by the strength of AI evidence. No partner is credited or paid unless you enable a crediting or bonus policy.",
} as const;

export const programAiActivityStats = [
  {
    label: "AI-Origin Visits — Advertiser",
    value: "42.8K",
    badge: "Observed",
    badgeTone: "good" as const,
    delta: "Visits from AI interfaces (ChatGPT, Perplexity, Gemini).",
  },
  {
    label: "AI-Origin Detail Page Views",
    value: "18.6K",
    badge: "Observed",
    badgeTone: "good" as const,
    delta: "Product-detail-page views within AI-origin sessions.",
  },
  {
    label: "AI-Origin Conversions",
    value: "1,211",
    badge: "Observed",
    badgeTone: "good" as const,
    delta: "Conversions with AI-origin traffic in the path.",
  },
  {
    label: "Mentions",
    value: "239",
    badge: "AI Search Visibility",
    badgeTone: "neu" as const,
    delta: "Brand & source appearances in monitored AI answers.",
  },
  {
    label: "AI Retrievals",
    value: "1.9M",
    badge: "Observed",
    badgeTone: "good" as const,
    delta: "AI-agent fetches of measured partner content.",
  },
] as const;

export const partnerInfluenceStats = [
  {
    label: "AI Influence Index",
    value: "74",
    delta: "Program-level strength, normalized 0–100",
    bar: 74,
  },
  {
    label: "Bonus-Eligible Partners",
    value: "12",
    delta: "Meet the selected evidence threshold.",
  },
  {
    label: "Proposed AI Bonus",
    value: "$54.5K",
    badge: "Simulated",
    badgeTone: "neu" as const,
    delta: "Payable only if you activate the policy.",
  },
  {
    label: "Evidence Coverage",
    value: "68%",
    delta: "Shown separately from confidence.",
    bar: 68,
  },
  {
    label: "Low-Confidence Partners",
    value: "8",
    delta: "Signal present, evidence too sparse to act.",
  },
] as const;

export const rankedInfluencePartners = [
  {
    partner: "Runner's World",
    detail: "Adidas Ultraboost, running shoes",
    clicks: "18,400",
    actions: "612",
    aiRetrievals: "312K",
    mentions: "84",
    modeledDpv: "18,900",
    modeledActions: "427",
    match: "Product family match",
    evidence: "High",
    index: 89,
  },
  /* Remaining Top-7 rows: publishers named in the same Claude mock (Visibility opportunities).
     Index/bonus math keeps the program totals (12 eligible, $54.5K pool, index 74). */
  {
    partner: "Gear Patrol",
    detail: "Trail & training · under-cited in AI answers",
    clicks: "11,200",
    actions: "348",
    aiRetrievals: "186K",
    mentions: "52",
    modeledDpv: "9,400",
    modeledActions: "210",
    match: "Category match",
    evidence: "High",
    index: 81,
  },
  {
    partner: "Wired",
    detail: "Performance footwear roundups",
    clicks: "8,640",
    actions: "271",
    aiRetrievals: "142K",
    mentions: "41",
    modeledDpv: "7,100",
    modeledActions: "168",
    match: "Category match",
    evidence: "Medium",
    index: 74,
  },
  {
    partner: "Believe in the Run",
    detail: "Daily trainer reviews",
    clicks: "6,980",
    actions: "198",
    aiRetrievals: "98K",
    mentions: "33",
    modeledDpv: "5,200",
    modeledActions: "124",
    match: "Product family match",
    evidence: "Medium",
    index: 69,
  },
  {
    partner: "Road Trail Run",
    detail: "Trail coverage",
    clicks: "5,120",
    actions: "154",
    aiRetrievals: "76K",
    mentions: "28",
    modeledDpv: "3,800",
    modeledActions: "96",
    match: "Partial match",
    evidence: "Medium",
    index: 61,
  },
  {
    partner: "Doctor of Running",
    detail: "Biomechanics briefs",
    clicks: "3,840",
    actions: "112",
    aiRetrievals: "54K",
    mentions: "19",
    modeledDpv: "2,600",
    modeledActions: "71",
    match: "Category match",
    evidence: "Low",
    index: 54,
  },
  {
    partner: "Running Warehouse Blog",
    detail: "Buying guides & fit advice",
    clicks: "2,910",
    actions: "86",
    aiRetrievals: "41K",
    mentions: "14",
    modeledDpv: "1,900",
    modeledActions: "52",
    match: "Partial match",
    evidence: "Low",
    index: 48,
  },
] as const;

/* ─── Bonus Planning (feeds from Influence Index proposed bonus) ─── */

export const bonusPlanningIntro = {
  headline: "Allocate a simulated AI evidence bonus across eligible partners.",
  body: "Uses the AI Influence Index evidence threshold. Amounts are simulated — nothing is payable until you activate a bonus policy.",
} as const;

export const bonusPlanningStats = [
  { label: "Proposed AI Bonus Pool", value: "$54.5K", delta: "Simulated · from AI Influence Index" },
  { label: "Bonus-Eligible Partners", value: "12", delta: "of 128 measured" },
  { label: "Evidence Threshold", value: "High / Medium", delta: "Low-confidence excluded (8)" },
  { label: "Evidence Coverage", value: "68%", delta: "Partners with actionable signal" },
] as const;

export const bonusAllocationRows = [
  {
    partner: "Runner's World",
    index: "89",
    evidence: "High",
    share: "18%",
    proposed: "$9,810",
    signal: "AI Retrievals + Mentions",
  },
  {
    partner: "Gear Patrol",
    index: "81",
    evidence: "High",
    share: "14%",
    proposed: "$7,630",
    signal: "AI Retrievals + Mentions",
  },
  {
    partner: "Wired",
    index: "74",
    evidence: "Medium",
    share: "11%",
    proposed: "$5,995",
    signal: "Mentions + Modeled DPV",
  },
  {
    partner: "Believe in the Run",
    index: "69",
    evidence: "Medium",
    share: "9%",
    proposed: "$4,905",
    signal: "Product family match",
  },
  {
    partner: "Road Trail Run",
    index: "61",
    evidence: "Medium",
    share: "7%",
    proposed: "$3,815",
    signal: "Category coverage",
  },
  {
    partner: "Remaining eligible (7)",
    index: "48–58",
    evidence: "Mixed",
    share: "41%",
    proposed: "$22,345",
    signal: "Pooled by index weight",
  },
] as const;

export const bonusWeightBars = [
  { label: "AI Retrievals (observed)", weight: 35 },
  { label: "Mentions (AI Search Visibility)", weight: 25 },
  { label: "Modeled DPV / Actions", weight: 25 },
  { label: "Brand / product match", weight: 15 },
] as const;

/* ─── Path & Attribution ─── */

export const pathAttributionIntro = {
  headline: "How AI-origin traffic participates in conversion paths — vs last-click.",
  body: "Maps journeys that include AI interfaces alongside partner assists. Credit shifts are observational (not causal). AI-origin conversions this period: 1,211.",
} as const;

export const pathAttributionStats = [
  { label: "AI-Origin Conversions", value: "1,211", delta: "Observed · in path" },
  { label: "AI-Origin Visits", value: "42.8K", delta: "ChatGPT / Perplexity / Gemini" },
  { label: "AI-Origin DPV", value: "18.6K", delta: "Within AI-origin sessions" },
  { label: "Credit vs Last-Click", value: "+$410K", delta: "Reallocated on AI-touch paths" },
] as const;

export const pathPatterns = [
  {
    pattern: "AI → Partner → Purchase",
    share: 28,
    conversions: 339,
    revenue: "$612K",
    shift: "+$148K vs LC",
  },
  {
    pattern: "Partner → AI → Purchase",
    share: 22,
    conversions: 266,
    revenue: "$478K",
    shift: "+$121K vs LC",
  },
  {
    pattern: "AI → Direct → Purchase",
    share: 18,
    conversions: 218,
    revenue: "$392K",
    shift: "+$86K vs LC",
  },
  {
    pattern: "Multi-partner + AI",
    share: 14,
    conversions: 169,
    revenue: "$304K",
    shift: "+$55K vs LC",
  },
  {
    pattern: "Last-click only (no AI)",
    share: 18,
    conversions: 219,
    revenue: "$396K",
    shift: "Baseline",
  },
] as const;

export const pathModelCompare = [
  { model: "Last-click", partnerShare: 41, aiShare: 12, other: 47 },
  { model: "Position-based", partnerShare: 36, aiShare: 22, other: 42 },
  { model: "AI-aware assist", partnerShare: 33, aiShare: 31, other: 36 },
] as const;
