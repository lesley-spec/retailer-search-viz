# ADR: Curated reports + Ask Impact (separate, integrated)

**Status:** Accepted direction (pending squad alignment session)  
**Date:** 2026-09-22  
**Audience:** GenAI PM, DataViz / Reporting, Data Science PM, UX  
**Related:** [TTPI-800](https://impact.atlassian.net/browse/TTPI-800) · [UX-644](https://impact.atlassian.net/browse/UX-644) · [PIPELINE TEST — Brand AI prompt-generated reports](https://impact.atlassian.net/wiki/spaces/ux/pages/6663995400) · Granola *AI Summaries / Reporting* (2026-09-16) · Figma [DataViz — Reporting — 2](https://www.figma.com/design/i4A9HaitFCwAd1hx9cYdpm/DataViz---Reporting---2)

---

## Decision (one sentence)

**DataViz keeps authoring and shipping durable, navigable reports** (e.g. Partner Dashboard in side nav). **GenAI keeps Ask Impact as the conversational surface** (sidebar + full screen). Users **interact on top of reports** — ask, refine, duplicate, make their own — through Ask Impact and report-scoped AI affordances that hand off into that same chat system.

We will **not** replace reports with chat-only, and we will **not** build a second competing chatbot inside Viz.

---

## Context

| Squad | Surface | Owns | User job |
|-------|---------|------|----------|
| **GenAI** | Ask Impact (sidebar + full screen) | Conversation, routing, skills, artifacts, history | “I don’t know which report — ask / build me a view.” |
| **DataViz** | Partner Dashboard, benchmarks, wraps, etc. in nav | Report craft, layout, widgets, filters, story structure | “I open my known report — understand this view, then dig in or make it mine.” |

Ask Impact already answers data questions and can return charts. TTPI-800 is shaping **dashboard creation through Ask Impact**, with **Viz owning composition** (placement, sizing, reporting logic) — not a separate Viz chat product.

The open product question this ADR closes: do we collapse everything into Ask Impact, or keep DataViz reports as first-class destinations with AI layered on?

---

## Canonical example — Partner Dashboard

1. DataViz ships **Partner Dashboard** into side nav (easy, repeatable access).
2. User opens it like any report — KPIs, charts, tables already curated.
3. **On top of that report**, they can:
   - Read an AI summary bound to current filters
   - Ask follow-ups scoped to this view
   - Change filters / regenerate sections
   - **Duplicate and make it theirs** (edit prompt / layout / save)
4. Cross-cutting questions (“find partners like these to recruit”) **hand off to Ask Impact** with a context package — they do not silently expand scope inside the report agent.

---

## Why this path (rationale)

### R1 — Different jobs need different surfaces

| Job | Best surface |
|-----|----------------|
| Ambient monitoring, shared team truth, Monday ritual, high-density comparison | **Curated report** |
| Ad-hoc question, exploration, “build me something” | **Ask Impact** |

- Yellowfin (2026): conversational analytics = exploration; dashboards = accountability / sign-off.
- Mantlr (2026): pure chat is niche; pure dashboards are dated; **hybrid is dominant**.
- Gartner ABI (2025): time in curated dashboards is **complemented** by conversational insights — not deleted.

### R2 — Chat is not analytics; reports carry governance and craft

A chatbot alone does not encode metric definitions, module priority (e.g. hide campaign section when empty), narrative order, or DS-controlled story (pre-generated Creator Benchmark summaries).

- Knowi: *“The mistake isn’t using chat. The mistake is treating chat as analytics.”*
- Omni / OvalEdge (2026): most AI BI failures are **context / semantic-layer** failures, not model quality.
- Meeting 2026-09-16: **~90% of users** should experience a **published report**, not a prompt UI; Edit prompt is for power users (~10%).

### R3 — Market leaders ship two scopes of the same AI

| Platform | Explore / full chat | Report-bound |
|----------|---------------------|--------------|
| **Power BI** (closest twin) | Standalone full-screen Copilot — any report/model you can access | Copilot **pane** scoped to the **open report**; authors still build reports |
| ThoughtSpot | Spotter home | Spotter on Liveboard viz; pin back; Reset to viz |
| PostHog | Always-on AI sidebar | Discuss-on-report + suggested prompts (cited in our meeting) |
| Tableau Pulse | Agent across metric groups | Ask on a metric + citations |
| Looker (2026) | Conversational Analytics / agents | **Dashboard Agents** inside existing dashboards |
| GA / Adobe | Ask Advisor / broader AI | AI Overviews / Intelligent Captions **on the report**, filter-bound |

**Nobody serious killed the report to celebrate the chat box.**

### R4 — Squad ownership matches how the product scales

- GenAI optimizes conversation quality, safety, memory, routing, artifacts.
- DataViz optimizes report IA, viz grammar, canvas performance, filter semantics, domain storytelling.

**TTPI-800** (labels: `primary_genai` + `primary_data_visualization`):

- Ask Impact = **single conversational surface** for dashboard generation/refinement.
- Viz owns widget placement, sizing, responsiveness, reporting-specific logic.
- Explicitly rejects a **separate AI chat surface inside Viz**.

### R5 — Trust requires a report contract

AI narrative must bind to current filters or show a **stale** state (Adobe Intelligent Captions; Power BI Smart Narrative vs ignored manual Copilot refresh). Chat threads hide “what am I looking at?” Reports make provenance visible (date, partners, region, generated-at).

Empathize board already verified this for GA / Adobe / PBI / Tableau Pulse (Figma Research). RPT-24218: DS pre-gen quarterly is valid baseline; UX must not leave prose that disagrees with interactive filters.

### R6 — Adoption: land somewhere known, then go further with AI

Blank-box NLQ fails non-power users. Nav reports give a door. “Ask on top / Explore more with AI / Duplicate & make mine” converts monitors into explorers.

Aalap phased approach (PIPELINE TEST / MCP notes):

1. Ask Impact creates a dashboard from a prompt  
2. Entry points on **existing** dashboards (“Explore more with AI” + contextual prompt)  
3. Data Lab discovery in nav  

---

## What we will / will not do

| We will | We will not |
|---------|-------------|
| Keep DataViz-authored reports as durable nav destinations | Replace nav reports with a blank Ask Impact box as the only data door |
| Layer AI on reports: summary, ask, change, duplicate / make mine | Build a second full chatbot product inside Viz |
| Use Ask Impact as the one conversational system (TTPI-800) | Force long MCP generation to live only as chat bubbles |
| Explicit handoffs: report → Ask Impact; Ask Impact → Open as report | Mix Mode A/B empty states so users can’t tell context |

---

## Alternatives rejected

| Option | Why tempting | Why rejected |
|--------|--------------|--------------|
| Chat-only (kill nav reports) | Feels modern; one surface | Loses shared truth & ambient monitoring; contradicts 90% published-report goal; governance risk |
| Second Viz-native chatbot | Perfect report context | TTPI-800 fragmentation; two histories/artifacts/safety surfaces |
| AI only as static summary | Cheap | No refine/duplicate/dig-in; fails filter binding |
| Prompt-only MCP, no report chrome | Fast generation | Majority never edit prompts; long runs need a report page + progress |

---

## Mode map (for mocks and copy)

| Mode | Surface | Owner | Example |
|------|---------|-------|---------|
| **A — Explore** | Ask Impact sidebar / full screen | GenAI | “Show top partners last 90 days” |
| **B — Report AI** | Partner Dashboard + summary / ask / edit / duplicate | DataViz (+ Ask Impact for chat) | Open dashboard → “why did AOV rise?” |
| **A → B** | Chat creates durable report | Both (TTPI-800) | Ask Impact builds; Viz composes; user lands on report |
| **B → A** | Scope escape | Both | “Find similar partners” → Continue in Ask Impact |

---

## Consequences

**Gain:** Clear squad boundaries; trusted Partner Dashboard; one chat to learn; DS summaries as grounding; “make it mine” without 20k-report sprawl; aligns TTPI-800 + meeting.

**Must manage:** Seamless handoffs; Mode A/B copy; sidebar z-index; ownership of report-scoped chrome; stale-summary policy; cross-squad design session.

---

## Success criteria (moments)

1. **Monday morning:** Open Partner Dashboard from nav &lt;2 clicks; AI summary matches filters/KPIs.  
2. **Dig in:** Follow-up stays on report; cites a module.  
3. **Make mine:** Duplicate / edit prompt / save; find it later.  
4. **Explorer:** Ask Impact full screen → Open as report.  
5. **Scope escape:** Clear Continue in Ask Impact — no silent hallucination.

---

## Prototype next (decision-locked)

| # | Flow | Proves |
|---|------|--------|
| F1 | Partner Dashboard → summary + ask-on-report | Report stays primary; AI layered |
| F2 | Ask Impact → generate → land on canvas | TTPI-800 A→B |
| F3 | Duplicate / Edit prompt / Make mine | Personalization without killing defaults |
| F4 | Filter change → stale / refresh + provenance | Trust |
| F5 | Scope escape → Ask Impact + context chip | Integration without second chatbot |

---

## Open details (path is closed; details only)

| Question | Owner hint |
|----------|------------|
| Report ask: inline strip vs Ask Impact pane with injected context? | Emilija / Savannah / Lesley |
| MCP timeline vs short-term Creator Benchmark summary button? | Aalap / Yifei |
| Where do “mine” copies live — artifacts vs Reports library? | Claire / Elaine |
| Stale policy for pre-gen quarterly vs interactive filters? | DS + UX |

---

## Sources

- Granola: AI Summaries / Reporting (2026-09-16)  
- TTPI-800 AI Dashboard Builder  
- PIPELINE TEST — Brand AI prompt-generated reports; UX-644  
- Figma DataViz Reporting Empathize + DATAVIZ AI boards  
- Power BI Copilot docs (standalone vs report pane)  
- PostHog AI; ThoughtSpot Spotter; Tableau Pulse; Looker CA / Dashboard Agents  
- GA AI Overviews; Adobe CJA Intelligent Captions  
- Yellowfin; Mantlr; Knowi; Omni; Gartner ABI 2025 hybrid guidance  

**Interactive version:** Cursor canvas `ai-reporting-decision-record.canvas.tsx` (open beside chat).
