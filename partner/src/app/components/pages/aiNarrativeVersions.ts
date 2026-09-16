export type ReportKpi = { label: string; value: string; delta: string; up?: boolean };

export type ReportBrand = {
  name: string;
  type: string;
  clicks: string;
  actions: number;
  earnings: string;
  cr: string;
  epc: string;
  good: boolean;
  /** Share of portfolio earnings, 0–100 */
  share: number;
  contactName: string;
  contactRole: string;
  contactEmail: string;
};

export type TrendPoint = {
  day: string;
  impressions: number;
  clicks: number;
  earnings: number;
};

export type OutreachAction = {
  brand: string;
  contactName: string;
  contactRole: string;
  priority: "high" | "medium" | "low";
  reason: string;
  action: string;
  channel: "Email" | "Meeting" | "In-app message";
};

export type ReportContent = {
  takeawayTitle: string;
  takeaway: string;
  takeawayBody: string;
  kpis: ReportKpi[];
  exposureHeadline: string;
  attentionHeadline: string;
  conversionHeadline: string;
  conversionBody: string;
  recommendations: string[];
  brands: ReportBrand[];
  trend: TrendPoint[];
  outreach: OutreachAction[];
  /** Kept for skeleton / legacy density; charts prefer `trend` */
  impressionBars: number[];
  clickBars: number[];
};

export type PromptVersion = {
  id: string;
  label: string;
  timestamp: string;
  prompt: string;
  markdown: string;
  report: ReportContent;
};

const TREND_GROWTH: TrendPoint[] = [
  { day: "May 1", impressions: 42, clicks: 18, earnings: 210 },
  { day: "May 4", impressions: 48, clicks: 22, earnings: 245 },
  { day: "May 7", impressions: 45, clicks: 20, earnings: 230 },
  { day: "May 10", impressions: 55, clicks: 28, earnings: 290 },
  { day: "May 13", impressions: 62, clicks: 34, earnings: 340 },
  { day: "May 16", impressions: 70, clicks: 40, earnings: 390 },
  { day: "May 19", impressions: 82, clicks: 52, earnings: 470 },
  { day: "May 22", impressions: 90, clicks: 60, earnings: 520 },
  { day: "May 25", impressions: 98, clicks: 68, earnings: 580 },
  { day: "May 28", impressions: 105, clicks: 74, earnings: 640 },
];

const TREND_FLAT: TrendPoint[] = [
  { day: "May 1", impressions: 88, clicks: 58, earnings: 410 },
  { day: "May 4", impressions: 84, clicks: 54, earnings: 390 },
  { day: "May 7", impressions: 80, clicks: 50, earnings: 370 },
  { day: "May 10", impressions: 72, clicks: 44, earnings: 340 },
  { day: "May 13", impressions: 68, clicks: 40, earnings: 320 },
  { day: "May 16", impressions: 65, clicks: 38, earnings: 310 },
  { day: "May 19", impressions: 66, clicks: 39, earnings: 315 },
  { day: "May 22", impressions: 70, clicks: 42, earnings: 335 },
  { day: "May 25", impressions: 72, clicks: 44, earnings: 345 },
  { day: "May 28", impressions: 74, clicks: 45, earnings: 350 },
];

const TREND_RECOVERY: TrendPoint[] = [
  { day: "May 1", impressions: 95, clicks: 70, earnings: 520 },
  { day: "May 4", impressions: 72, clicks: 50, earnings: 380 },
  { day: "May 7", impressions: 48, clicks: 32, earnings: 260 },
  { day: "May 10", impressions: 40, clicks: 26, earnings: 220 },
  { day: "May 13", impressions: 45, clicks: 30, earnings: 250 },
  { day: "May 16", impressions: 58, clicks: 40, earnings: 320 },
  { day: "May 19", impressions: 72, clicks: 52, earnings: 410 },
  { day: "May 22", impressions: 85, clicks: 62, earnings: 490 },
  { day: "May 25", impressions: 96, clicks: 72, earnings: 560 },
  { day: "May 28", impressions: 108, clicks: 80, earnings: 620 },
];

const STORY_PROMPT = `Write a Brand Wrap report in markdown for a partner reviewing their brand programs. Tell it like a story — start with the big takeaway, then walk through the numbers.

Open with how your brands performed this period. Show KPIs (active brands, actions, action earnings, earnings, AOV). Use earnings language — never "revenue" (this is a partner view).

Include trend charts (impressions + clicks + earnings) and a brand mix view. Break down performance by brand with who to contact and what to ask for.

End with outreach actions naming the brand contact and the ask.`;

const STRUCTURED_PROMPT = `Generate a **Brand Wrap** for a partner. Use **Earnings** (not revenue). Include KPI scorecard, trend analysis, brand mix, EPC comparison, and a "Who to reach out to" section with contact + recommended ask.`;

const EFFICIENCY_PROMPT = `Write a Brand Wrap focused on earnings efficiency and CPA. Use Earnings terminology. Name which brand contacts to pause or scale.`;

const MIX_PROMPT = `Write a Brand Wrap about brand mix concentration. Use Earnings share. Flag who to contact to diversify.`;

const RECOVERY_PROMPT = `Write a Brand Wrap recovery narrative. Use Earnings. Name brand contacts to lock in the rebound.`;

export const PROMPT_VERSIONS: PromptVersion[] = [
  {
    id: "v1",
    label: "Version 1",
    timestamp: "Sep 4, 2026 8:56 AM",
    prompt: STORY_PROMPT,
    markdown: `## Executive summary
Actions across brands rose 11% and AOV rose 11% — better brand mix, not just more traffic. Earnings grew 5% while action earnings grew only 4%.

## Who to reach out to
1. **Jordan Lee (adidas ACM)** — scale Campaign 1; ask for exclusive creative.
2. **Priya Shah (Nike ACM)** — lock premium SKU brief before next flight.
3. **Marcus Chen (Amex)** — pause BNPL until EPC clears $0.55.`,
    report: {
      takeawayTitle: "KEY TAKEAWAY",
      takeaway:
        "Actions across brands rose 11% and AOV rose 11% together — this is a better-aligned brand mix, not just more traffic.",
      takeawayBody:
        "Your earnings grew 5% while action earnings grew only 4%. Efficiency held while conversion quality improved.",
      kpis: [
        { label: "Brands", value: "24", delta: "+11%" },
        { label: "Actions", value: "61", delta: "+11%" },
        { label: "Action Earnings", value: "$4,561.03", delta: "+4%" },
        { label: "Earnings", value: "$47,118.12", delta: "+5%" },
        { label: "AOV", value: "$772.43", delta: "+11%" },
      ],
      exposureHeadline: "Impressions and earnings compounded after May 18 — momentum, not a one-day spike.",
      attentionHeadline: "adidas and Nike drive 54% of earnings. Amex is the clear outreach priority to fix.",
      conversionHeadline: "Same action volume, higher AOV — protect the mix and reach out where EPC is green.",
      conversionBody:
        "Growth concentrates in adidas Campaign 1 and Nike premium SKUs. Reach out to scale winners; pause Amex BNPL until quality recovers.",
      recommendations: [
        "Email Jordan Lee (adidas) to request +10% Campaign 1 inventory this week.",
        "Book a 15-min with Priya Shah (Nike) on premium SKU creative.",
        "Message Marcus Chen (Amex) to pause BNPL until EPC > $0.55.",
      ],
      brands: [
        {
          name: "adidas",
          type: "Apparel",
          clicks: "12.4k",
          actions: 14,
          earnings: "$9,210",
          cr: "1.1%",
          epc: "$0.74",
          good: true,
          share: 28,
          contactName: "Jordan Lee",
          contactRole: "Brand ACM",
          contactEmail: "jordan.lee@adidas.example",
        },
        {
          name: "Nike",
          type: "Apparel",
          clicks: "9.8k",
          actions: 11,
          earnings: "$8,040",
          cr: "1.0%",
          epc: "$0.82",
          good: true,
          share: 26,
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          contactEmail: "priya.shah@nike.example",
        },
        {
          name: "SoFi",
          type: "Finance",
          clicks: "6.4k",
          actions: 7,
          earnings: "$6,880",
          cr: "1.2%",
          epc: "$1.07",
          good: true,
          share: 22,
          contactName: "Alex Rivera",
          contactRole: "Partner Manager",
          contactEmail: "alex.rivera@sofi.example",
        },
        {
          name: "Levi's",
          type: "Apparel",
          clicks: "7.1k",
          actions: 8,
          earnings: "$5,120",
          cr: "0.9%",
          epc: "$0.61",
          good: false,
          share: 15,
          contactName: "Sam Ortiz",
          contactRole: "Brand ACM",
          contactEmail: "sam.ortiz@levis.example",
        },
        {
          name: "Amex",
          type: "Finance",
          clicks: "5.2k",
          actions: 4,
          earnings: "$2,910",
          cr: "0.6%",
          epc: "$0.44",
          good: false,
          share: 9,
          contactName: "Marcus Chen",
          contactRole: "Brand ACM",
          contactEmail: "marcus.chen@amex.example",
        },
      ],
      trend: TREND_GROWTH,
      outreach: [
        {
          brand: "adidas",
          contactName: "Jordan Lee",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "Campaign 1 is your top EPC apparel driver (+11% actions).",
          action: "Ask for exclusive Campaign 1 creative + 10% more inventory for the next 2 weeks.",
          channel: "Email",
        },
        {
          brand: "Nike",
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "Premium SKUs lift AOV; share is healthy but creative rotation is stale.",
          action: "Schedule a brief for Ultraboost / Dunk premium assets before next flight.",
          channel: "Meeting",
        },
        {
          brand: "Amex",
          contactName: "Marcus Chen",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "EPC $0.44 and CR 0.6% — dragging portfolio efficiency.",
          action: "Request pause on BNPL placements until EPC clears $0.55; ask for card-acquisition creative instead.",
          channel: "In-app message",
        },
        {
          brand: "Levi's",
          contactName: "Sam Ortiz",
          contactRole: "Brand ACM",
          priority: "medium",
          reason: "Solid volume, soft EPC — coupon mix is diluting AOV.",
          action: "Ask to shift 20% of coupon to full-price denim SKUs.",
          channel: "Email",
        },
      ],
      impressionBars: [28, 32, 30, 35, 38, 42, 48, 55, 62, 70, 78, 86, 90, 94, 98],
      clickBars: [16, 20, 18, 23, 26, 30, 36, 43, 50, 58, 66, 74, 78, 82, 86],
    },
  },
  {
    id: "v2",
    label: "Version 2",
    timestamp: "Sep 5, 2026 8:56 AM",
    prompt: EFFICIENCY_PROMPT,
    markdown: `## Executive summary
Action earnings fell 9% while brand earnings held — CPA improved. Reach out to pause Amex and reallocate to Nike / SoFi.`,
    report: {
      takeawayTitle: "EFFICIENCY TAKEAWAY",
      takeaway: "Action earnings fell 9% while brand earnings held — CPA improved without gutting volume.",
      takeawayBody:
        "Fewer brand programs drove cleaner traffic. Coupon brands trimmed; content-led apparel held share.",
      kpis: [
        { label: "Brands", value: "22", delta: "-8%", up: false },
        { label: "Actions", value: "58", delta: "-5%", up: false },
        { label: "Action Earnings", value: "$4,142.10", delta: "-9%", up: false },
        { label: "Earnings", value: "$46,890.00", delta: "-0.5%", up: false },
        { label: "CPA", value: "$71.41", delta: "-5%", up: false },
      ],
      exposureHeadline: "Impressions flattened after coupon-brand throttle — intentional efficiency, not a demand cliff.",
      attentionHeadline: "Nike and SoFi carry efficiency. Amex still needs an explicit pause conversation.",
      conversionHeadline: "Slightly fewer actions, meaningfully cheaper. Protect the efficient brand book.",
      conversionBody:
        "Coupon units cut 18%. Nike and SoFi offset loss at better CPA — confirm those contacts keep inventory open.",
      recommendations: [
        "Message Marcus Chen (Amex) to keep BNPL paused.",
        "Email Priya Shah (Nike) to take the reallocated 8% budget.",
        "Confirm Alex Rivera (SoFi) CPA ceiling of $75 for next flight.",
      ],
      brands: [
        {
          name: "Nike",
          type: "Apparel",
          clicks: "11.2k",
          actions: 13,
          earnings: "$9,400",
          cr: "1.2%",
          epc: "$0.84",
          good: true,
          share: 30,
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          contactEmail: "priya.shah@nike.example",
        },
        {
          name: "SoFi",
          type: "Finance",
          clicks: "7.0k",
          actions: 9,
          earnings: "$7,210",
          cr: "1.3%",
          epc: "$1.03",
          good: true,
          share: 24,
          contactName: "Alex Rivera",
          contactRole: "Partner Manager",
          contactEmail: "alex.rivera@sofi.example",
        },
        {
          name: "adidas",
          type: "Apparel",
          clicks: "8.1k",
          actions: 10,
          earnings: "$6,100",
          cr: "0.9%",
          epc: "$0.58",
          good: false,
          share: 20,
          contactName: "Jordan Lee",
          contactRole: "Brand ACM",
          contactEmail: "jordan.lee@adidas.example",
        },
        {
          name: "Levi's",
          type: "Apparel",
          clicks: "6.8k",
          actions: 8,
          earnings: "$5,900",
          cr: "1.0%",
          epc: "$0.72",
          good: true,
          share: 18,
          contactName: "Sam Ortiz",
          contactRole: "Brand ACM",
          contactEmail: "sam.ortiz@levis.example",
        },
        {
          name: "Amex",
          type: "Finance",
          clicks: "3.9k",
          actions: 3,
          earnings: "$2,100",
          cr: "0.5%",
          epc: "$0.38",
          good: false,
          share: 8,
          contactName: "Marcus Chen",
          contactRole: "Brand ACM",
          contactEmail: "marcus.chen@amex.example",
        },
      ],
      trend: TREND_FLAT,
      outreach: [
        {
          brand: "Amex",
          contactName: "Marcus Chen",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "EPC $0.38 — worst in book after throttle.",
          action: "Confirm BNPL stays paused; request alternate card-acquisition creative.",
          channel: "In-app message",
        },
        {
          brand: "Nike",
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "Best efficiency recipient for reallocated budget.",
          action: "Offer +8% media from coupon throttle; ask for content calendar.",
          channel: "Email",
        },
        {
          brand: "SoFi",
          contactName: "Alex Rivera",
          contactRole: "Partner Manager",
          priority: "medium",
          reason: "Top EPC finance brand — protect share.",
          action: "Align on $75 CPA ceiling and weekly pacing check.",
          channel: "Meeting",
        },
      ],
      impressionBars: [70, 68, 72, 66, 60, 55, 52, 50, 48, 50, 52, 54, 53, 51, 50],
      clickBars: [58, 56, 60, 54, 48, 44, 40, 38, 36, 38, 40, 42, 41, 39, 38],
    },
  },
  {
    id: "v3",
    label: "Version 3",
    timestamp: "Sep 6, 2026 8:56 AM",
    prompt: MIX_PROMPT,
    markdown: `## Executive summary
Top-3 brands drive 61% of earnings. Reach out to diversify before concentration risk spikes.`,
    report: {
      takeawayTitle: "MIX TAKEAWAY",
      takeaway: "Top-3 brands now drive 61% of earnings — stronger mix, higher concentration risk.",
      takeawayBody:
        "Brand count and actions are up, but AOV dipped as coupon volume scaled. Diversify before the next peak.",
      kpis: [
        { label: "Brands", value: "28", delta: "+17%" },
        { label: "Actions", value: "74", delta: "+21%" },
        { label: "Earnings", value: "$52,440.00", delta: "+11%" },
        { label: "AOV", value: "$709.00", delta: "-8%", up: false },
        { label: "New brands", value: "4", delta: "+2" },
      ],
      exposureHeadline: "Reach broadened across 4 new brand programs; impressions less peaky week to week.",
      attentionHeadline: "SoFi alone is 28% of earnings — talk to Alex before share climbs further.",
      conversionHeadline: "More actions at lower AOV. Volume winning; basket quality needs brand outreach.",
      conversionBody:
        "SoFi concentration is the risk. Nike/adidas are healthy second tier — brief them on premium SKUs to rebalance.",
      recommendations: [
        "Call Alex Rivera (SoFi) to soft-cap share at 30%.",
        "Email Priya Shah + Jordan Lee for premium SKU briefs.",
        "Ask Sam Ortiz (Levi's) for full-price denim test.",
      ],
      brands: [
        {
          name: "SoFi",
          type: "Finance",
          clicks: "14.2k",
          actions: 18,
          earnings: "$14,680",
          cr: "1.3%",
          epc: "$1.03",
          good: true,
          share: 28,
          contactName: "Alex Rivera",
          contactRole: "Partner Manager",
          contactEmail: "alex.rivera@sofi.example",
        },
        {
          name: "Nike",
          type: "Apparel",
          clicks: "10.1k",
          actions: 14,
          earnings: "$9,820",
          cr: "1.1%",
          epc: "$0.97",
          good: true,
          share: 19,
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          contactEmail: "priya.shah@nike.example",
        },
        {
          name: "adidas",
          type: "Apparel",
          clicks: "9.4k",
          actions: 12,
          earnings: "$7,540",
          cr: "1.0%",
          epc: "$0.80",
          good: true,
          share: 14,
          contactName: "Jordan Lee",
          contactRole: "Brand ACM",
          contactEmail: "jordan.lee@adidas.example",
        },
        {
          name: "Puma",
          type: "Apparel",
          clicks: "11.0k",
          actions: 16,
          earnings: "$6,900",
          cr: "0.8%",
          epc: "$0.63",
          good: false,
          share: 13,
          contactName: "Chris Park",
          contactRole: "Brand ACM",
          contactEmail: "chris.park@puma.example",
        },
        {
          name: "Levi's",
          type: "Apparel",
          clicks: "4.2k",
          actions: 6,
          earnings: "$4,110",
          cr: "1.4%",
          epc: "$0.98",
          good: true,
          share: 8,
          contactName: "Sam Ortiz",
          contactRole: "Brand ACM",
          contactEmail: "sam.ortiz@levis.example",
        },
      ],
      trend: TREND_GROWTH,
      outreach: [
        {
          brand: "SoFi",
          contactName: "Alex Rivera",
          contactRole: "Partner Manager",
          priority: "high",
          reason: "28% earnings share — concentration risk.",
          action: "Agree a soft 30% share cap and co-plan pacing for next peak.",
          channel: "Meeting",
        },
        {
          brand: "Nike",
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "Need premium SKUs to lift AOV and diversify mix.",
          action: "Request Dunk / Jordan premium assets for a 7-day test.",
          channel: "Email",
        },
        {
          brand: "Puma",
          contactName: "Chris Park",
          contactRole: "Brand ACM",
          priority: "medium",
          reason: "High volume, soft EPC — coupon heavy.",
          action: "Ask to swap 25% coupon creatives for full-price RS-X.",
          channel: "Email",
        },
      ],
      impressionBars: [40, 45, 42, 50, 55, 52, 60, 58, 65, 70, 68, 75, 80, 78, 82],
      clickBars: [30, 34, 32, 38, 42, 40, 48, 46, 52, 56, 54, 60, 64, 62, 66],
    },
  },
  {
    id: "v4",
    label: "Version 4",
    timestamp: "Sep 7, 2026 8:56 AM",
    prompt: RECOVERY_PROMPT,
    markdown: `## Executive summary
Earnings rebounded 18% off the trough. Lock wins with Nike and adidas contacts; keep Amex constrained.`,
    report: {
      takeawayTitle: "RECOVERY TAKEAWAY",
      takeaway: "Earnings rebounded 18% off last period's trough — the V-shape is real, not noise.",
      takeawayBody:
        "Actions and AOV both turned up. Return rate improved — protect quality while you lock brand inventory.",
      kpis: [
        { label: "Earnings", value: "$55,210.00", delta: "+18%" },
        { label: "Actions", value: "69", delta: "+15%" },
        { label: "Action Earnings", value: "$4,890.00", delta: "+7%" },
        { label: "AOV", value: "$800.00", delta: "+4%" },
        { label: "Return rate", value: "4.1%", delta: "-0.6pp" },
      ],
      exposureHeadline: "Impressions show a clear V across brands — trough mid-window, climb into period end.",
      attentionHeadline: "Nike + adidas drove the bounce. Confirm creative locks with both ACMs this week.",
      conversionHeadline: "Recovery is conversion-led: same brand book, better offers and creative.",
      conversionBody:
        "adidas Campaign 1 relaunch plus Nike content push drove second-half lift. Keep Amex constrained while AOV rebuilds.",
      recommendations: [
        "Email Jordan Lee to lock Campaign 1 creative 2 weeks.",
        "Extend Nike content +12% with Priya while ROAS > 9×.",
        "Do not reinstate Amex coupon with Marcus until AOV > $820.",
      ],
      brands: [
        {
          name: "Nike",
          type: "Apparel",
          clicks: "12.8k",
          actions: 16,
          earnings: "$12,400",
          cr: "1.3%",
          epc: "$0.97",
          good: true,
          share: 30,
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          contactEmail: "priya.shah@nike.example",
        },
        {
          name: "adidas",
          type: "Apparel",
          clicks: "10.5k",
          actions: 13,
          earnings: "$9,100",
          cr: "1.0%",
          epc: "$0.87",
          good: true,
          share: 22,
          contactName: "Jordan Lee",
          contactRole: "Brand ACM",
          contactEmail: "jordan.lee@adidas.example",
        },
        {
          name: "SoFi",
          type: "Finance",
          clicks: "8.2k",
          actions: 11,
          earnings: "$10,200",
          cr: "1.4%",
          epc: "$1.24",
          good: true,
          share: 25,
          contactName: "Alex Rivera",
          contactRole: "Partner Manager",
          contactEmail: "alex.rivera@sofi.example",
        },
        {
          name: "Levi's",
          type: "Apparel",
          clicks: "6.0k",
          actions: 7,
          earnings: "$5,400",
          cr: "0.9%",
          epc: "$0.90",
          good: true,
          share: 13,
          contactName: "Sam Ortiz",
          contactRole: "Brand ACM",
          contactEmail: "sam.ortiz@levis.example",
        },
        {
          name: "Amex",
          type: "Finance",
          clicks: "4.1k",
          actions: 4,
          earnings: "$2,700",
          cr: "0.6%",
          epc: "$0.66",
          good: false,
          share: 10,
          contactName: "Marcus Chen",
          contactRole: "Brand ACM",
          contactEmail: "marcus.chen@amex.example",
        },
      ],
      trend: TREND_RECOVERY,
      outreach: [
        {
          brand: "adidas",
          contactName: "Jordan Lee",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "Campaign 1 creative powered the V-recovery.",
          action: "Lock winning creative for 14 days; request matching landing pages.",
          channel: "Email",
        },
        {
          brand: "Nike",
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "Content ROAS above 9× in second half.",
          action: "Extend content budget +12% and share weekly ROAS checkpoint.",
          channel: "Meeting",
        },
        {
          brand: "Amex",
          contactName: "Marcus Chen",
          contactRole: "Brand ACM",
          priority: "medium",
          reason: "Still soft EPC; don't reinstate coupon early.",
          action: "Keep coupon paused until portfolio AOV clears $820.",
          channel: "In-app message",
        },
      ],
      impressionBars: [88, 72, 55, 42, 35, 38, 45, 52, 60, 68, 75, 82, 88, 92, 96],
      clickBars: [70, 58, 44, 34, 28, 30, 36, 42, 50, 56, 62, 70, 76, 80, 84],
    },
  },
  {
    id: "v5",
    label: "Version 5",
    timestamp: "Sep 8, 2026 8:56 AM",
    prompt: STRUCTURED_PROMPT,
    markdown: `## Executive summary
Actions +11%, action earnings +4%. Scale adidas Campaign 1 with Jordan; protect Nike SKU-A with Priya.`,
    report: {
      takeawayTitle: "ANALYST BRIEFING",
      takeaway:
        "Actions across brands surged 11% while action earnings grew only 4% — improving efficiency, not just more traffic.",
      takeawayBody:
        "Structured scorecard: impressions +14%, AOV +11%. Three metrics cleared the ±10% callout bar.",
      kpis: [
        { label: "Impressions", value: "1.24M", delta: "+14%" },
        { label: "Actions", value: "61", delta: "+11%" },
        { label: "Action Earnings", value: "$4,561.03", delta: "+4%" },
        { label: "Earnings", value: "$47,118.12", delta: "+5%" },
        { label: "AOV", value: "$772.43", delta: "+11%" },
      ],
      exposureHeadline: "Impressions compounding daily after May 18 — weekly pattern holds across brands.",
      attentionHeadline: "By-brand tables point to adidas Campaign 1 and Nike SKU-A as ROAS leaders — reach out first.",
      conversionHeadline: "Best earnings efficiency: adidas display. Worst: Amex BNPL — contact Marcus to fix.",
      conversionBody:
        "Scale winners with named brand contacts. Keep charts and outreach cards inline in the Brand Wrap.",
      recommendations: [
        "Scale adidas Campaign 1 with Jordan Lee — best ROAS.",
        "Protect Nike SKU-A mix with Priya Shah.",
        "Review Amex BNPL with Marcus Chen before next flight.",
      ],
      brands: [
        {
          name: "adidas Campaign 1",
          type: "Display",
          clicks: "15.1k",
          actions: 19,
          earnings: "$14,200",
          cr: "1.3%",
          epc: "$0.94",
          good: true,
          share: 32,
          contactName: "Jordan Lee",
          contactRole: "Brand ACM",
          contactEmail: "jordan.lee@adidas.example",
        },
        {
          name: "Nike SKU-A",
          type: "Content",
          clicks: "9.6k",
          actions: 12,
          earnings: "$10,800",
          cr: "1.3%",
          epc: "$1.12",
          good: true,
          share: 24,
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          contactEmail: "priya.shah@nike.example",
        },
        {
          name: "Levi's Sale",
          type: "Coupon",
          clicks: "8.8k",
          actions: 11,
          earnings: "$7,400",
          cr: "1.0%",
          epc: "$0.84",
          good: true,
          share: 17,
          contactName: "Sam Ortiz",
          contactRole: "Brand ACM",
          contactEmail: "sam.ortiz@levis.example",
        },
        {
          name: "SoFi brand lift",
          type: "Content",
          clicks: "6.2k",
          actions: 7,
          earnings: "$5,900",
          cr: "1.1%",
          epc: "$0.95",
          good: true,
          share: 13,
          contactName: "Alex Rivera",
          contactRole: "Partner Manager",
          contactEmail: "alex.rivera@sofi.example",
        },
        {
          name: "Amex BNPL",
          type: "BNPL",
          clicks: "4.0k",
          actions: 3,
          earnings: "$1,800",
          cr: "0.4%",
          epc: "$0.45",
          good: false,
          share: 4,
          contactName: "Marcus Chen",
          contactRole: "Brand ACM",
          contactEmail: "marcus.chen@amex.example",
        },
      ],
      trend: TREND_GROWTH,
      outreach: [
        {
          brand: "adidas Campaign 1",
          contactName: "Jordan Lee",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "Best ROAS in By Brand table.",
          action: "Request scaled display inventory + matching landing pages.",
          channel: "Email",
        },
        {
          brand: "Nike SKU-A",
          contactName: "Priya Shah",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "Top EPC content line — protect AOV mix.",
          action: "Confirm SKU-A stays featured; share payout-ratio checkpoint.",
          channel: "Meeting",
        },
        {
          brand: "Amex BNPL",
          contactName: "Marcus Chen",
          contactRole: "Brand ACM",
          priority: "high",
          reason: "Worst EPC / CR — high-CPA event type.",
          action: "Pause BNPL; request alternate card creative before next flight.",
          channel: "In-app message",
        },
      ],
      impressionBars: [25, 28, 30, 34, 38, 44, 50, 58, 66, 74, 82, 88, 92, 96, 100],
      clickBars: [20, 22, 24, 28, 32, 36, 42, 48, 54, 60, 68, 74, 78, 82, 86],
    },
  },
];

export const DEFAULT_VERSION_ID = "v1";
export const DEFAULT_VERSION_STORAGE_KEY = "partner-brand-dashboard-default-version";

export function getVersionById(id: string): PromptVersion {
  return PROMPT_VERSIONS.find((v) => v.id === id) ?? PROMPT_VERSIONS[0];
}

export function loadStoredDefaultVersionId(): string {
  try {
    const stored = localStorage.getItem(DEFAULT_VERSION_STORAGE_KEY);
    if (stored && PROMPT_VERSIONS.some((v) => v.id === stored)) return stored;
  } catch {
    /* ignore */
  }
  return DEFAULT_VERSION_ID;
}

export function persistDefaultVersionId(id: string) {
  try {
    localStorage.setItem(DEFAULT_VERSION_STORAGE_KEY, id);
  } catch {
    /* ignore */
  }
}
