# TVR Monday prep — brief + Phase 0 open questions

Sources: [Total Value Reporting one-pager](https://impact.atlassian.net/wiki/x/NYC_kAE) · [Aalap / Lesley notes](https://notes.granola.ai/t/00d443cf-de65-4cda-ba57-53510453cd78-008umkv4)

## Brief (what the Confluence page asks us to prove)

**Mandate:** Total Value Reporting brings creator upper-funnel metrics into activation and crediting decisions.

**Strategic shift:** A static report cannot change marketer behavior. Analytics must become an **Intelligence Engine** that feeds:

1. **Discover** — recruit / prospect
2. **Contracting** — adjust crediting / payout

**Vehicle:** Reporting evolves into a first-class analytics platform. Every insight answers *how it performed* and *what to do next* (recruit, invest, re-engage, adjust contract).

**Delivery model (4-layer prompt):**

1. Platform rules (shared, rare change)
2. Report context (per report type)
3. Steer / product lever (one active at a time; e.g. surface newly joined high upper-funnel creators)
4. Data payload (per request)

**Honesty rule:** Steer by choosing data inputs and questions — never bake static advice into prompts.

**Necessary to prove (Phase 0 + Track A start):**

- 3 definitions + baselines
- Discover prospect-source agreement
- Contracting deep-link schema agreement
- 4 instrumentation events
- **1 insight on 1 report with 1 guided action** + exposure readout

**Kill / guardrail:** Creator payout up while total brand payout flat = net-zero failure. Touchpoint viewed but rarely clicked = halt.

## Design mock priority (from Granola)

Primary surface for mocks: **My Creators → View Performance** (must not be a dead end).

Show:

- Conditional TVR / upper-funnel insight injection (benchmark-overlay pattern)
- Time-to-activation / concentration insights when thresholds fire
- CTA to **Discover** (new partners)
- CTA to **improve current partner** relationship
- CTA to **Contracting** (adjust payout) when upper-funnel value warrants it

Secondary: same injection pattern on **Creator Campaign Wrap** so Monday covers entry + report.

Prototype routes:

- My Creators (primary): `/#/reports/tvr-view-performance`
- View Performance: `/#/reports/tvr-view-performance/:creatorId`
- Also: `/#/partners/my-creators` (same page)
- Wrap (mirrored injection): `/#/reports/campaign-wrap/:campaignId`

---

## Phase 0 open questions to raise Monday

### Definitions (must sign off)

1. **Activation** — Exact event and window? (e.g. first tracked action within N days of Joined)
2. **Deeper engagement** — Repeat campaign activity? Multi-flight hire? Threshold TBD?
3. **New creator** — Confirm starting definition: Marketplace Verified within 90 days (`New` label). Any exclusions?
4. **Upper-Funnel Score** — Which inputs (views, reach, engagement) and how standardized into “currency” for Contracting?

### Baselines (need Data Analyst access)

5. % of joined creators still inactive
6. Median days Joined → first activity
7. Prospects funnel conversion by source (Creator Search, Marketplace) — so Analytics can be held to parity

### Cross-team handoffs (Go/No-Go blockers)

8. **Discover:** Can Analytics register as a distinct prospect source? What’s the handoff pattern and payload?
9. **Contracting:** Can contract edit open via deep-link with `Creator ID` + upper-funnel metric pre-filled?
10. **Stop-if:** If Discover cannot attribute source or Contracting cannot receive deep-links, Phase 0 fails — confirm ownership and timeline.

### Instrumentation (approve schema)

11. Confirm events: `Partner Viewed from Analytics`, `Touchpoint Followed`, `Prospect Created (source=Analytics)`, `Contract Edit Initiated`
12. Where do these fire on View Performance vs Campaign Report?

### Steer governance

13. Which **one** steer is active for the first exposure period? (e.g. newly joined high upper-funnel creators)
14. Who owns rotation / retirement when follow rate dips?

### Design decisions for mocks (confirm in meeting)

15. Is **My Creators → View Performance** the preferred Phase 0 *entry* even if Confluence’s “1 insight / 1 report” proof surface is Creator Campaign Report?
16. Primary CTA priority when multiple insights fire: Discover vs improve-current vs Contracting?
17. Empty / no-threshold state: omit insight block entirely (benchmark-overlay pattern) — confirmed?

### Out of scope for Monday (parking lot)

- Ask Platform Slack setup (exploratory)
- Multi-report steer library, creator-facing view, payout-model integration (long-term tracks)
- Treating Wrap / Data Lab / MCP as separate north stars — they share activation thread
