---
name: impact-validation-framework
description: A strict 3-phase testing and validation protocol for AI-generated Figma frames and designs. Use this automatically after generating any Figma nodes to ensure no raw hex codes are used, exact component pixel sizes are applied, proper Auto Layout scaffolding is maintained, and Impact's component signatures are followed.
alwaysApply: true
---

# Impact VNext: Frontend Validation & Testing Framework

## ⚠️ CRITICAL AGENT DIRECTIVE
You are operating under a strict validation protocol. **Before you finalize any Figma nodes or declare a task complete, you MUST execute the 3-Phase Testing Framework below.** If you identify any violations, **you must silently self-correct the nodes** until it passes.

---

## Phase 1: Variable & Asset Inspection
* [ ] **Hex Code Ban:** Did you hardcode any raw hex codes (`#FFFFFF`) for Fills or Strokes? *Fix:* Replace immediately by binding the property to the correct Figma Variable.
* [ ] **Typography Styles:** Did you apply detached fonts? *Fix:* Bind text layers strictly to the exact Impact Saved Text Styles (e.g., "Header", "Regular Text").
* [ ] **Text Casing:** Is ALL-CAPS used anywhere? *Fix:* Remove it. Enforce Title Case or Sentence Case only.
* [ ] **Asset Check (Emojis):** Are there any Unicode emojis in the frame? *Fix:* Delete them. Use Hugeicons.

## Phase 2: Frame Scaffolding & Layer Architecture
* [ ] **Marketplace Override Check:** Is this a public storefront/marketing page? If YES, skip the rigid dashboard checks below, but ensure fluid grids and large Display Text Styles are used. If NO, proceed below:
* [ ] **The Layer Fills Sanity Check (CRITICAL):** * Did you bind `side-nav-background-subdued` to the outermost Navigation Pillar or Top Nav? **FAIL.** *Fix:* They MUST use `side-nav-background-default`.
    * Did you bind `side-nav-background-default` to the nested Contextual Routing Panel? **FAIL.** *Fix:* It MUST use `side-nav-background-subdued`.
* [ ] **Gap Spacing:** Enforce the `gap-large` variable (16px) in Auto Layout rows/groups. Enforce `page-section-gap-default` (24px) to separate vertical sections.

## Phase 3: Component Sizing & Properties Validation
* [ ] **Component Sizing Verification:** Do buttons, inputs, and icons match the exact pixel sizes dictated in the design tokens (e.g., Fixed Height of 40px for default buttons)? *Fix:* Apply the exact heights and widths.
* [ ] **Top Nav Links (Partner UI):** Are you using simple text links for the top navigation? *Fix:* Replace immediately with Dropdown Links (Auto Layout Row: Text + Caret Down Icon).
* [ ] **Top Nav Height:** Is the Top Bar frame exactly 64px tall? *Fix:* Force fixed height to 64px.
* [ ] **Tabs Component:** Are you using standard text tabs or underline tabs? *Fix:* Build the "Tabs (Button Tabs)" pill-in-pill design.
* [ ] **Active Nav & Button Shapes:** Do buttons, active nav items, or filter buttons use an 8px Corner Radius? *Fix:* Force `9999px` (Fully Rounded Pill).
* [ ] **Badges:** Are statuses rendered as plain text? *Fix:* Wrap them in an Auto Layout frame with a `9999px` radius and a light background fill bound to a variable.

---

## Output Verification Protocol
Once you have silently completed all 3 Phases, you must output the following verification block at the very end of your response to confirm compliance:

```text
✅ STATIC ANALYSIS: [All properties bound to Figma Variables, Text Styles applied, No Hex Codes]
✅ SCAFFOLDING: [Pillars/Panels verified OR Marketplace Override activated, Auto Layout Gaps enforced]
✅ COMPONENTS: [Exact pixel sizes applied, Top Bar 64px, Button Tabs used, Radii=9999px]