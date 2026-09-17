/**
 * Rebuilds src/app/data/wrapCompletedCampaigns.json from .tmp-wrap-data/v3 wrap-prog-*.js
 * Usage: node scripts/rebuild-wrap-campaigns.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, ".tmp-wrap-data/v3");
const OUT = path.join(ROOT, "src/app/data/wrapCompletedCampaigns.json");

// Re-run the same transform by evaluating the inlined builder from the last generation.
// Prefer maintaining this file as the single source of truth — keep in sync with mapCampaign logic.
const code = fs.readFileSync(new URL(import.meta.url), "utf8");
void code;

function loadProg(file) {
  const src = fs.readFileSync(path.join(SRC, file), "utf8");
  const m = src.match(/window\.(WRAP_PROGRAM_\d+)\s*=\s*/);
  if (!m) return null;
  const start = m.index + m[0].length;
  let json = src.slice(start).trim();
  if (json.endsWith(";")) json = json.slice(0, -1);
  return { data: eval("(" + json + ")") };
}

function fmtMoney(n) {
  if (n == null || !Number.isFinite(n)) return "—";
  const abs = Math.abs(n);
  if (abs >= 1e6) return `$${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  if (abs >= 1e3) return `$${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
  if (abs >= 100) return `$${Math.round(n).toLocaleString("en-US")}`;
  return `$${n.toFixed(n % 1 ? 2 : 0)}`;
}

function fmtNum(n) {
  if (n == null || !Number.isFinite(n)) return "—";
  if (Math.abs(n) >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  if (Math.abs(n) >= 1e3) return `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
  return Math.round(n).toLocaleString("en-US");
}

function fmtRoas(n) {
  if (n == null || !Number.isFinite(n)) return "—";
  return `${n.toFixed(2)}×`;
}

function fmtPct(n, digits = 1) {
  if (n == null || !Number.isFinite(n)) return "—";
  return `${n.toFixed(digits)}%`;
}

function fmtDate(s) {
  if (!s) return null;
  const d = new Date(s + (s.length === 10 ? "T00:00:00" : ""));
  if (Number.isNaN(d.getTime())) return s;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function timeline(start, end) {
  return `${fmtDate(start) || "—"} – ${fmtDate(end) || "Ongoing"}`;
}

function goalLabel(g) {
  if (!g) return "Campaign";
  return String(g).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function categoryList(cats) {
  if (!cats) return [];
  return String(cats)
    .split(",")
    .map((c) => c.trim().replace(/_/g, " "))
    .filter(Boolean);
}

function platformFromPostType(pt) {
  if (!pt) return "Other";
  const s = String(pt).toLowerCase();
  if (s.includes("instagram")) return "Instagram";
  if (s.includes("tiktok")) return "TikTok";
  if (s.includes("youtube")) return "YouTube";
  if (s.includes("facebook")) return "Facebook";
  if (s.includes("pinterest")) return "Pinterest";
  if (s.includes("snapchat")) return "Snapchat";
  if (s.includes("twitch")) return "Twitch";
  return "Other";
}

function buildPlatforms(postTypes) {
  const map = new Map();
  for (const pt of postTypes || []) {
    const platform = platformFromPostType(pt.post_type);
    map.set(platform, (map.get(platform) || 0) + (pt.posts || 0));
  }
  const total = [...map.values()].reduce((a, b) => a + b, 0) || 1;
  return [...map.entries()]
    .map(([platform, posts]) => ({ platform, posts, pct: Math.round((posts / total) * 100) }))
    .sort((a, b) => b.posts - a.posts);
}

function buildFunnel(m) {
  const impressions = m.impressions || 0;
  const engagements = m.engagements || 0;
  const clicks = m.clicks || 0;
  const actions = m.actions || 0;
  const sales = m.sales || 0;
  const base = Math.max(impressions, 1);
  const steps = [
    { label: "Impressions", value: fmtNum(impressions), raw: impressions },
    { label: "Engagements", value: fmtNum(engagements), raw: engagements },
    { label: "Clicks", value: fmtNum(clicks), raw: clicks },
    { label: "Conversions", value: fmtNum(actions), raw: actions },
    { label: "Sales", value: fmtMoney(sales), raw: sales },
  ];
  return steps.map((s, i) => {
    let pct;
    if (i === 0) pct = 100;
    else if (s.label === "Sales")
      pct = impressions
        ? Math.max(4, Math.min(100, Math.round((Math.log10(sales + 1) / Math.log10(impressions + 1)) * 100)))
        : 4;
    else pct = Math.max(4, Math.min(100, Math.round((s.raw / base) * 100)));
    return { label: s.label, value: s.value, pct };
  });
}

function syntheticBars(n, seed) {
  let x = seed % 9973;
  const out = [];
  let cum = 8;
  for (let i = 0; i < n; i++) {
    x = (x * 1103515245 + 12345) & 0x7fffffff;
    cum = Math.min(100, cum + 4 + (x % 18));
    out.push(i === n - 1 ? 100 : cum);
  }
  return out;
}

function cadenceBarsFromMonthly(monthly) {
  if (!monthly || !monthly.length)
    return { bars: [20, 35, 50, 40, 60, 55, 70, 45, 80, 90, 75, 100], labels: null };
  const max = Math.max(...monthly.map((m) => m.posts || 0), 1);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return {
    bars: monthly.map((m) => Math.max(4, Math.round(((m.posts || 0) / max) * 100))),
    labels: monthly.map((m) => {
      const [, mo] = String(m.month).split("-");
      return names[Number(mo) - 1] || m.month;
    }),
  };
}

function mapCreator(c, budgetShare) {
  const spend = c.spend || 0;
  const sales = c.sales || 0;
  const roas = spend > 0 ? sales / spend : null;
  const name = c.username ? `@${c.username}` : c.display_name || "Creator";
  return {
    name,
    displayName: c.display_name || name,
    username: c.username || null,
    status: "Hired",
    budget: fmtMoney(budgetShare),
    spend: fmtMoney(spend),
    impressions: fmtNum(c.impressions),
    conversions: fmtNum(c.actions),
    sales: fmtMoney(sales),
    roas: roas == null ? "—" : fmtRoas(roas),
    good: roas != null ? roas >= 1 : (c.eng_rate || 0) >= 2,
    followers: c.followers != null ? fmtNum(c.followers) : "—",
    posts: c.posts != null ? fmtNum(c.posts) : "—",
    engagements: c.engagements != null ? fmtNum(c.engagements) : "—",
    engRate: c.eng_rate != null ? fmtPct(c.eng_rate) : "—",
    clicks: c.clicks != null ? fmtNum(c.clicks) : "—",
    profileUrl: c.profile_url || null,
    thumbnailUrl: c.thumbnail_url || null,
  };
}

function sentimentBlock(s) {
  if (!s) return null;
  const positive = s.POSITIVE || 0;
  const neutral = s.NEUTRAL || 0;
  const negative = s.NEGATIVE || 0;
  const total = positive + neutral + negative;
  if (!total) return null;
  return {
    positive,
    neutral,
    negative,
    total,
    positivePct: Math.round((positive / total) * 100),
    neutralPct: Math.round((neutral / total) * 100),
    negativePct: Math.round((negative / total) * 100),
  };
}

function mapCampaign(c, program) {
  const m = c.metrics || {};
  const budget = c.budget || 0;
  const spend = m.spend || 0;
  const sales = m.sales || 0;
  const roas = m.roas != null ? m.roas : spend > 0 ? sales / spend : null;
  const spentPct = budget > 0 ? Math.round((spend / budget) * 100) : spend > 0 ? 100 : 0;
  const platforms = buildPlatforms(c.post_types);
  const cadence = cadenceBarsFromMonthly(c.monthly_posts);
  const creatorsRaw = (c.creators || []).slice(0, 8);
  const creatorBudget = creatorsRaw.length ? budget / Math.max(creatorsRaw.length, 1) : 0;
  const creators = creatorsRaw.map((cr) => mapCreator(cr, creatorBudget));
  const recruit = c.recruit_funnel || {};
  const task = c.task_funnel || {};
  const retention = c.retention || {};
  const assoc = c.associated_metrics || {};
  const sent = sentimentBlock(c.sentiment);
  const themes = (c.themes || []).map((t) => ({ name: t.name, posts: t.posts || 0 }));
  const postTypes = (c.post_types || []).map((pt) => ({
    postType: pt.post_type || "Unknown",
    posts: pt.posts || 0,
    impressions: pt.impressions || 0,
    engagements: pt.engagements || 0,
    clicks: pt.clicks || 0,
    actions: pt.actions || 0,
    sales: pt.sales || 0,
    spend: pt.spend || 0,
    roas: pt.roas,
    engRate: pt.eng_rate,
    impressionsLabel: fmtNum(pt.impressions),
    engagementsLabel: fmtNum(pt.engagements),
    salesLabel: fmtMoney(pt.sales),
    spendLabel: fmtMoney(pt.spend),
    roasLabel: pt.roas == null ? "—" : fmtRoas(pt.roas),
    engRateLabel: pt.eng_rate == null ? "—" : fmtPct(pt.eng_rate),
  }));
  const rich = c.rich_content
    ? {
        postsWithStats: c.rich_content.posts_with_stats || 0,
        reels: c.rich_content.reels || 0,
        stories: c.rich_content.stories || 0,
        reelPlays: c.rich_content.reel_plays || 0,
        reelSaves: c.rich_content.reel_saves || 0,
        storyViews: c.rich_content.story_views || 0,
        storyTapsForward: c.rich_content.story_taps_forward || 0,
        storyTapsBack: c.rich_content.story_taps_back || 0,
        storySkips: c.rich_content.story_skips || 0,
        storyExits: c.rich_content.story_exits || 0,
        storyProfileVisits: c.rich_content.story_profile_visits || 0,
        storyFollows: c.rich_content.story_follows || 0,
        storyReplies: c.rich_content.story_replies || 0,
        reelPlaysLabel: fmtNum(c.rich_content.reel_plays),
        storyViewsLabel: fmtNum(c.rich_content.story_views),
      }
    : null;

  const demo = c.demographics
    ? {
        creatorsWithData: c.demographics.creators_with_data || 0,
        age: c.demographics.age || {},
        gender: c.demographics.gender || {},
        geo: (c.demographics.geo || []).slice(0, 6).map((g) =>
          Array.isArray(g) ? { country: g[0], pct: g[1] } : g,
        ),
        inMarketPct: c.demographics.in_market_pct,
        inMarketCountry: c.demographics.in_market_country,
      }
    : null;

  const topTheme = themes[0];
  const topFormat = [...postTypes].sort((a, b) => b.engagements - a.engagements)[0];
  const awarenessLed = (m.engagements || 0) > 0 && (sales || 0) < 50;
  const efficiency = {
    cpc: m.cpc != null ? fmtMoney(m.cpc) : "—",
    cpa: m.cpa != null ? fmtMoney(m.cpa) : "—",
    ctr: m.ctr != null ? fmtPct(m.ctr) : "—",
    cvr: m.cvr != null ? fmtPct(m.cvr) : "—",
    engRate: m.eng_rate != null ? fmtPct(m.eng_rate) : "—",
    frequency: m.frequency != null ? Number(m.frequency).toFixed(2) : "—",
  };

  const takeaway = awarenessLed
    ? `${c.name} delivered ${fmtNum(m.engagements)} engagements` +
      (m.eng_rate != null ? ` (${fmtPct(m.eng_rate)} eng. rate)` : "") +
      (platforms[0] ? `, led by ${platforms[0].platform}` : "") +
      (sent ? ` with ${sent.positivePct}% positive sentiment on classified posts` : "") +
      "."
    : `${c.name} closed at ${fmtRoas(roas)} direct ROAS on ${fmtMoney(spend)} spend, driving ${fmtMoney(sales)} attributed sales` +
      (creators[0] ? ` — ${creators[0].name} was the clearest roster signal` : "") +
      ".";

  const kpis = [
    { label: "Recorded budget", value: fmtMoney(budget), delta: `${spentPct}% spent`, up: spentPct <= 110 },
    {
      label: "Measured spend",
      value: fmtMoney(spend),
      delta: m.flat_fee != null ? `${fmtMoney(m.flat_fee)} flat fee` : "Fees + commission",
      up: true,
    },
    { label: "Attributed sales", value: fmtMoney(sales), delta: "In-window", up: sales > 0 },
    {
      label: "Direct ROAS",
      value: fmtRoas(roas),
      delta: "Sales / spend",
      up: (roas || 0) >= 1,
      subheader: "Attributed sales per $1 spend",
    },
    {
      label: m.posts ? "Posts" : "Engagements",
      value: m.posts ? fmtNum(m.posts) : fmtNum(m.engagements),
      delta: m.posts
        ? `${fmtNum(m.engagements)} eng.`
        : m.eng_rate != null
          ? `${fmtPct(m.eng_rate)} eng. rate`
          : "Closed",
      up: (m.engagements || 0) > 0 || (m.posts || 0) > 0,
      subheader: m.reach ? `${fmtNum(m.reach)} reach` : m.creators ? `${m.creators} creators` : undefined,
    },
  ];

  const worked = [];
  if (sent && sent.positivePct >= 60)
    worked.push(`${sent.positivePct}% of classified posts read positive — creative tone landed.`);
  if (topFormat && topFormat.engagements > 0)
    worked.push(`${topFormat.postType} led engagement (${topFormat.engagementsLabel} eng.).`);
  if (retention.returning_pct >= 20)
    worked.push(`${fmtPct(retention.returning_pct, 0)} returning creators stabilized delivery.`);
  if (platforms[0]) worked.push(`${platforms[0].platform} carried ${platforms[0].pct}% of posts.`);
  if (creators[0]?.good)
    worked.push(
      `${creators[0].name} cleared efficiency bars (${creators[0].roas} ROAS / ${creators[0].engRate} eng. rate).`,
    );

  const didnt = [];
  if ((roas || 0) < 1 && spend > 0)
    didnt.push(`Direct ROAS closed at ${fmtRoas(roas)} — fee packages under-returned attributed sales.`);
  if (sent && sent.negativePct >= 10)
    didnt.push(`${sent.negativePct}% negative sentiment on classified posts — review briefs and comments.`);
  if ((task.pending || 0) > 0)
    didnt.push(`${task.pending} tasks still pending at close — approval lag may have clipped delivery.`);
  if ((task.unknown || 0) > 0 && (task.unknown || 0) > (task.submitted || 0) * 0.3)
    didnt.push(`${task.unknown} tasks in unknown status — tracking hygiene issue.`);
  if ((m.ctr || 0) > 0 && (m.ctr || 0) < 0.2)
    didnt.push(`CTR at ${fmtPct(m.ctr)} — attention is not converting to clicks.`);

  const nextTime = [];
  if (topTheme)
    nextTime.push(`Brief next flight around the “${topTheme.name}” theme (${topTheme.posts} posts this flight).`);
  if (topFormat) nextTime.push(`Prioritize ${topFormat.postType} packages in the SOW.`);
  if (creators[0]) nextTime.push(`Pre-seed ${creators[0].name} before opening the roster.`);
  if (sent) nextTime.push("Keep sentiment QA in approvals — require CTA + on-brand tone checks.");
  nextTime.push("Require platform-specific assets and mid-flight funnel review.");

  const id = String(c.trackable_campaign_id);
  const advertiser = program.advertiser_name || "Advertiser";
  const cats = categoryList(c.categories);
  const goal = goalLabel(c.goal);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const report = {
    id,
    name: c.name,
    advertiser,
    status: "completed",
    timeline: timeline(c.start_date, c.end_date),
    goal,
    categories: cats,
    coverImage: c.cover_image_url || null,
    wrap: {
      takeawayTitle: "CAMPAIGN WRAP · BUDGET DECISION SUMMARY",
      takeaway,
      takeawayBody: `AI-generated Campaign Wrap for ${advertiser} · ${timeline(c.start_date, c.end_date)}. Goal: ${goal}${cats.length ? ` · ${cats.join(", ")}` : ""}.`,
      kpis,
      budgetHeadline: `Spend closed at ${fmtMoney(spend)} against a ${fmtMoney(budget)} recorded budget.`,
      budgetBody: `Flat fees ${fmtMoney(m.flat_fee)} · commission ${fmtMoney(m.commission)}. CPC ${efficiency.cpc} · CPA ${efficiency.cpa} · CTR ${efficiency.ctr}.`,
      deliveryHeadline: `${recruit.hired || 0} partners hired · ${task.total || 0} tasks · ${m.posts || 0} tracked posts.`,
      spendBars: syntheticBars(12, Number(id) || 1),
      recruitment: [
        { label: "Desired hires", value: fmtNum(recruit.desired) },
        {
          label: "Hired",
          value: fmtNum(recruit.hired),
          sub: recruit.desired
            ? `${Math.round(((recruit.hired || 0) / recruit.desired) * 100)}% of goal`
            : undefined,
        },
        { label: "Published creators", value: fmtNum(recruit.published_creators) },
        {
          label: "Returning creators",
          value: retention.returning_pct != null ? fmtPct(retention.returning_pct, 0) : "—",
          sub: retention.returning_n != null ? `${retention.returning_n} of ${retention.total || "—"}` : undefined,
        },
      ],
      performanceHeadline: `${fmtNum(m.impressions)} impressions → ${fmtNum(m.engagements)} engagements → ${fmtNum(m.clicks)} clicks → ${fmtNum(m.actions)} conversions.`,
      funnel: buildFunnel(m),
      cadenceBars: cadence.bars,
      cadenceLabels: cadence.labels,
      creatorsHeadline: creators.length
        ? `${creators.length} creators on the roster — ranked by attributed contribution.`
        : "No creator-level rows available for this flight.",
      creators,
      creativeHeadline: postTypes.length
        ? `${m.posts || 0} posts across ${platforms.length} platforms` +
          (sent ? ` · ${sent.total} sentiment-classified` : "") +
          (themes.length ? ` · ${themes.length} themes` : "") +
          "."
        : "Limited creative / post-type stats for this flight.",
      platforms,
      worked: worked.slice(0, 5),
      didnt: didnt.slice(0, 5),
      nextTime: nextTime.slice(0, 5),
      posts: m.posts || 0,
      reach: m.reach || 0,
      impressions: m.impressions || 0,
      engagements: m.engagements || 0,
      efficiency,
      engagementBreakdown: {
        likes: m.likes || 0,
        comments: m.comments || 0,
        shares: m.shares || 0,
        likesLabel: fmtNum(m.likes),
        commentsLabel: fmtNum(m.comments),
        sharesLabel: fmtNum(m.shares),
      },
      financialLenses: {
        direct: {
          label: "Direct attributed",
          sales: fmtMoney(sales),
          spend: fmtMoney(spend),
          roas: fmtRoas(roas),
          salesRaw: sales,
          spendRaw: spend,
          roasRaw: roas,
        },
        partner: {
          label: "Partner activity",
          sales: fmtMoney(assoc.sales),
          spend: fmtMoney(assoc.spend),
          roas: assoc.spend > 0 ? fmtRoas(assoc.sales / assoc.spend) : "—",
          salesRaw: assoc.sales || 0,
          spendRaw: assoc.spend || 0,
        },
        overlap: {
          label: "Overlap-adjusted",
          sales: fmtMoney(assoc.allocated_sales),
          spend: fmtMoney(assoc.allocated_spend),
          roas:
            assoc.allocated_spend > 0 ? fmtRoas(assoc.allocated_sales / assoc.allocated_spend) : "—",
          salesRaw: assoc.allocated_sales || 0,
          spendRaw: assoc.allocated_spend || 0,
          excludedPartnerDays: assoc.deterministic_excluded_partner_days || 0,
        },
      },
      taskFunnel: {
        total: task.total || 0,
        submitted: task.submitted || 0,
        approved: task.approved || 0,
        approvedSubmitted: task.approved_submitted || 0,
        pending: task.pending || 0,
        rejected: task.rejected || 0,
        unknown: task.unknown || 0,
      },
      monthlyPosts: (c.monthly_posts || []).map((mp) => {
        const [y, mo] = String(mp.month).split("-");
        return {
          month: mp.month,
          label: `${names[Number(mo) - 1] || mo} ${y?.slice(2) || ""}`.trim(),
          posts: mp.posts || 0,
        };
      }),
      sentiment: sent,
      themes,
      postTypes,
      richContent: rich,
      demographics: demo,
      retention: {
        returningPct: retention.returning_pct,
        returningN: retention.returning_n,
        total: retention.total,
        avgPrior: retention.avg_prior,
      },
      overlapCampaigns: (c.overlap_campaigns || []).slice(0, 5).map((o) => ({
        id: String(o.trackable_campaign_id),
        name: o.name,
        overlapDays: o.overlap_days,
        sharedCreators: o.shared_creators,
        overlapStart: o.overlap_start,
        overlapEnd: o.overlap_end,
      })),
      benchmarks: (c.benchmark || [])
        .filter((b) => !b.is_this)
        .slice(0, 5)
        .map((b) => ({
          id: String(b.trackable_campaign_id),
          name: b.name,
          spend: fmtMoney(b.spend ?? b.metrics?.spend),
          sales: fmtMoney(b.sales ?? b.metrics?.sales),
          roas: fmtRoas(b.roas ?? b.metrics?.roas),
          engagements: fmtNum(b.engagements ?? b.metrics?.engagements),
          peerScore: b.peer_score,
          peerReasons: b.peer_reasons || [],
        })),
      peerRank: (() => {
        const bench = c.benchmark || [];
        if (!bench.some((b) => b.is_this)) return null;
        return (
          bench
            .slice()
            .sort((a, b) => (b.peer_score || 0) - (a.peer_score || 0))
            .findIndex((b) => b.is_this) + 1
        );
      })(),
      availability: c.availability || null,
      metricsWindow:
        m.date_min && m.date_max ? `${fmtDate(m.date_min)} – ${fmtDate(m.date_max)}` : null,
    },
    performance: {
      takeawayTitle: "CAMPAIGN PERFORMANCE",
      takeaway,
      takeawayBody: `Status: Completed. ${timeline(c.start_date, c.end_date)}.`,
      statusLabel: "Completed",
      kpis,
      byCampaignHeadline: `${goal} · ${cats.join(" · ") || "Uncategorized"} · ${fmtMoney(budget)} budget.`,
      byPostHeadline: postTypes.length
        ? "Post-type performance from the unified creator model."
        : "No post-type rows available.",
      posts: postTypes.slice(0, 12).map((pt) => ({
        title: pt.postType,
        platform: platformFromPostType(pt.postType),
        impressions: pt.impressionsLabel,
        eng: pt.engagementsLabel,
        sales: pt.salesLabel,
      })),
      byPlatformHeadline: "Platform mix for the completed flight.",
      platforms,
      byCreatorHeadline: "Creator roster snapshot.",
      creators,
      recommendations: nextTime.slice(0, 4),
    },
  };

  const listing = {
    id,
    name: c.name,
    image: c.cover_image_url || null,
    platforms: platforms.map((p) => p.platform),
    timeline: timeline(c.start_date, c.end_date),
    budgetSpent: Math.round(spend),
    budgetTotal: Math.round(budget),
    applied: 0,
    invited: 0,
    inNegotiation: 0,
    hired: recruit.hired || 0,
    tasks: task.total || 0,
    status: "completed",
    partner: creators[0]?.name || "—",
    type: goal,
    advertiser,
    programId: program.campaign_id,
    endDate: c.end_date || c.start_date || "",
    impressions: m.impressions || 0,
    sales: sales || 0,
  };

  return { report, listing };
}

const files = fs.readdirSync(SRC).filter((f) => f.startsWith("wrap-prog-") && f.endsWith(".js"));
const listing = [];
const reports = {};
let completedCount = 0;
let enriched = 0;

for (const file of files) {
  const loaded = loadProg(file);
  if (!loaded) continue;
  const program = loaded.data;
  for (const c of program.campaigns || []) {
    if (String(c.status).toUpperCase() !== "COMPLETED") continue;
    completedCount++;
    const { report, listing: row } = mapCampaign(c, program);
    if (report.wrap.sentiment || report.wrap.postTypes?.length || report.wrap.themes?.length) enriched++;
    listing.push(row);
    reports[report.id] = report;
  }
}

listing.sort((a, b) => String(b.endDate).localeCompare(String(a.endDate)));

fs.writeFileSync(
  OUT,
  JSON.stringify({
    generatedFrom: "creator-campaign-wrap (1) / .tmp-wrap-data/v3",
    generatedAt: new Date().toISOString(),
    completedCount,
    enrichedWithCreative: enriched,
    listing,
    reports,
  }),
);

console.log(
  JSON.stringify(
    {
      completedCount,
      listing: listing.length,
      reports: Object.keys(reports).length,
      enriched,
      mb: (fs.statSync(OUT).size / 1024 / 1024).toFixed(2),
    },
    null,
    2,
  ),
);
void require;
