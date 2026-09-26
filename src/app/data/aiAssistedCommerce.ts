/**
 * AI-Assisted Commerce — exact Claude Brand UX / Figma zip dataset
 * (AI Assisted Commerce + Partner Participation).
 */

export type PathStepTone =
  | "ai"
  | "affiliate"
  | "direct"
  | "purchase"
  | "paid"
  | "organic"
  | "other";

export type PathStep = { label: string; tone: PathStepTone };

export type CommercePath = {
  id: string;
  steps: PathStep[];
  share: number;
  revenue: string;
  revenueK: number;
  muted?: boolean;
  /** Sample journey for path slideout */
  sample: {
    partners: { name: string; role: string; credit: "Credited" | "Present only" | "Not in sample" }[];
    timeline: { t: string; label: string; detail: string; tone: PathStepTone }[];
  };
};

export type CommercePartner = {
  id: string;
  name: string;
  type: string;
  present: number;
  credited: number;
  revK: number;
  commissionK: number;
  presencePct: number;
  creditedSharePct: number;
  enrich: number;
  evidence: "High" | "Medium" | "Low" | "Insufficient";
  estRange: string;
  estRevRange: string;
  topCat: string;
  topProd: string;
  split: [number, number, number];
  retrieval: string;
  match: string;
};

export type CommerceProduct = {
  id: string;
  name: string;
  category: string;
  aiRev: string;
  aiConv: number;
  share: number;
  aov: string;
  topPartner: string;
};

export const AIC_KPIS = [
  {
    id: "revenue" as const,
    label: "AI-Assisted Revenue",
    value: "$2.48M",
    delta: "+18.4%",
    deltaSuffix: "vs. prior 30 days",
    helper: "Revenue on journeys with ≥1 observed AI-origin touchpoint",
  },
  {
    id: "conversions" as const,
    label: "AI-Assisted Conversions",
    value: "9,840",
    delta: "+14.2%",
    deltaSuffix: "vs. prior 30 days",
    helper: "Conversions where AI appeared somewhere in the path",
  },
  {
    id: "share" as const,
    label: "AI-Assisted Share of Tracked Revenue",
    value: "7.2%",
    delta: "+1.1 pts",
    deltaSuffix: "of total tracked revenue",
    helper: "% of platform-tracked revenue with AI in the path",
  },
  {
    id: "aov" as const,
    label: "AI-Assisted Average Order Value",
    value: "$252",
    delta: "+3.7%",
    deltaSuffix: "vs. all tracked AOV",
    helper: "AOV on AI-assisted journeys only",
  },
] as const;

/** Exact Dec 30–Jan 27 series from Claude zip buildChart. */
export const AIC_TREND = {
  revenue: {
    title: "AI-Assisted Revenue trend",
    value: "$2.48M",
    delta: "+18.4%",
    prior: "vs. prior $2.09M",
    data: [
      { week: "Dec 30", current: 242, prior: 224 },
      { week: "Jan 3", current: 258, prior: 231 },
      { week: "Jan 7", current: 249, prior: 222 },
      { week: "Jan 11", current: 271, prior: 241 },
      { week: "Jan 15", current: 286, prior: 249 },
      { week: "Jan 19", current: 299, prior: 253 },
      { week: "Jan 23", current: 313, prior: 259 },
      { week: "Jan 27", current: 341, prior: 271 },
    ],
    format: (v: number) => `$${Math.round(v)}K`,
  },
  conversions: {
    title: "AI-Assisted Conversions trend",
    value: "9,840",
    delta: "+14.2%",
    prior: "vs. prior 8,618",
    data: [
      { week: "Dec 30", current: 980, prior: 880 },
      { week: "Jan 3", current: 1048, prior: 910 },
      { week: "Jan 7", current: 1012, prior: 905 },
      { week: "Jan 11", current: 1121, prior: 980 },
      { week: "Jan 15", current: 1183, prior: 1010 },
      { week: "Jan 19", current: 1242, prior: 1042 },
      { week: "Jan 23", current: 1301, prior: 1071 },
      { week: "Jan 27", current: 1421, prior: 1140 },
    ],
    format: (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}K` : String(Math.round(v))),
  },
  share: {
    title: "AI-Assisted Revenue share trend",
    value: "7.2%",
    delta: "+1.1 pts",
    prior: "vs. prior 6.1%",
    data: [
      { week: "Dec 30", current: 6.1, prior: 5.3 },
      { week: "Jan 3", current: 6.4, prior: 5.5 },
      { week: "Jan 7", current: 6.2, prior: 5.4 },
      { week: "Jan 11", current: 6.7, prior: 5.8 },
      { week: "Jan 15", current: 6.9, prior: 5.9 },
      { week: "Jan 19", current: 7.0, prior: 6.0 },
      { week: "Jan 23", current: 7.1, prior: 6.1 },
      { week: "Jan 27", current: 7.4, prior: 6.3 },
    ],
    format: (v: number) => `${v.toFixed(1)}%`,
  },
} as const;

export const AIC_OVERLAP = [
  {
    id: "with-affiliate",
    label: "AI + Affiliate",
    detail: "AI + at least one affiliate touchpoint",
    value: "$1.51M (61%)",
    width: 61,
  },
  {
    id: "without-affiliate",
    label: "AI without Affiliate",
    detail: "AI touchpoint, no affiliate observed",
    value: "$970K (39%)",
    width: 39,
  },
] as const;

export const AIC_ECONOMICS = [
  {
    label: "Revenue with AI + Affiliate touchpoints",
    value: "$1.51M",
    caption: "61% of AI-assisted revenue",
  },
  {
    label: "Affiliate-attributed conversions",
    value: "4,120",
    caption: "in AI-assisted journeys",
  },
  {
    label: "Affiliate commission paid",
    value: "$124K",
    caption: "on those attributed conversions",
  },
  {
    label: "AI-assisted revenue without affiliate",
    value: "$970K",
    caption: "no affiliate touchpoint observed",
  },
] as const;

export const AIC_PATHS: CommercePath[] = [
  {
    id: "ai-direct",
    steps: [
      { label: "AI", tone: "ai" },
      { label: "Direct", tone: "direct" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 29,
    revenue: "$720K",
    revenueK: 720,
    sample: {
      partners: [
        { name: "—", role: "No affiliate in sample", credit: "Not in sample" },
      ],
      timeline: [
        { t: "T−4d", label: "AI answer", detail: "ChatGPT cites Adidas Ultraboost review", tone: "ai" },
        { t: "T−2d", label: "Direct visit", detail: "adidas.com/ultraboost — no click partner", tone: "direct" },
        { t: "T0", label: "Purchase", detail: "$248 · Ultraboost 5", tone: "purchase" },
      ],
    },
  },
  {
    id: "ai-affiliate",
    steps: [
      { label: "AI", tone: "ai" },
      { label: "Affiliate", tone: "affiliate" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 24,
    revenue: "$610K",
    revenueK: 610,
    sample: {
      partners: [
        { name: "Runner's World", role: "Review → affiliate click", credit: "Credited" },
        { name: "GQ", role: "Earlier mention only", credit: "Present only" },
      ],
      timeline: [
        { t: "T−6d", label: "AI retrieval", detail: "Perplexity fetches Runner's World Ultraboost review", tone: "ai" },
        { t: "T−3d", label: "Affiliate click", detail: "Runner's World → adidas.com (credited)", tone: "affiliate" },
        { t: "T0", label: "Purchase", detail: "$252 · Ultraboost 5", tone: "purchase" },
      ],
    },
  },
  {
    id: "aff-ai-direct",
    steps: [
      { label: "Affiliate", tone: "affiliate" },
      { label: "AI", tone: "ai" },
      { label: "Direct", tone: "direct" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 18,
    revenue: "$470K",
    revenueK: 470,
    sample: {
      partners: [
        { name: "Hypebeast", role: "First click", credit: "Credited" },
        { name: "Sneaker News", role: "AI-cited later", credit: "Present only" },
      ],
      timeline: [
        { t: "T−9d", label: "Affiliate", detail: "Hypebeast feature → site visit", tone: "affiliate" },
        { t: "T−4d", label: "AI", detail: "Gemini cites Sneaker News Samba roundup", tone: "ai" },
        { t: "T−1d", label: "Direct", detail: "Return visit adidas.com/samba", tone: "direct" },
        { t: "T0", label: "Purchase", detail: "$110 · Samba OG", tone: "purchase" },
      ],
    },
  },
  {
    id: "paid-ai",
    steps: [
      { label: "Paid search", tone: "paid" },
      { label: "AI", tone: "ai" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 12,
    revenue: "$290K",
    revenueK: 290,
    sample: {
      partners: [{ name: "—", role: "Paid + AI only", credit: "Not in sample" }],
      timeline: [
        { t: "T−5d", label: "Paid search", detail: "Google Ads · running shoes", tone: "paid" },
        { t: "T−2d", label: "AI", detail: "ChatGPT compares Adizero vs Ultraboost", tone: "ai" },
        { t: "T0", label: "Purchase", detail: "$160 · Adizero Boston 12", tone: "purchase" },
      ],
    },
  },
  {
    id: "ai-organic",
    steps: [
      { label: "AI", tone: "ai" },
      { label: "Organic search", tone: "organic" },
      { label: "Purchase", tone: "purchase" },
    ],
    share: 9,
    revenue: "$220K",
    revenueK: 220,
    sample: {
      partners: [
        { name: "Men's Health", role: "Organic landing", credit: "Present only" },
      ],
      timeline: [
        { t: "T−7d", label: "AI", detail: "Claude recommends trail shoes", tone: "ai" },
        { t: "T−3d", label: "Organic", detail: "Google · Terrex Free Hiker review", tone: "organic" },
        { t: "T0", label: "Purchase", detail: "$200 · Terrex Free Hiker", tone: "purchase" },
      ],
    },
  },
  {
    id: "other",
    steps: [{ label: "All other paths", tone: "other" }],
    share: 8,
    revenue: "$170K",
    revenueK: 170,
    muted: true,
    sample: {
      partners: [{ name: "Mixed", role: "Long-tail mix", credit: "Present only" }],
      timeline: [
        { t: "—", label: "Mixed", detail: "Remaining AI-assisted sequences under 3% each", tone: "other" },
        { t: "T0", label: "Purchase", detail: "Aggregate $170K", tone: "purchase" },
      ],
    },
  },
];

/** Media composition for Journey Mix · Media & paths */
export const AIC_MEDIA_MIX = [
  { name: "AI", share: 34, role: "primary" as const },
  { name: "Affiliate", share: 28, role: "secondary" as const },
  { name: "Direct", share: 16, role: "tertiary" as const },
  { name: "Paid search", share: 12, role: "primary" as const },
  { name: "Organic", share: 7, role: "secondary" as const },
  { name: "Other", share: 3, role: "tertiary" as const },
];

export const AIC_PARTNERS: CommercePartner[] = [
  {
    id: "rw",
    name: "Runner's World",
    type: "Content & review",
    present: 1240,
    credited: 610,
    revK: 318,
    commissionK: 19.0,
    presencePct: 12.6,
    creditedSharePct: 49,
    enrich: 3.5,
    evidence: "High",
    estRange: "420–560",
    estRevRange: "$106K–$141K",
    topCat: "Running shoes",
    topProd: "Ultraboost 5",
    split: [22, 61, 17],
    retrieval: "High — 2,140 AI-crawler retrievals of review pages",
    match: "Strong — 38 reviewed Adidas running products",
  },
  {
    id: "gq",
    name: "GQ",
    type: "Content",
    present: 980,
    credited: 420,
    revK: 267,
    commissionK: 13.4,
    presencePct: 10.0,
    creditedSharePct: 43,
    enrich: 1.9,
    evidence: "Medium",
    estRange: "130–220",
    estRevRange: "$33K–$55K",
    topCat: "Lifestyle",
    topProd: "Samba OG",
    split: [54, 31, 15],
    retrieval: "Moderate — 860 retrievals",
    match: "Moderate — 14 featured products",
  },
  {
    id: "hb",
    name: "Hypebeast",
    type: "Content",
    present: 810,
    credited: 365,
    revK: 201,
    commissionK: 10.9,
    presencePct: 8.2,
    creditedSharePct: 45,
    enrich: 2.9,
    evidence: "Medium",
    estRange: "290–410",
    estRevRange: "$73K–$103K",
    topCat: "Lifestyle",
    topProd: "Campus 00s",
    split: [35, 38, 27],
    retrieval: "High — 1,720 retrievals",
    match: "Strong — 22 featured products",
  },
  {
    id: "sn",
    name: "Sneaker News",
    type: "Review",
    present: 620,
    credited: 240,
    revK: 148,
    commissionK: 7.0,
    presencePct: 6.3,
    creditedSharePct: 39,
    enrich: 1.5,
    evidence: "Low",
    estRange: "60–130",
    estRevRange: "$15K–$33K",
    topCat: "Lifestyle",
    topProd: "Gazelle Indoor",
    split: [18, 66, 16],
    retrieval: "Low — 310 retrievals",
    match: "Moderate — 11 reviewed products",
  },
  {
    id: "hs",
    name: "Highsnobiety",
    type: "Content",
    present: 540,
    credited: 185,
    revK: 126,
    commissionK: 5.3,
    presencePct: 5.5,
    creditedSharePct: 34,
    enrich: 1.1,
    evidence: "Insufficient",
    estRange: "Not estimated",
    estRevRange: "—",
    topCat: "Lifestyle",
    topProd: "Samba OG",
    split: [57, 29, 14],
    retrieval: "Low — 140 retrievals",
    match: "Weak — 5 featured products",
  },
  {
    id: "rmn",
    name: "RetailMeNot",
    type: "Coupon",
    present: 1420,
    credited: 1010,
    revK: 340,
    commissionK: 21.2,
    presencePct: 14.4,
    creditedSharePct: 71,
    enrich: 1.0,
    evidence: "Insufficient",
    estRange: "Not estimated",
    estRevRange: "—",
    topCat: "Promotional",
    topProd: "—",
    split: [6, 88, 6],
    retrieval: "None — coupon pages are rarely retrieved",
    match: "Not applicable — promotional content",
  },
  {
    id: "rak",
    name: "Rakuten",
    type: "Loyalty",
    present: 1110,
    credited: 820,
    revK: 286,
    commissionK: 26.5,
    presencePct: 11.3,
    creditedSharePct: 74,
    enrich: 1.0,
    evidence: "Insufficient",
    estRange: "Not estimated",
    estRevRange: "—",
    topCat: "Promotional",
    topProd: "—",
    split: [9, 84, 7],
    retrieval: "None",
    match: "Not applicable — cashback listing",
  },
  {
    id: "mh",
    name: "Men's Health",
    type: "Content & review",
    present: 410,
    credited: 150,
    revK: 98,
    commissionK: 4.3,
    presencePct: 4.2,
    creditedSharePct: 37,
    enrich: 2.2,
    evidence: "Medium",
    estRange: "70–140",
    estRevRange: "$18K–$35K",
    topCat: "Training",
    topProd: "Adizero Boston 12",
    split: [51, 33, 16],
    retrieval: "Moderate — 640 retrievals",
    match: "Strong — 17 reviewed training products",
  },
  {
    id: "kr",
    name: "Miles by Kate",
    type: "Creator",
    present: 290,
    credited: 120,
    revK: 71,
    commissionK: 4.1,
    presencePct: 2.9,
    creditedSharePct: 41,
    enrich: 1.8,
    evidence: "Low",
    estRange: "20–60",
    estRevRange: "$5K–$15K",
    topCat: "Lifestyle",
    topProd: "Gazelle Indoor",
    split: [40, 36, 24],
    retrieval: "Low — video content, limited retrieval signal",
    match: "Moderate — 9 featured products",
  },
];

export const AIC_CATEGORIES = [
  { name: "Running Shoes", share: 42, rev: "$1.04M", role: "primary" as const },
  { name: "Lifestyle / Originals", share: 28, rev: "$694K", role: "secondary" as const },
  { name: "Training & Gym", share: 14, rev: "$347K", role: "tertiary" as const },
  { name: "Outdoor / Hiking", share: 9, rev: "$223K", role: "primary" as const },
  { name: "Apparel", share: 7, rev: "$174K", role: "secondary" as const },
];

export const AIC_PRODUCTS: CommerceProduct[] = [
  {
    id: "ub5",
    name: "Ultraboost 5",
    category: "Running Shoes",
    aiRev: "$412K",
    aiConv: 1635,
    share: 16.6,
    aov: "$252",
    topPartner: "Runner's World",
  },
  {
    id: "samba",
    name: "Samba OG",
    category: "Lifestyle / Originals",
    aiRev: "$268K",
    aiConv: 2436,
    share: 10.8,
    aov: "$110",
    topPartner: "Hypebeast",
  },
  {
    id: "gazelle",
    name: "Gazelle Indoor",
    category: "Lifestyle / Originals",
    aiRev: "$198K",
    aiConv: 1650,
    share: 8.0,
    aov: "$120",
    topPartner: "GQ",
  },
  {
    id: "adizero",
    name: "Adizero Boston 12",
    category: "Running Shoes",
    aiRev: "$186K",
    aiConv: 1162,
    share: 7.5,
    aov: "$160",
    topPartner: "Men's Health",
  },
  {
    id: "terrex",
    name: "Terrex Free Hiker",
    category: "Outdoor / Hiking",
    aiRev: "$142K",
    aiConv: 710,
    share: 5.7,
    aov: "$200",
    topPartner: "Runner's World",
  },
  {
    id: "campus",
    name: "Campus 00s",
    category: "Lifestyle / Originals",
    aiRev: "$128K",
    aiConv: 1280,
    share: 5.2,
    aov: "$100",
    topPartner: "Hypebeast",
  },
];
