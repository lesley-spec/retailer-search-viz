/**
 * Runtime narrative layer for Campaign Wrap reports.
 * Turns raw wrap metrics into a story arc with anomalies and recommendations.
 */

import type { CampaignReport, CreatorRow, FunnelStep, PlatformMix } from "./campaignReportData";

export type ChartAnomaly = {
  label: string;
  detail: string;
  tone: "warn" | "good" | "info";
  /** index into bars / steps when applicable */
  index?: number;
};

export type StorySection = {
  id: string;
  navLabel: string;
  title: string;
  headline: string;
  body: string;
  bullets: string[];
  anomalies: ChartAnomaly[];
};

export type WrapStory = {
  takeawayTitle: string;
  takeaway: string;
  takeawayBody: string;
  sections: StorySection[];
  worked: string[];
  didnt: string[];
  nextTime: string[];
  recommendations: string[];
  prompt: string;
  markdown: string;
  spendAnomalies: ChartAnomaly[];
  cadenceAnomalies: ChartAnomaly[];
  funnelAnomalies: ChartAnomaly[];
  creatorAnomalies: ChartAnomaly[];
  platformAnomalies: ChartAnomaly[];
};

function parseMoney(s: string): number {
  if (!s || s === "—" || s === "$0") return 0;
  const cleaned = s.replace(/[$,×x]/gi, "").trim();
  const m = cleaned.match(/^([\d.]+)\s*([KMB])?$/i);
  if (!m) return Number(cleaned) || 0;
  const n = Number(m[1]);
  const u = (m[2] || "").toUpperCase();
  if (u === "B") return n * 1e9;
  if (u === "M") return n * 1e6;
  if (u === "K") return n * 1e3;
  return n;
}

function parseNum(s: string): number {
  if (!s || s === "—") return 0;
  return parseMoney(s.replace(/×/g, ""));
}

function parseRoas(s: string): number | null {
  if (!s || s === "—") return null;
  const n = Number(String(s).replace(/[×x]/gi, "").trim());
  return Number.isFinite(n) ? n : null;
}

function barAnomalies(bars: number[], kind: "spend" | "cadence"): ChartAnomaly[] {
  if (bars.length < 3) return [];
  const out: ChartAnomaly[] = [];
  const avg = bars.reduce((a, b) => a + b, 0) / bars.length;
  const max = Math.max(...bars);
  const maxIdx = bars.indexOf(max);
  const min = Math.min(...bars);
  const minIdx = bars.indexOf(min);

  if (max >= avg * 1.45 && max - avg >= 12) {
    out.push({
      label: kind === "spend" ? "Pacing spike" : "Publishing spike",
      detail:
        kind === "spend"
          ? `Period ${maxIdx + 1} jumped to ${max}% of budget — well above the ${Math.round(avg)}% average pace.`
          : `Period ${maxIdx + 1} carried a ${max}% share of posts vs a ${Math.round(avg)}% average — delivery clustered late or early.`,
      tone: "warn",
      index: maxIdx,
    });
  }

  if (min <= avg * 0.45 && avg - min >= 10) {
    out.push({
      label: kind === "spend" ? "Pacing lull" : "Publishing lull",
      detail:
        kind === "spend"
          ? `Period ${minIdx + 1} stalled at ${min}% cumulative — a quiet stretch that may have left demand on the table.`
          : `Period ${minIdx + 1} dropped to ${min}% of peak volume — check creator capacity or approval lag.`,
      tone: "info",
      index: minIdx,
    });
  }

  // Sudden step change
  for (let i = 1; i < bars.length; i++) {
    const jump = bars[i] - bars[i - 1];
    if (jump >= 28) {
      out.push({
        label: "Sharp step-up",
        detail: `Jump of +${jump} pts between periods ${i} and ${i + 1} — verify whether a fee batch or content burst drove it.`,
        tone: "warn",
        index: i,
      });
      break;
    }
  }

  return out.slice(0, 2);
}

function funnelAnomalies(funnel: FunnelStep[]): ChartAnomaly[] {
  const out: ChartAnomaly[] = [];
  for (let i = 1; i < funnel.length; i++) {
    const prev = funnel[i - 1];
    const cur = funnel[i];
    const drop = prev.pct - cur.pct;
    if (drop >= 35) {
      out.push({
        label: `Drop-off: ${prev.label} → ${cur.label}`,
        detail: `Conversion width fell ${drop} pts from ${prev.label} (${prev.value}) to ${cur.label} (${cur.value}). This is the steepest leak in the tracked funnel.`,
        tone: "warn",
        index: i,
      });
    }
  }
  const eng = funnel.find((f) => /engag/i.test(f.label));
  const clicks = funnel.find((f) => /click/i.test(f.label));
  if (eng && clicks && eng.pct - clicks.pct >= 25) {
    out.push({
      label: "Engagement not converting to clicks",
      detail: `${eng.value} engagements produced only ${clicks.value} clicks — creative is earning attention but CTAs or link placement need work.`,
      tone: "warn",
    });
  }
  return out.slice(0, 3);
}

function creatorAnomalies(creators: CreatorRow[]): ChartAnomaly[] {
  if (!creators.length) return [];
  const out: ChartAnomaly[] = [];
  const sales = creators.map((c) => parseMoney(c.sales));
  const total = sales.reduce((a, b) => a + b, 0);
  const spend = creators.map((c) => parseMoney(c.spend));
  const totalSpend = spend.reduce((a, b) => a + b, 0);

  if (total > 0 && sales[0] / total >= 0.35) {
    out.push({
      label: "Concentration risk",
      detail: `${creators[0].name} drove ${Math.round((sales[0] / total) * 100)}% of attributed sales — roster is over-indexed on a single partner.`,
      tone: "warn",
      index: 0,
    });
  }

  const weak = creators.filter((c) => {
    const r = parseRoas(c.roas);
    return r != null && r < 1 && parseMoney(c.spend) > 0;
  });
  if (weak.length >= 2) {
    out.push({
      label: "Sub-1× ROAS cluster",
      detail: `${weak.length} creators closed below 1× ROAS while still drawing fee spend — candidate list for pause or brief rewrite.`,
      tone: "warn",
    });
  }

  const strong = creators.filter((c) => c.good);
  if (strong.length && totalSpend > 0) {
    const strongSpend = strong.reduce((a, c) => a + parseMoney(c.spend), 0);
    const strongSales = strong.reduce((a, c) => a + parseMoney(c.sales), 0);
    if (strongSales > 0 && strongSpend / totalSpend < 0.4 && strongSales / Math.max(total, 1) > 0.55) {
      out.push({
        label: "Efficiency upside",
        detail: `Top performers produced most of the sales on under 40% of creator spend — clear case to reallocate next flight.`,
        tone: "good",
      });
    }
  }

  return out.slice(0, 3);
}

function platformAnomalies(platforms: PlatformMix[]): ChartAnomaly[] {
  if (!platforms.length) return [];
  const out: ChartAnomaly[] = [];
  const top = platforms[0];
  if (top.pct >= 55) {
    out.push({
      label: `${top.platform} dominance`,
      detail: `${top.platform} carried ${top.pct}% of posts (${top.posts}). Diversify or double-down intentionally — current mix is effectively single-channel.`,
      tone: top.pct >= 70 ? "warn" : "info",
      index: 0,
    });
  }
  const thin = platforms.filter((p) => p.posts > 0 && p.pct <= 8);
  if (thin.length) {
    out.push({
      label: "Thin channel coverage",
      detail: `${thin.map((p) => p.platform).join(", ")} each contributed ≤8% of posts — either cut them or brief them properly next time.`,
      tone: "info",
    });
  }
  return out.slice(0, 2);
}

function kpiHint(report: CampaignReport) {
  const roasKpi = report.wrap.kpis.find((k) => /roas/i.test(k.label));
  const salesKpi = report.wrap.kpis.find((k) => /sales/i.test(k.label));
  const spendKpi = report.wrap.kpis.find((k) => /spend/i.test(k.label));
  const engKpi = report.wrap.kpis.find((k) => /engag/i.test(k.label));
  const postsKpi = report.wrap.kpis.find((k) => /posts/i.test(k.label));
  return {
    roas: roasKpi?.value ?? "—",
    sales: salesKpi?.value ?? "—",
    spend: spendKpi?.value ?? "—",
    eng:
      engKpi?.value ??
      (typeof report.wrap.engagements === "number"
        ? report.wrap.engagements.toLocaleString("en-US")
        : postsKpi?.delta?.replace(/\s*eng\.?/i, "") ?? "—"),
    posts: report.wrap.posts ?? postsKpi?.value,
    roasUp: roasKpi?.up !== false,
  };
}

export function buildWrapStory(report: CampaignReport): WrapStory {
  const w = report.wrap;
  const hints = kpiHint(report);
  const spendAnomalies = barAnomalies(w.spendBars, "spend");
  const cadenceAnomalies = barAnomalies(w.cadenceBars, "cadence");
  const funnelAnoms = funnelAnomalies(w.funnel);
  const creatorAnoms = creatorAnomalies(w.creators);
  const platformAnoms = platformAnomalies(w.platforms);

  const topCreator = w.creators[0];
  const topPlatform = w.platforms[0];
  const returning = w.recruitment.find((r) => /return/i.test(r.label));
  const hired = w.recruitment.find((r) => /hired/i.test(r.label));
  const sent = w.sentiment;
  const topTheme = w.themes?.[0];
  const topFormat = w.postTypes?.length
    ? [...w.postTypes].sort((a, b) => b.engagements - a.engagements)[0]
    : undefined;
  const rich = w.richContent;
  const lenses = w.financialLenses;
  const tasks = w.taskFunnel;
  const eff = w.efficiency;
  const engBreak = w.engagementBreakdown;

  const sentimentAnoms: ChartAnomaly[] = [];
  if (sent) {
    if (sent.positivePct >= 65) {
      sentimentAnoms.push({
        label: "Positive tone",
        detail: `${sent.positivePct}% of ${sent.total} classified posts read positive — creative landed on-brand.`,
        tone: "good",
      });
    }
    if (sent.negativePct >= 10) {
      sentimentAnoms.push({
        label: "Negative sentiment",
        detail: `${sent.negativePct}% negative (${sent.negative} of ${sent.total}) — review briefs and comment threads before renewing.`,
        tone: "warn",
      });
    } else if (sent.neutralPct >= 70) {
      sentimentAnoms.push({
        label: "Mostly neutral tone",
        detail: `${sent.neutralPct}% of classified posts were neutral — awareness may be soft; push stronger CTA and brand cues.`,
        tone: "info",
      });
    }
  }

  const takeaway =
    hints.roas !== "—" && hints.roas !== "0.00×" && hints.roas !== "0×"
      ? `${report.name} closed at ${hints.roas} direct ROAS on ${hints.spend} spend, driving ${hints.sales} attributed sales` +
        (topCreator
          ? ` — with ${topCreator.name} as the clearest efficiency signal (${topCreator.roas} ROAS).`
          : ".")
      : `${report.name} delivered ${hints.eng} engagements` +
        (w.posts ? ` across ${w.posts} posts` : "") +
        (topPlatform
          ? `, led by ${topPlatform.platform} (${topPlatform.pct}% of posts)`
          : "") +
        (sent ? ` with ${sent.positivePct}% positive sentiment` : "") +
        `. Treat this wrap as a ${report.goal.toLowerCase()} readout rather than a pure ROAS win.`;

  const takeawayBody = [
    `AI-generated Campaign Wrap for ${report.advertiser} · ${report.timeline}.`,
    `Goal: ${report.goal}${report.categories.length ? ` · ${report.categories.join(", ")}` : ""}.`,
    w.metricsWindow ? ` Metric window: ${w.metricsWindow}.` : "",
    w.reach ? ` Reach ${typeof w.reach === "number" ? w.reach.toLocaleString("en-US") : w.reach}.` : "",
  ]
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  const budgetBody = [
    w.budgetBody,
    lenses
      ? ` Three lenses — Direct ${lenses.direct.roas}, Partner activity ${lenses.partner.roas}, Overlap-adjusted ${lenses.overlap.roas}.`
      : "",
    w.peerRank ? ` Ranked #${w.peerRank} among matched peer campaigns.` : "",
    hints.roasUp
      ? ` Unit economics support repeating this brief with a tighter creator shortlist.`
      : ` Efficiency lagged; keep the learning but reallocate fee dollars before the next buy.`,
    spendAnomalies[0] ? ` Watch-out: ${spendAnomalies[0].detail}` : "",
  ]
    .join("")
    .trim();

  const deliveryBody = [
    w.deliveryHeadline,
    hired ? ` ${hired.value} partners were hired` : "",
    returning ? ` with ${returning.value} returning creators` : "",
    tasks
      ? `. Tasks: ${tasks.submitted} submitted · ${tasks.approved} approved · ${tasks.pending} pending · ${tasks.rejected} rejected.`
      : ".",
    cadenceAnomalies.some((a) => a.tone === "warn")
      ? " Publishing cadence shows bunching — approvals or capacity likely constrained mid-flight."
      : " Publishing cadence stayed relatively even through the window.",
  ].join("");

  const performanceBody = [
    w.performanceHeadline,
    engBreak
      ? ` Engagement mix: ${engBreak.likesLabel} likes · ${engBreak.commentsLabel} comments · ${engBreak.sharesLabel} shares.`
      : "",
    eff ? ` Unit rates: CTR ${eff.ctr} · CVR ${eff.cvr} · eng. rate ${eff.engRate} · frequency ${eff.frequency}.` : "",
    funnelAnoms[0] ? ` Key leak: ${funnelAnoms[0].detail}` : " Funnel width held without a catastrophic step-down.",
    cadenceAnomalies[0] ? ` Cadence note: ${cadenceAnomalies[0].detail}` : "",
  ].join("");

  const creatorsBody = topCreator
    ? `${w.creatorsHeadline} ${topCreator.name} led with ${topCreator.sales} sales on ${topCreator.spend} spend (${topCreator.roas}` +
      (topCreator.engRate ? ` · ${topCreator.engRate} eng. rate` : "") +
      `). ${
        creatorAnoms.find((a) => a.tone === "warn")?.detail ??
        "Spread remaining budget across the next two efficient creators rather than the long tail."
      }` +
      (w.demographics?.inMarketPct != null
        ? ` Audience in-market (${w.demographics.inMarketCountry || "geo"}): ${w.demographics.inMarketPct}%.`
        : "")
    : w.creatorsHeadline;

  const creativeBody = [
    w.creativeHeadline,
    topPlatform
      ? ` ${topPlatform.platform} published ${topPlatform.posts} posts (${topPlatform.pct}% of volume).`
      : "",
    topFormat ? ` Strongest format: ${topFormat.postType} (${topFormat.engagementsLabel} eng.).` : "",
    sent
      ? ` Sentiment on ${sent.total} classified posts: ${sent.positivePct}% positive / ${sent.neutralPct}% neutral / ${sent.negativePct}% negative.`
      : "",
    topTheme ? ` Dominant theme: “${topTheme.name}” (${topTheme.posts} posts).` : "",
    rich && (rich.reels > 0 || rich.stories > 0)
      ? ` Instagram native: ${rich.reels} Reels (${rich.reelPlaysLabel} plays) · ${rich.stories} Stories (${rich.storyViewsLabel} views).`
      : "",
    platformAnoms[0] ? ` ${platformAnoms[0].detail}` : "",
  ]
    .join("")
    .trim();

  const worked = [
    ...w.worked,
    topCreator && topCreator.good
      ? `${topCreator.name} proved the brief can clear efficiency bars (${topCreator.roas}).`
      : null,
    returning && !returning.value.includes("—")
      ? `Returning-creator share of ${returning.value} stabilized delivery quality.`
      : null,
    topPlatform ? `${topPlatform.platform} reliably carried awareness volume.` : null,
    sent && sent.positivePct >= 60 ? `${sent.positivePct}% positive sentiment on classified posts.` : null,
    topFormat ? `${topFormat.postType} led format economics.` : null,
  ]
    .filter(Boolean)
    .slice(0, 6) as string[];

  const didnt = [
    ...w.didnt,
    ...creatorAnoms.filter((a) => a.tone === "warn").map((a) => a.detail),
    ...funnelAnoms.slice(0, 1).map((a) => a.detail),
    ...spendAnomalies.filter((a) => a.tone === "warn").map((a) => a.detail),
    ...sentimentAnoms.filter((a) => a.tone === "warn").map((a) => a.detail),
  ]
    .filter(Boolean)
    .slice(0, 6) as string[];

  const nextTime = [
    ...w.nextTime,
    topCreator
      ? `Pre-seed ${topCreator.name} (and the next efficient creator) before opening the roster.`
      : "Lock the brief and fee ladder two weeks earlier to avoid late pacing.",
    topTheme ? `Lock the “${topTheme.name}” theme into the next creative brief.` : null,
    topFormat ? `SOW should prioritize ${topFormat.postType} packages.` : null,
    funnelAnoms[0]
      ? `Add a mandatory CTA module aimed at the ${funnelAnoms[0].label.replace(/^Drop-off:\s*/i, "")} transition.`
      : "Keep a weekly mid-flight check on the steepest funnel step.",
    platformAnoms.some((a) => /dominance/i.test(a.label))
      ? `Cap ${topPlatform?.platform} at ~45% of posts and force a second channel test cell.`
      : "Keep the winning channel mix; add one controlled test cell only.",
  ]
    .filter(Boolean)
    .slice(0, 6) as string[];

  const recommendations = [
    `Budget call: ${hints.roasUp ? "renew" : "restructure"} this campaign format for ${report.advertiser} — ${hints.roas} ROAS on ${hints.spend}.`,
    lenses
      ? `Measurement call: compare Direct (${lenses.direct.roas}) vs Partner (${lenses.partner.roas}) vs Overlap-adjusted (${lenses.overlap.roas}) before the renew decision.`
      : null,
    topCreator
      ? `Creator call: prioritize ${topCreator.name} and pause sub-1× ROAS partners before the next flight.`
      : "Creator call: rebuild the roster around partners with measurable engagement and click-through.",
    topFormat || topPlatform
      ? `Creative call: brief ${(topFormat?.postType || topPlatform?.platform)}-first packages` +
        (sent ? `, keep sentiment QA (≥${Math.max(50, sent.positivePct - 10)}% positive)` : "") +
        "."
      : "Creative call: require platform-specific assets in the next SOW.",
    funnelAnoms[0]
      ? `Ops call: fix the ${funnelAnoms[0].label} leak with CTA/link QA in the approval checklist.`
      : "Ops call: keep the current approval SLA; it did not block delivery.",
    `Story for stakeholders: ${report.name} is a ${report.goal.toLowerCase()} wrap — lead with ${w.posts ? `${w.posts} posts / ` : ""}${hints.sales} sales / ${hints.eng} engagements` +
      (sent ? ` / ${sent.positivePct}% positive sentiment` : "") +
      `, then the roster lesson.`,
  ].filter(Boolean) as string[];

  const sections: StorySection[] = [
    {
      id: "budget",
      navLabel: "Budget decision",
      title: "01 · Budget decision",
      headline: w.budgetHeadline,
      body: budgetBody,
      bullets: [
        `Recorded vs measured: ${w.kpis[0]?.value ?? "—"} budget · ${hints.spend} spend`,
        `Outcome: ${hints.sales} attributed sales · ${hints.roas} direct ROAS`,
        eff ? `Unit economics: CPC ${eff.cpc} · CPA ${eff.cpa} · CTR ${eff.ctr}` : null,
        lenses
          ? `Lenses: Direct ${lenses.direct.roas} · Partner ${lenses.partner.roas} · Overlap ${lenses.overlap.roas}`
          : null,
        w.peerRank ? `Peer rank: #${w.peerRank} of matched campaigns` : null,
        hints.roasUp
          ? "Recommendation: keep the format; reallocate toward efficient creators."
          : "Recommendation: keep the learning; cut low-ROAS fee packages.",
      ].filter(Boolean) as string[],
      anomalies: [
        ...spendAnomalies,
        ...(w.overlapCampaigns?.length
          ? [
              {
                label: "Overlap window",
                detail: `${w.overlapCampaigns.length} overlapping campaign(s) shared creators — use the overlap-adjusted lens before comparing peers.`,
                tone: "info" as const,
              },
            ]
          : []),
      ],
    },
    {
      id: "delivery",
      navLabel: "Spend & delivery",
      title: "02 · Spend & delivery",
      headline: w.deliveryHeadline,
      body: deliveryBody,
      bullets: [
        ...w.recruitment.map((r) => `${r.label}: ${r.value}${r.sub ? ` (${r.sub})` : ""}`),
        tasks
          ? `Task funnel: ${tasks.submitted} submitted → ${tasks.approved} approved → ${tasks.pending} pending`
          : null,
        w.posts != null ? `Tracked posts published: ${w.posts}` : null,
      ].filter(Boolean) as string[],
      anomalies: [...spendAnomalies, ...cadenceAnomalies].slice(0, 3),
    },
    {
      id: "performance",
      navLabel: "Performance drivers",
      title: "03 · Performance drivers",
      headline: w.performanceHeadline,
      body: performanceBody,
      bullets: [
        ...w.funnel.map((f) => `${f.label}: ${f.value}`),
        engBreak
          ? `Likes ${engBreak.likesLabel} · Comments ${engBreak.commentsLabel} · Shares ${engBreak.sharesLabel}`
          : null,
      ].filter(Boolean) as string[],
      anomalies: [...funnelAnoms, ...cadenceAnomalies].slice(0, 3),
    },
    {
      id: "creators",
      navLabel: "Creator allocation",
      title: "04 · Creator allocation",
      headline: w.creatorsHeadline,
      body: creatorsBody,
      bullets: w.creators.slice(0, 5).map((c) => {
        const bits = [`${c.name}: ${c.sales} sales · ${c.spend} spend · ${c.roas} ROAS`];
        if (c.engRate && c.engRate !== "—") bits.push(`${c.engRate} eng. rate`);
        if (c.followers && c.followers !== "—") bits.push(`${c.followers} followers`);
        return bits.join(" · ");
      }),
      anomalies: creatorAnoms,
    },
    {
      id: "creative",
      navLabel: "Creative readout",
      title: "05 · Creative readout",
      headline: w.creativeHeadline,
      body: creativeBody,
      bullets: [
        ...w.platforms.map((p) => `${p.platform}: ${p.posts} posts (${p.pct}%)`),
        ...(w.postTypes || [])
          .slice(0, 4)
          .map((pt) => `${pt.postType}: ${pt.posts} posts · ${pt.engagementsLabel} eng. · ${pt.roasLabel} ROAS`),
        sent
          ? `Sentiment: ${sent.positivePct}% positive · ${sent.neutralPct}% neutral · ${sent.negativePct}% negative (${sent.total} classified)`
          : null,
        ...(w.themes || []).slice(0, 3).map((t) => `Theme “${t.name}”: ${t.posts} posts`),
        rich && rich.reels
          ? `Reels: ${rich.reels} · ${rich.reelPlaysLabel} plays · ${rich.reelSaves} saves`
          : null,
        rich && rich.stories
          ? `Stories: ${rich.stories} · ${rich.storyViewsLabel} views · ${rich.storyReplies} replies`
          : null,
      ].filter(Boolean) as string[],
      anomalies: [...platformAnoms, ...sentimentAnoms].slice(0, 4),
    },
  ];

  const prompt = `You are writing an executive Campaign Wrap for ${report.advertiser}.

Campaign: ${report.name}
Timeline: ${report.timeline}
Goal: ${report.goal}
Categories: ${report.categories.join(", ") || "n/a"}

Tell the story in this exact order:
1) Budget decision — should we renew, restructure, or stop?
2) Spend & delivery — pacing, hiring, returning creators, task completion
3) Performance drivers — funnel leaks and publishing cadence
4) Creator allocation — who earned efficiency, who burned fee
5) Creative readout — platform mix and content implications

Use concrete numbers from the metrics. Call out anomalies. End with what worked, what didn't, and what to change next time.

Key metrics:
${w.kpis.map((k) => `- ${k.label}: ${k.value} (${k.delta})`).join("\n")}
`;

  const markdown = `# ${report.name}

${takeaway}

${takeawayBody}

## Budget decision
${budgetBody}

## Spend & delivery
${deliveryBody}

## Performance drivers
${performanceBody}

## Creator allocation
${creatorsBody}

## Creative readout
${creativeBody}

## What worked
${worked.map((x) => `- ${x}`).join("\n")}

## What didn't
${didnt.map((x) => `- ${x}`).join("\n")}

## What to change next time
${nextTime.map((x) => `- ${x}`).join("\n")}

## Recommended next actions
${recommendations.map((x, i) => `${i + 1}. ${x}`).join("\n")}
`;

  return {
    takeawayTitle: "CAMPAIGN WRAP · BUDGET DECISION SUMMARY",
    takeaway,
    takeawayBody,
    sections,
    worked,
    didnt,
    nextTime,
    recommendations,
    prompt,
    markdown,
    spendAnomalies,
    cadenceAnomalies,
    funnelAnomalies: funnelAnoms,
    creatorAnomalies: creatorAnoms,
    platformAnomalies: platformAnoms,
  };
}

export function wrapPinFor(report: CampaignReport) {
  return {
    id: `wrap-${report.id}`,
    label: report.name,
    path: `/reports/campaign-wrap/${report.id}`,
  };
}
