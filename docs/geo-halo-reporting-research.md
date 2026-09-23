# GEO + Halo Brand reporting research & UX critique

**Audience:** Lesley (impact.com Brand UX)  
**Date:** 2026-09-23 (updated with local AIM / crawler / TQS sources)  
**Prototype reviewed:** `http://localhost:5173/Datalab-AI/` (Vite live)  
**Claim labels:** **Verified** = read from a cited source or prototype source; **AI interpretation** = synthesis / judgment.

---

## Teach this in 10 minutes

Use this section when you walk someone through GEO / halo / AIM without drowning them in product names.

### The story (≈2 min)

Shoppers increasingly **discover brands inside AI answers** (ChatGPT, Perplexity, Gemini, AI Overviews) instead of only on classic Google results. Sometimes they click a partner link. Often they do not — they absorb a recommendation (**zero-click / clickless**) and buy later. Affiliate programs still pay mostly on **last click**. So high-influence publishers can look “flat” in last-click reports while AI is quietly using their content. **GEO** is the craft of being present and cited in those AI answers. **Halo** is the knock-on lift (branded search, organic, later purchases) that classic last-click never sees.

### The trap (≈2 min)

**Observed participation ≠ causal incrementality.**  
Seeing that an AI bot scraped Wired, or that Wired was mentioned in an AI answer, or that a conversion looks “AI-associated,” does **not** prove Wired *caused* incremental sales. Last-click says who got paid. Observed AI signals say who *showed up in the AI journey*. Causal lift needs holdouts / tests / careful models — and must be labeled as such. Calling every observed retrieval or modeled association “incremental revenue” trains distrust and can overpay.

### What impact.com uniquely joins (≈3 min)

| Layer | What it is | Where brands see it |
|-------|------------|---------------------|
| **Crawler / retrieval telemetry** | Publisher-side: AI bots fetched partner pages (`botfetch` / AI crawler scrape events) | Feeds Index evidence; shaping doc = no attribution in v1 |
| **AI Influence Measurement (AIM)** | Partner-level Index + evidence labels; first activation = **periodic bonus**, not path rewrite | Influence Index, Bonus Planning, Paths (later) |
| **AI Search Visibility (Evertune)** | Brand mentions / SOV in monitored AI answers | AI Search Visibility report |
| **Tracking Quality Score** | Is the advertiser’s conversion/click plumbing healthy enough to trust any of the above? | Trust gate before bonus / path credit |
| **Affiliate paths & payouts** | Contracts, clicks, commissions, Discover / Contracting | Partnership Cloud + TVR / Optimize mocks |

**AI interpretation:** Pure GEO tools own visibility. MTA tools own paid media lift. Networks that only show “AI visibility” still struggle to **pay or recruit** from the same shell. impact.com’s wedge is **visibility + observed retrieval + partner identity + payout / bonus action**.

### Three questions brands should ask (≈3 min)

1. **Where am I visible in AI answers, and which domains cite me?** → AI Search Visibility / GEO.  
2. **Which *contracted partners* have evidence of AI influence (retrievals, grounding, commerce linkage) — and is that Observed or Modeled?** → AI Influence Index (not last-click alone).  
3. **What will I fund next — recruit, deepen, bonus pool, or cut — and is my tracking quality good enough to act?** → Bonus Planning + Total Value desk direction + Tracking Quality Score.

**FigJam teaching board:** [Zero-Click](https://www.figma.com/board/Uy58br2MMA60ySHoSaA4IO/Zero-Click?node-id=0-1)  
**This markdown:** `docs/geo-halo-reporting-research.md`

---

## Plain-language definitions

| Term | Plain meaning | Do not confuse with |
|------|---------------|---------------------|
| **Halo** | Lift that shows up *after* partner content (branded search, organic, later purchases) even when the partner didn’t win last click | Instant last-click revenue |
| **Zero-click / clickless** | User got the recommendation from AI (or SERP) without clicking the partner’s affiliate link | “No influence happened” |
| **AI-assisted** | Journey where AI discovery / referral / citation evidence sits alongside (or before) affiliate activity | Automatically payable attribution |
| **GEO** | Generative Engine Optimization — improving how brands/partners appear in AI answers | Classic SEO only; not the same as affiliate crediting |
| **AI visibility** | Brand/product appears in monitored AI answers (mentions, position, SOV) | Proof that a partner caused a sale |
| **Citation** | Source/URL observed *in an AI-generated answer* | **Retrieval** (bot fetched a page) — AIM charter: do not label retrieval as citation |
| **Observed participation** | We saw a signal: retrieval, AI-origin visit, mention, click | Causal proof the partner moved incremental sales |
| **Incrementality** | Causal lift vs a counterfactual (holdout / test / careful model) | Mere co-occurrence or last-click |
| **Tracking quality** | Health check: is the brand’s tracking set up so clicks/conversions are trustworthy? | A GEO visibility score |

**Verified (AIM Brand UX draft):** Program-level AI-origin activity should be labeled **Observed**; partner-level influence is **evidence-ranked** and sometimes **Modeled** — never imply path attribution until a crediting policy is active.

---

## 1. Executive read

### What Brand operators must decide (GEO era)

Brand operators (Affiliate/Creator Managers, Marketing Directors/Analysts) need to answer:

1. **Where is discovery happening?** AI answers vs classic SERP vs partner content.
2. **What is full partner value?** Last-click revenue + assists + zero-click / citation influence + halo (branded search / organic lift).
3. **Where to fund next?** Recruit / deepen / bonus / media package vs cut underperforming partners.
4. **What is measurable enough to pay on?** Observed traffic/conversions vs modeled influence vs sampled AI mentions — and is tracking healthy enough to trust it?

### What impact.com can uniquely combine

**Verified** (impact.com × Evertune press + help + AIM charter + crawler shaping + prototype claims):

- Affiliate / creator **touchpoints, payouts, contracts, marketplace activation** already live in Partnership Cloud.
- **AI Search Visibility** (Evertune) maps mentions / domains to **partners you can activate**.
- **AIM working direction:** advertiser report + explainable **AI Influence Index**; first commercial activation = **periodic partner bonus** (additive), path-level credit later.
- **Crawler telemetry MVP:** measure AI scrape volume on partner domains (no attribution claims in v1) → later Index / enrichment fuel.
- **Tracking Quality Score:** program-level pass/fail health on conversion methods, landing-page tags, identity signals — trust layer under any AI $ story.
- Prototype directions that **join AI-origin paths with affiliate economics** (AI-Assisted Commerce, Path & Attribution, Bonus Planning, Conversion Paths 4 “Today vs After”).

**AI interpretation:** No pure GEO tool owns partner commission + contracting. No classic MTA tool owns publisher marketplace activation. The white space is **visibility → observed retrieval → partner evidence → payout / budget action in one Brand shell**, gated by tracking quality.

### Top 5 gaps vs best-in-class

| # | Gap | Severity | Basis |
|---|-----|----------|-------|
| 1 | **No single budget decision surface** — many exploratory reports; Media Planner is a stub | Critical | Prototype inventory |
| 2 | **Metric honesty is uneven** — AIM reports label Observed/Modeled; gap “Zero-Click Revenue (Est.)” / Halo $ do not | Critical | Prototype claims vs AIM / Open Attribution framing |
| 3 | **Action loop incomplete** — TVR Monday prep requires Discover / Contracting CTAs; most Optimize reports stop at charts | Critical | `docs/tvr-monday-prep.md` |
| 4 | **Competitor GEO depth** — prompt libraries, multi-engine SOV, citation URLs are industry table stakes; prototype is strong on partnership join, weaker on prompt ops | Major | Industry landscape |
| 5 | **Affiliate peers already ship “AI visibility + partners”** — Awin, CJ, Partnerize, Rakuten+Similarweb narratives are public | Major | Verified competitor pages |

**Gate (preview):** Not handoff-ready. See §6.

---

## 2. What our docs say (Verified summaries)

### Google Doc 1 — `1_Fo5NmbFtrNMbgoJd-IN0auenB7O-t2sYIB1f04xbjc`

**Verified:** Export `?format=txt` returned **HTTP 401** login HTML (2026-09-23). Edit URL not readable without Google auth.  
**Content:** Unavailable. Do not invent claims from this doc.  
**Links:** [export](https://docs.google.com/document/d/1_Fo5NmbFtrNMbgoJd-IN0auenB7O-t2sYIB1f04xbjc/export?format=txt) · [edit](https://docs.google.com/document/d/1_Fo5NmbFtrNMbgoJd-IN0auenB7O-t2sYIB1f04xbjc/edit)

### Google Doc 2 — `1QDmoTLru1oqBgs2JZrM8zsb2wSWD9pd34fkufuDTnko`

**Verified:** Same **HTTP 401** login wall. Content unavailable.  
**Link:** [export](https://docs.google.com/document/d/1QDmoTLru1oqBgs2JZrM8zsb2wSWD9pd34fkufuDTnko/export?format=txt)

### Open Attribution — [openattribution.org/#demo](https://openattribution.org/#demo)

**Verified** from site + methodology FAQ:

| Idea | Summary |
|------|---------|
| Event ladder | **Retrieved → Grounded → Cited → Presented → Engaged** (five events in one session) |
| What works today | Server/CDN can report **retrieval** without agent cooperation |
| What needs adoption | Grounding, citation, presentation, engagement need cooperative agents |
| vs GEO | FAQ: GEO is **probabilistic** (rank/heuristic); Open Attribution aims to be **deterministic** (observe events) |
| Demo UI | Content-owner view shows totals (events, sessions, retrieved/grounded/cited/engaged) + agent mix + top content |

**AI interpretation:** Best-in-class Brand reporting should separate **observed AI retrieval / referral** from **sampled “brand mentioned in answer”** visibility — Open Attribution’s ladder is a useful honesty model for impact.com copy. AIM charter aligns: never call a retrieval a citation.

### Local source A — AI Crawler Telemetry Shaping Doc (+ API Spec v0.5)

**File:** `/Users/lesleylinnett/Downloads/AI Crawler Telemetry - Shaping Doc.pdf` (**Verified** — read fully)

| Lens | Summary |
|------|---------|
| **Problem** | Publishers cannot see how often AI crawlers scrape their pages; impact.com cannot yet measure AI-driven publisher influence from scrape activity. |
| **Objective / MVP** | Cloudflare Worker on partner zones detects likely AI crawler HTML loads → async events to impact ingestion → Avro → GCS → BigQuery. Primary: scrape volume by publisher, crawler, URL, time. |
| **Non-goals (v1)** | No attribution claims; no HTML affiliate-link extraction; no real-time customer reporting; no click/conversion/PageLoad semantics; no generic bot analytics platform. |
| **Decisions (Verified)** | Crawler scrapes only (optional `ai_likely_referral_visit` descoped); Worker in `impact-integration-private`; endpoint on existing tracking app behind dedicated path; dedicated event model (API Spec later stores `Event.type="botfetch"`); store raw IP initially (privacy review pending); Worker filters lightly, **server classifies canonically**; intents include training / inference / ai_search / search_engine / unknown. |
| **Open questions** | Account-scoped auth enforcement; capability scopes across APIs; canonical page-URL field; `cfSignedAgent` plan availability; serving cluster for `/telemetry`; Web Bot Auth server-side validation worth vs CF trust; SLO risk if telemetry shares tracking hot path. |
| **Tab / direction note** | Later notes urge OA-compatible Retrieval Gateway, free partner ingestion for measurement, differentiation in **commerce linkage** not raw bot counting. |

**AI interpretation:** This is the **observed retrieval** pipe. It feeds future Index evidence and OA-style honesty; it does **not** by itself justify bonus or path credit.

### Local source B — AIM Working Group Initial Charter

**File:** `/Users/lesleylinnett/Downloads/AI Influence Measurement Working Group — Initial Charter.pdf` (**Verified** — read fully)

| Lens | Summary |
|------|---------|
| **Purpose** | Define first impact.com product for measuring and activating publisher influence in AI-mediated commerce (4–6 week WG; Product DRI Antoni; sponsor Max). |
| **Working direction** | First release = **advertiser report + AI Influence Index**. First activation = **periodic partner bonus** (monthly/quarterly), additive, does not steal the original conversion winner. Parallel track = event-level path insertion / multi-partner credit. |
| **Product layers** | AI Search Visibility (Evertune) → AI Influence Index → Event-level influence → Multi-partner crediting. |
| **Evidence rules** | Retrieval ≠ citation; Index ≠ transaction attribution; expose sources/coverage/confidence; sparse data → insufficient evidence, not fake low influence; Evertune alone should not initially qualify for compensation. |
| **Decisions for kickoff** | Confirm Index-first product; bonuses first / path later; index eligibility (observed telemetry for compensation?); Evertune role; pilot cohort; owners/cadence. |
| **Open / workstream status** | Telemetry Capture in progress pre-deploy; DS Influence Scoring active (Halo index **2.6x** and ScalePost retrieval–sales correlation **0.2–0.3** cited as early/noisy DS notes — treat as **Verified DS status text**, not production KPIs for Brand UX); Paths early; UX not started (direction only); UI build planned; data platform needs conversion_item_fact history + correlated events. |
| **UX principle (Verified)** | Program AI activity = Observed; partner influence = evidence + grounding + clear inference method. |

**AI interpretation:** Charter is the north-star for prototype AIM reports (Index, Bonus, Path). Prototype “$54.5K” bonus and “1,211” candidate conversions match **sample Brand UX draft numbers in the same PDF**, not live production.

### Local source C — Tracking Quality Score

**File:** `/Users/lesleylinnett/Downloads/tracking-quality-score.md` (**Verified** — read fully)

**Earlier note corrected:** Remote GitHub raw URL previously returned **404** / private repo. We now have this **local markdown** and treat it as the readable source of truth for TQS behavior.

| Lens | Summary |
|------|---------|
| **Problem it solves** | Marketplace trust: is the **advertiser/program** tracking actually set up and working? |
| **Pipeline** | Step 1 `tracking_quality_score_summary` collects facts (rolling **7-day** write window). Step 2 `tracking_quality_score_evaluation` grades a **30-day** read window into booleans per campaign × WEB/APP. |
| **What it judges (examples)** | Tracking domain match; landing-page tag presence (≥1% attributable); verified LPTQ (≥70% efficacy with volume gates); **server_side_conversions** (eligible trackers’ primary method API/batch, adaptive ~1,000-conversion windows); comprehensive conversion tracking; consent mode; custom first-party ID; cross-device identity; APP in-app page tracking / deep linking. |
| **Scope** | CREATOR or AFFILIATE campaigns on Impact network; WEB vs APP evaluated separately. |
| **Not in this doc** | Any GEO / crawler / AIM score math — TQS is plumbing health, not AI influence. |

**AI interpretation:** Before brands pay AI bonuses or trust AI-origin conversion counts, TQS answers “can we trust the underlying conversion facts?” Prototype currently has little/no TQS surface — still a critique gap, but the **source is now Verified locally**.

### Local framing — `docs/tvr-monday-prep.md` (**Verified**)

| Claim | Detail |
|-------|--------|
| Mandate | Total Value Reporting brings **creator upper-funnel metrics into activation and crediting** |
| Shift | Static report → **Intelligence Engine** feeding Discover + Contracting |
| Kill guardrail | Creator payout up while total brand payout flat = net-zero failure; touchpoint viewed but rarely clicked = halt |
| Primary mock | **My Creators → View Performance** must not be a dead end; CTAs to Discover / improve / Contracting |
| Phase 0 proof | 1 insight on 1 report with 1 guided action + exposure readout |

Also notes Confluence Total Value Reporting one-pager + Granola notes (links in file; not re-fetched here).

### Prototype self-claims (framing for critique)

Catalog + pages claim: AI Visibility & zero-click, Halo organic lift, Content Intelligence, Total Value Score pillars, Brand Consensus drift, Influence Weighting Studio, Evertune-powered AI Search Visibility, evidence-ranked AI Influence Index, Bonus Planning simulation, Path & Attribution credit shifts, AI-Assisted Commerce affiliate overlap, Conversion Paths 1–4 including “Today vs After” TVR model. Media Planner subtitle only (“Plan partner media mix…”).

---

## 2b. How the three local sources connect to prototypes and budget decisions

| Source | Feeds which prototype story | Brand budget use | Honesty rule |
|--------|----------------------------|------------------|--------------|
| **Crawler telemetry** | Influence Index “Observed AI Retrievals”; OA-style retrieval ladder | Rank partners with scrape evidence; **not** a payout by itself in v1 | Volume ≠ citation ≠ sale |
| **AIM charter** | AI Search Visibility; Influence Index; Bonus Planning; Path & Attribution; Conversion Paths 4 | Decide **report / simulate bonus / activate bonus / later path credit** | Additive bonus first; Observed vs Modeled labels |
| **Tracking Quality Score** | Trust gate under any commerce KPI (AI-Assisted Commerce, Index commerce linkage) | “Don’t realloc $ if tracking fails basic health” | Pass/fail plumbing ≠ influence score |
| **Affiliate paths & payouts** | AI-Assisted Commerce; Paths; My Creators CTAs | Fund / cut / recruit / contract | Last-click remains baseline until policy changes |

**Budget decision map (teachable):**

1. **Visibility gap** → AI Search Visibility → recruit cited domains.  
2. **Partner AI evidence** → Influence Index (retrieval + grounding + coverage) → deepen or bonus-eligible list.  
3. **Program AI commerce** → AI-Assisted Commerce / AI-origin observed metrics → defend ROI when last-click shrinks.  
4. **Pay differently?** → Bonus Planning (simulated → active) or Paths 4 policy compare — never unlabeled “ZC Revenue (Est.)”.  
5. **Trust the numbers?** → Tracking Quality Score criteria on the program.

---

## 3. Industry landscape

Only players with **Verified** public proof. Screenshots saved under `docs/research-assets/` when the public page rendered chart/dashboard UI.

| Player | Job-to-be-done | Decision supported | Proof URL | Screenshot |
|--------|----------------|--------------------|-----------|------------|
| **Evertune** | Measure unaided AI Brand Score / visibility / sources across models | GEO investment & competitive SOV | [AI Brand Index](https://www.evertune.ai/platform/ai-brand-index), [metrics docs](https://docs.evertune.ai/en/articles/12271101-evertune-metrics) | Text-heavy page (no live chart in capture) — [png](research-assets/evertune-ai-brand-index.png) · use page link |
| **Profound** | Answer-engine visibility, SOV, citations, sentiment, agent analytics | Where to create/publish for AEO | [Answer Engine Insights](https://www.tryprofound.com/features/answer-engine-insights) | Not captured (login/marketing; link only) |
| **Peec AI** | Prompt-level Visibility / Position / Sentiment + actions | Prioritize prompts & sources | [peec.ai](https://www.peec.ai/) | **Yes — chart mock** [png](research-assets/peec-ai-homepage.png) |
| **Scrunch** | AI search visibility + agent/crawler readiness | Technical + visibility ops | [scrunch.com](https://www.scrunch.com/) | Link only |
| **AthenaHQ** | Multi-LLM visibility, citations, GEO workflow / command center | Exec SOV + content/citation actions | [athenahq.ai](https://www.athenahq.ai/) | Link only |
| **Brandlight** | Enterprise AI visibility + publisher/partnership intelligence | Budget across regions/brands/publishers | [brandlight.ai](https://brandlight.ai/) | Link only |
| **Similarweb** | AI Brand Visibility + **AI-referred traffic** mix | Visibility *and* traffic from LLMs | [aisearch.similarweb.com](https://aisearch.similarweb.com/) | **Yes — chart mock** [png](research-assets/similarweb-ai-search.png) |
| **SEMrush** | AI Overview / multi-platform visibility in SEO suite | SEO+AIO coverage vs competitors | [Semrush AIO tools](https://www.semrush.com/blog/semrush-tools-to-monitor-ai-overviews/) | Link only |
| **Ahrefs** | Brand Radar: AI Overview mentions + web visibility | Brand mention / AIO ownership trends | [AIO correlation study](https://ahrefs.com/blog/ai-overview-brand-correlation/) | Link only |
| **Conductor** | AI Search Performance: mentions, citations, fan-out, SOV | Content/AEO program cadence | [docs](https://www.conductor.com/docs/intelligence/ai-search-performance/) | Link only |
| **BrightEdge** | Multi-engine AI Catalyst / GEO analytics | SEO org AI Overview + LLM strategy | [BrightEdge GEO guide](https://www.brightedge.com/ultimate-guide-to-generative-engine-optimization-by-BrightEdge) | Link only |
| **Northbeam** | MTA + MMM + incrementality on paid media | Budget reallocation with causal lift | [Incrementality](https://www.northbeam.io/products/incrementality) | Link only |
| **Triple Whale** | Ecommerce MTA / MMM / GeoLift (Compass) | DTC media mix | [vs Northbeam](https://www.triplewhale.com/blog/triple-whale-vs-northbeam) | Link only |
| **Rockerbox** | Omnichannel MTA + geo/DiD incrementality + MMM calibration | Cross-channel credit & tests | [MTA product](https://www.rockerbox.com/multi-touch-attribution-software) | [png](research-assets/rockerbox-mta.png) |
| **Awin** | **AI Visibility** report: brand + publisher content in AI discovery | Partner investment before click | [Help: Work smarter with AI](https://help.awin.com/docs/work-smarter-with-ai) · [ScalePost partnership PR](https://www.globenewswire.com/news-release/2026/06/30/3319734/0/en/Awin-expands-discovery-intelligence-as-AI-reshapes-how-consumers-find-brands.html) | Link only |
| **CJ** | Managed AI Visibility & Optimization (measure + activate publishers) | GEO via affiliate partners | [CJ announcement](https://junction.cj.com/article/cj-announces-ai-visibility-and-optimization-solution) | Link only |
| **Partnerize** | VantagePoint: AI-mediated influence → conversions; HaloIndex / Partner Halo Effect | Pay / fund on zero-click influence | [VantagePoint advertisers](https://partnerize.com/vantagepoint-advertisers) | **Yes — dashboard mock** [png](research-assets/partnerize-vantagepoint.png) |
| **Rakuten Advertising** | Similarweb LLM visibility in affiliate analytics (select clients) | Visibility tied to affiliate performance | [Rakuten × Similarweb PR](https://rakutenadvertising.com/en-uk/media-and-press/rakuten-advertising-and-similarweb-power-llm-visibility-and-performance-intelligence-for-brands/) | Link only |
| **impact.com** | Evertune AI Brand Score + Domain Mentions **inside** platform + Partner Connect activation | Recruit / RFP cited publishers | [Press](https://impact.com/press-releases/impact-com-evertune-partnership-ai-search/) · [Opportunities report help](https://help.impact.com/brand/what-would-you-like-to-learn-about/performance-program/performance-program-reports/competitive-insights/ai-search-visibility/ai-search-opportunities-report) | Link only |

**Not verified as shipping GEO+affiliate joined reporting:** public CJ Insights remains classic performance; MTA tools above are paid-media, not partner-marketplace. Treat “industry-first” marketing language as **vendor claim**, not independent audit.

**Industry cluster vs impact.com wedge (AI interpretation):** Cluster A = GEO visibility vendors. Cluster B = MTA/incrementality for paid media. Cluster C = affiliate networks adding AI visibility narratives. **impact.com wedge** = Cluster C + own retrieval telemetry + Index/bonus policy + contracting/activation + tracking-quality trust — in one Brand operator workflow.

### Expanded competitors (Verified addendum — 2026-09-23)

FigJam branch **9. COMPETITOR ANALYSIS** expanded with Measure / Buyer / Decision / Blind spot vs affiliate+AI join / Proof for each player. Screenshots under `docs/research-assets/` + uploaded to FigJam (marketing pages unless noted).

| Player | Cluster | What they measure | Who buys | Decision supported | Blind spot vs affiliate+AI join | Proof URL | Screenshot |
|--------|---------|-------------------|----------|--------------------|--------------------------------|-----------|------------|
| **Profound** | A — GEO | Answer-engine visibility, SOV, citations, sentiment, agent analytics | SEO / brand / AEO | Where to create/publish for AEO | No partner commission or contracting | [Answer Engine Insights](https://www.tryprofound.com/features/answer-engine-insights) | [png](research-assets/profound-answer-engine.png) |
| **Scrunch** | A — GEO | AI visibility + agent readiness; AXP serves AI-optimized content to agents | SEO / eng / GEO | Technical + visibility ops | Site/agent experience ≠ marketplace payout | [scrunch.com](https://www.scrunch.com/) | [png](research-assets/scrunch-homepage.png) |
| **AthenaHQ** | A — GEO | Multi-LLM visibility, citations, prompt intel, ACE citation probability | SEO / content / GEO | Exec SOV + citation actions | GEO command center — no affiliate graph | [athenahq.ai/platform](https://athenahq.ai/platform) | [png](research-assets/athenahq-platform.png) |
| **Brandlight** | A — GEO (+ publisher intel) | Enterprise AI visibility + publisher/partnership intelligence | Brand / partnerships / agencies | Budget across regions/brands/publishers | Publisher intel ≠ impact Index/bonus/TQS | [Partnerships](https://www.brandlight.ai/product/partnerships) | [png](research-assets/brandlight-homepage.png) |
| **Goodie AI** | A — GEO | Mentions/citations/sentiment/SOV + AI referral attribution / agentic commerce SKU | Enterprise brand / retail | Closed-loop AEO + AI search revenue | Brand AEO stack — not affiliate payouts | [AI visibility](https://higoodie.com/features/ai-visibility-monitoring/) | [png](research-assets/goodie-ai-visibility.png) |
| **OtterlyAI** | A — GEO | Mentions, citations, sentiment, SOV across major AI engines | SEO / agencies | Daily prompt monitoring & citation gaps | SEO analytics — no affiliate activation | [AI Search Analytics](https://otterly.ai/features/ai-search-analytics) | [png](research-assets/otterly-ai-analytics.png) |
| **SE Ranking** | A — GEO | AI Results Tracker: AIO/ChatGPT/Gemini/Perplexity mentions & links | SEO suites | SEO+AIO coverage vs competitors | Rank-tracker add-on | [AI Overviews Tracker](https://seranking.com/ai-overviews-tracker.html) | [png](research-assets/se-ranking-aio.png) |
| **Clearscope** | A — GEO | Prompt Tracking mention % (ChatGPT/Gemini/Claude) + content loop | Content / SEO | Close citation gaps via content grading | Content workflow — not affiliate join | [Expand / Prompt Tracking](https://www.clearscope.io/product/expand) | [png](research-assets/clearscope-prompt-tracking.png) |
| **Conductor** | A — GEO | AI Search Performance: mentions, citations, fan-out, SOV | Enterprise SEO | Content/AEO program cadence | Enterprise SEO — no partner payouts | [docs](https://www.conductor.com/docs/intelligence/ai-search-performance/) | [png](research-assets/conductor-ai-search.png) (docs; link primary) |
| **BrightEdge** | A — GEO | Multi-engine GEO / AI Catalyst narrative | Enterprise SEO | AI Overview + LLM strategy | SEO platform GEO | [GEO guide](https://www.brightedge.com/ultimate-guide-to-generative-engine-optimization-by-BrightEdge) | [png](research-assets/brightedge-geo.png) |
| **Ahrefs Brand Radar** | A — GEO | Brand mentions/citations across AIO, ChatGPT, Perplexity, Gemini, Copilot | SEO / brand | Brand mention & AIO ownership trends | SEO index scale — no affiliate contracts | [Brand Radar](https://ahrefs.com/brand-radar) | [png](research-assets/ahrefs-brand-radar.png) |
| **Semrush** | A — GEO | AI Overview / multi-platform visibility in SEO suite | SEO teams | SEO+AIO coverage | Suite feature — not partner activation | [AIO tools blog](https://www.semrush.com/blog/semrush-tools-to-monitor-ai-overviews/) | [png](research-assets/semrush-aio-tools.png) (blog; link primary) |
| **Adobe Analytics** | B — AI traffic | Referrer type “Conversational AI tools” (ChatGPT, Perplexity, Claude…) | Analytics / brand web | Report AI-referred visits/conversions | Site analytics — no partner contracts | [AI traffic docs](https://experienceleague.adobe.com/en/docs/analytics/technotes/ai-traffic) | [png](research-assets/adobe-ai-traffic.png) (docs; link primary) |
| **ChatGPT Search referrals** | B — signal | `utm_source=chatgpt.com` on referral URLs | Publishers / SEO / analytics | Track clicked AI referrals in GA4/Adobe | Clicked only — misses zero-click; no affiliate join | [OpenAI Publishers FAQ](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq) | Link only |
| **Open Attribution** | B — honesty | Retrieved → Grounded → Cited → Presented → Engaged ladder | Publishers / platforms | Separate observed retrieval from probabilistic GEO | Honesty model — not Brand affiliate desk | [Demo](https://openattribution.org/#demo) | [png](research-assets/openattribution-demo.png) |
| **ScalePost** | B — publisher | AI citations, bot crawl, AI-surface presence (Perplexity Publisher Program analytics partner) | Publishers / content ops | See if/how AI cites & crawls content | Publisher analytics — not Brand activation | [About](https://www.scalepost.ai/about-us) | [png](research-assets/scalepost-about.png) |
| **AlsoAsked** | — excluded | People Also Ask / intent maps only | SEO research | Prompt/content research input | **Not** an AI mention/citation tracker — listed to avoid category confusion | [alsoasked.com](https://alsoasked.com/) | N/A |

**Already on board (enriched, not duplicated above):** Peec, Similarweb, Evertune, Partnerize, Awin, CJ, Rakuten×Similarweb, impact.com shipping story, Northbeam, Triple Whale, Rockerbox.

**Skipped / not treated as verified GEO+affiliate products:** Perplexity’s own public publisher analytics UI (program exists; analytics via ScalePost / partner terms, not a general Brand product).

---

## 4. What best-in-class looks like for budget decisions

**AI interpretation** (derived from Verified industry patterns + AIM + OA honesty model — not a PRD):

| Layer | Best-in-class pattern | Budget action it unlocks |
|-------|----------------------|---------------------------|
| **A — AI presence** | Prompt/category SOV, position, sentiment, cited URLs/domains, engine split | Fund content / PR / partner placements that close citation gaps |
| **B — Observed AI commerce** | AI-origin visits, PDP, conversions; referral traffic by LLM (Similarweb-style) | Defend program ROI when last-click shrinks |
| **C — Partner join** | Map cited domains ↔ contracted partners + net-new recruit list (impact/Awin/CJ pattern) | Discover / Contract / bonus the right publishers |
| **D — Path honesty** | Side-by-side last-click vs assist vs citation-influenced credit; Observed vs Modeled badges | Change crediting policy without fake certainty |
| **E — Halo / incrementality** | Time-lagged branded search / organic lift *or* holdout/MMM — labeled method | Justify upper-funnel creator spend |
| **F — Decision desk** | One “fund / cut / bonus / recruit” queue with $ and confidence | Weekly ACM budget meeting |
| **G — Tracking trust** | Program TQS / server-side conversion health before acting on AI $ | Avoid reallocating on broken plumbing |

**AI interpretation — impact.com target state:** Win on **C+D+F+G** (marketplace + path + action + trust). Partner or buy **A**; instrument **B** via advertiser AI-origin + crawler retrieval; treat **E** as optional Phase 2 with methodology disclosure. AIM charter + Open Attribution ladder = honesty vocabulary; Evertune remains the visibility engine already under contract.

---

## 5. Prototype inventory

What each surface **claims to show** (Verified from `optimizeCatalog.v2.ts`, measurement pages, `claudeInfluenceMeasurements.ts`, `conversionPaths.ts`, `AiAssistedCommerceReportPage.v5.tsx`, TVR pages). Metrics are **prototype mock data**, not production facts.

| Report | Route | What it shows | Actionability today |
|--------|-------|---------------|---------------------|
| **AI-Assisted Commerce** | `/optimize/measurements/ai-assisted-commerce` | AI-assisted revenue/conversions/share/AOV; **AI+Affiliate vs AI-only** revenue split; commission paid; common AI paths | Strongest “budget story” mock; Journey Mix / Products are placeholders |
| **AI Visibility** | `…/ai-visibility` | Visibility index, citations, **Zero-Click Revenue (Est.)**, partner AI scores, ZC vs last-click chart | Partner table; no Discover CTA |
| **Halo Effect** | `…/halo-effect` | Organic/branded lift, halo revenue, lag by creator tier, campaign halo table | Tier reallocation story; method not disclosed |
| **Content Intelligence** | `…/content-intelligence` | Content AI index rate, platform × status matrix, ZC revenue est. | Briefing partners on formats |
| **Total Value Score** | `…/total-value-score` | 1000-pt score across Conversion / Brand / AI / Multi-touch | Scoreboard; not a funding queue |
| **Brand Consensus** | `…/brand-consensus` | Consensus score, semantic drift alerts, authority sources | Narrative hygiene, weak budget link |
| **Influence Weights** | `…/influence-weights` | Sliders for last-click / brand / AI / multi-touch | Policy studio; needs live score response |
| **AI Search Visibility** | `…/ai-search-visibility` | Evertune-powered SOV, opportunities, top cited domains; **separates visibility from proven influence** | Closest to shipped product narrative |
| **AI Influence Index** | `…/ai-influence-index` | Program AI activity (Observed) + partner evidence index + notice that **no pay without policy** | Best honesty model in set (matches AIM charter) |
| **Bonus Planning** | `…/bonus-planning` | Simulated $54.5K pool, weights, eligible partners | Direct funding sim — tied to Index (sample numbers also in AIM UX draft) |
| **Path & Attribution** | `…/path-attribution` | AI-origin path mix (n=1,211), credit shift vs last-click | Explains under-credit; observational |
| **Conversion Paths 1** | `/optimize/conversion-paths-1` | Multi-touch influencer/affiliate/AI paths | Storyboard |
| **Conversion Paths 2** | `…-2` | Citation “winner” (Wired.com) journey | Storyboard |
| **Conversion Paths 3** | `…-3` | Multi-citation strength | Storyboard |
| **Conversion Paths 4** | `…-4` | **Today (last-click) vs After (TVR citation)** | Best teaching artifact for GEO crediting |
| **Media Planner** | `/optimize/media-planner` | Catalog **stub** only | Missing decision desk |
| **My Creators / View Performance** | `/partners/my-creators` (+ `…/performance`) | Roster + **TVR insight injection** CTAs (Discover / improve / Contracting) | Matches Monday prep action pattern |
| Other Optimize stubs | total-value, incrementality, halo-lift, etc. | Subtitle-only stubs | Not reviewable as reports |

**IA note (Verified):** Measurements & Signals duplicates Exposure “AI Visibility”; Planning hosts Influence Weighting + Media Planner stub.

---

## 6. UX critique — GEO / Halo / AI-Assisted Brand reporting

Sources: Open Attribution demo/methodology; `docs/tvr-monday-prep.md`; impact.com × Evertune public materials; **AIM charter + Brand UX draft**; **crawler telemetry shaping/API**; **local Tracking Quality Score markdown**; **prototype self-claims**. Google Docs remain unavailable.  
Artifacts reviewed: Brand Optimize measurement pages + Conversion Paths 1–4 + Media Planner stub + My Creators / View Performance (source + live base URL).

### Coverage matrix

| Framing item | Status | Where in mocks | Gap / risk | Severity |
|---|---|---|---|---|
| Full partner value beyond last-click (TVR mandate) | partial | Conversion Paths 4; Path & Attribution; AI-Assisted Commerce; Halo | Spread across many reports; no single “total value for budget” desk | Critical |
| Analytics → Discover / Contracting action (TVR) | partial | My Creators View Performance; Campaign Wrap injection | Optimize measurement reports largely lack CTAs / deep-links | Critical |
| Kill: payout up without brand value | missing | — | No guardrail UI or “net-zero failure” readout | Critical |
| Separate visibility vs proven influence | addressed | AI Search Visibility intro; Influence Index evidence notice | Gap reports still show “ZC Revenue (Est.)” without same labels | Major |
| Observed AI retrieval / event honesty (OA ladder + AIM) | partial | Index “AI Retrievals”; OA not named in UI | No retrieved/grounded/cited/engaged vocabulary; risk of overclaim | Major |
| Cite domains → activate partners (Evertune/impact shipping story) | partial | AI Search Visibility opportunities + domains | Prototype doesn’t deep-link to Partner Connect / RFP | Major |
| Zero-click / citation in path | addressed | Paths 2–4; Path Attribution | Multiple numbered “Conversion Paths” confuse operators | Major |
| Halo / organic lift for creators | partial | Halo Effect report | Method, baseline, confidence missing — budget risk | Major |
| Configurable crediting / bonus policy | partial | Influence Weights; Bonus Planning | Weights don’t clearly write to live payouts; Bonus is “Simulated” | Major |
| Media mix / GEO budget planner | missing | Media Planner stub | No funding UI | Critical |
| Tracking Quality Score trust | missing in UI | — | **Source now Verified locally**; still no TQS in Brand Optimize mocks | Major* |
| Brand DS report chrome | partial | `ReportPageShell` / Styleguide V2 tokens | AIM chrome + Claude-ported density; some invented KPI patterns | Minor |

\*Raised from Minor → Major for product honesty: TQS is a real internal capability; prototypes that show AI $ without a trust gate overclaim readiness.

### Keep

- **AI Influence Index evidence notice** — Observed vs modeled; no pay without policy (**Verified** copy in source; matches AIM charter).
- **AI Search Visibility** separating visibility from Influence Index (**Verified**).
- **AI-Assisted Commerce affiliate economics** — AI+Affiliate vs AI-only + commission (**Verified**).
- **Conversion Paths 4 Today vs After** — clearest education on last-click blindness.
- **Bonus Planning** as an explicit funding simulation fed by Index (aligns with AIM first activation).
- **My Creators → View Performance** action pattern aligned to TVR Monday prep.

### Challenge

- **Report sprawl** (10+ measurement concepts + 4 path variants + stubs) blocks Brand operator JTBD: one weekly budget decision.
- **Estimated zero-click $ and halo $** without methodology badges will train distrust when real data arrives.
- **Media Planner stub** leaves Planning empty while competitors pitch “influence → compensation.”
- **Partnerize / Awin / CJ** already message the same Brand story publicly — prototype must show a sharper **impact-only** join (activation + payout + path + retrieval telemetry), not more vanity SOV.
- Feature-as-goal risk: Total Value Score / Brand Consensus polish without funding outcomes.
- **Crawler MVP non-goals** say no customer reporting in v1 — UI must not imply live retrieval counts are production-ready until telemetry ships.

### Marketplace / DS

- **Brand lens:** Primary users are operators defending partnership ROI and reallocating creator/affiliate budget under GEO. Surfaces must answer “fund / cut / recruit / bonus” with confidence labels.
- **Partner lens (dual-marketplace risk only):** Bonus / citation-winner / HaloIndex-style pay can create **Publisher vs Brand** fights if Partners cannot see evidence or if zero-click pay double-counts last-click. Index notice is good; Partner-facing transparency not in these Brand mocks.
- **Design system:** Reuse `ReportPageShell`, filters, chart tokens (Styleguide V2). Gaps: Claude AIM context strip, multi-report “NEW” Conversion Paths clones, stub pages that look like finished reports.

### Gate recommendation

- [ ] Ready for `prototype-handoff` (no open Critical, or residual risk accepted)
- [x] **Revise mocks — then re-run `ux-critique`**
- [ ] Back to `ideate` (need more directions)

**Honesty:** Exploratory / mid-Ideate. Strong raw material (especially AIM honesty + AI-Assisted Commerce + Paths 4). **Not handoff-ready** until Critical items collapse into one Brand decision desk with action CTAs, metric labeling, and an explicit tracking-quality / evidence gate.

---

## 7. Recommended next report set (prioritized)

Tied to data impact.com is likely to have or already joins: **affiliate touchpoints & payouts**, **Evertune mention/domain signals**, **AI-origin web observations** (where instrumented), **publisher retrieval telemetry** (MVP), **partner identity / contracts**, **tracking quality evaluation**. Actions > vanity.

| Priority | Report / surface | Data inputs | Brand action |
|----------|------------------|-------------|--------------|
| **P0** | **Partnership Total Value Desk** (replace Media Planner stub) | Last-click revenue + assists + AI-origin conversions + Evertune domain overlap with partners + commissions + TQS status | Fund / cut / bonus / recruit queue; one page for ACM weekly |
| **P0** | **AI Search → Activate** (productionize Search Visibility) | Evertune mentions/domains ↔ partner graph | Deep-link Discover / RFP / Partner Connect |
| **P0** | **Crediting honesty compare** (ship Paths 4 pattern once) | Same journey under last-click vs assist vs citation-influenced policy | Policy change proposal with $ delta |
| **P1** | **AI-Assisted Commerce** (keep) | AI-origin sessions × affiliate touch × payout | Justify program when last-click declines; spot unpaid AI-only revenue |
| **P1** | **Influence Index + Bonus** (keep as pair) | Observed retrieval/visits + modeled partner score | Optional AI evidence bonus — Simulated until policy on |
| **P1** | **Tracking Quality badge / gate** | TQS evaluation booleans for the program | Block or warn before bonus activation if server-side / LPTQ fails |
| **P2** | **Halo with method card** | Branded search / organic vs creator publish lag (if data exists) | Upper-funnel creator funding; else park |
| **P2** | **Content / Consensus** | Optional | Only if it feeds Activate list — else deprioritize |
| **Park** | Conversion Paths 1–3 as separate nav items; Total Value Score vanity; unlabeled ZC $ | — | Fold into P0 desk or delete |

**Do not ship:** Undisclosed “Zero-Click Revenue (Est.)” as a primary KPI; retrieval counts labeled as citations; Index presented as transaction attribution.

---

## 8. Sources (URLs + local files)

### Required / framing
- Google Doc 1 (login-walled): https://docs.google.com/document/d/1_Fo5NmbFtrNMbgoJd-IN0auenB7O-t2sYIB1f04xbjc/edit  
- Google Doc 2 (login-walled): https://docs.google.com/document/d/1QDmoTLru1oqBgs2JZrM8zsb2wSWD9pd34fkufuDTnko/edit  
- Open Attribution demo: https://openattribution.org/#demo  
- **Tracking Quality Score (local, Verified):** `/Users/lesleylinnett/Downloads/tracking-quality-score.md`  
  - Remote raw URL previously 404 / private: `https://raw.githubusercontent.com/ImpactInc/scoring/main/docs/features/tracking-quality-score.md` — do not treat remote as readable from this environment  
- **AI Crawler Telemetry (local, Verified):** `/Users/lesleylinnett/Downloads/AI Crawler Telemetry - Shaping Doc.pdf`  
- **AIM Working Group charter (local, Verified):** `/Users/lesleylinnett/Downloads/AI Influence Measurement Working Group — Initial Charter.pdf`  
- Local: `docs/tvr-monday-prep.md`  
- FigJam teaching board: https://www.figma.com/board/Uy58br2MMA60ySHoSaA4IO/Zero-Click?node-id=0-1  

### impact.com
- https://impact.com/press-releases/impact-com-evertune-partnership-ai-search/  
- https://help.impact.com/brand/what-would-you-like-to-learn-about/performance-program/performance-program-reports/competitive-insights/ai-search-visibility/ai-search-opportunities-report  

### GEO / AI visibility
- https://www.evertune.ai/platform/ai-brand-index  
- https://docs.evertune.ai/en/articles/12271101-evertune-metrics  
- https://www.tryprofound.com/features/answer-engine-insights  
- https://www.peec.ai/  
- https://www.scrunch.com/  
- https://www.athenahq.ai/  
- https://brandlight.ai/  
- https://aisearch.similarweb.com/  
- https://www.semrush.com/blog/semrush-tools-to-monitor-ai-overviews/  
- https://ahrefs.com/blog/ai-overview-brand-correlation/  
- https://www.conductor.com/docs/intelligence/ai-search-performance/  
- https://www.brightedge.com/ultimate-guide-to-generative-engine-optimization-by-BrightEdge  

### Attribution / incrementality / AI traffic honesty
- https://www.northbeam.io/products/incrementality  
- https://www.triplewhale.com/blog/triple-whale-vs-northbeam  
- https://www.rockerbox.com/multi-touch-attribution-software  
- https://openattribution.org/#demo  
- https://experienceleague.adobe.com/en/docs/analytics/technotes/ai-traffic  
- https://help.openai.com/en/articles/12627856-publishers-and-developers-faq  
- https://www.scalepost.ai/about-us  

### Affiliate networks
- https://help.awin.com/docs/work-smarter-with-ai  
- https://www.globenewswire.com/news-release/2026/06/30/3319734/0/en/Awin-expands-discovery-intelligence-as-AI-reshapes-how-consumers-find-brands.html  
- https://junction.cj.com/article/cj-announces-ai-visibility-and-optimization-solution  
- https://partnerize.com/vantagepoint-advertisers  
- https://rakutenadvertising.com/en-uk/media-and-press/rakuten-advertising-and-similarweb-power-llm-visibility-and-performance-intelligence-for-brands/  

### Expanded GEO / AI visibility (addendum)
- https://www.tryprofound.com/features/answer-engine-insights  
- https://www.scrunch.com/  
- https://athenahq.ai/platform  
- https://www.brandlight.ai/product/partnerships  
- https://higoodie.com/features/ai-visibility-monitoring/  
- https://otterly.ai/features/ai-search-analytics  
- https://seranking.com/ai-overviews-tracker.html  
- https://www.clearscope.io/product/expand  
- https://www.conductor.com/docs/intelligence/ai-search-performance/  
- https://www.brightedge.com/ultimate-guide-to-generative-engine-optimization-by-BrightEdge  
- https://ahrefs.com/brand-radar  
- https://www.semrush.com/blog/semrush-tools-to-monitor-ai-overviews/  

### Screenshots captured
- `docs/research-assets/peec-ai-homepage.png`  
- `docs/research-assets/similarweb-ai-search.png`  
- `docs/research-assets/partnerize-vantagepoint.png`  
- `docs/research-assets/evertune-ai-brand-index.png` (marketing copy; **no chart** in viewport)  
- Expanded addendum: `profound-answer-engine.png`, `scrunch-homepage.png`, `athenahq-platform.png`, `brandlight-homepage.png`, `goodie-ai-visibility.png`, `otterly-ai-analytics.png`, `se-ranking-aio.png`, `clearscope-prompt-tracking.png`, `conductor-ai-search.png`, `ahrefs-brand-radar.png`, `semrush-aio-tools.png`, `brightedge-geo.png`, `northbeam-incrementality.png`, `triple-whale-vs-northbeam.png`, `rockerbox-mta.png`, `openattribution-demo.png`, `adobe-ai-traffic.png`, `scalepost-about.png` (all also uploaded into FigJam section 9)

### Prototype
- Base: http://localhost:5173/Datalab-AI/  
- Key routes under `#/optimize/measurements/*`, `#/optimize/conversion-paths-*`, `#/partners/my-creators`

---

*End of document. Not committed.*
