---
name: impact-ui-architecture
description: Defines the core layout, Figma frame scaffolding, and visual style rules for Impact's B2B dashboards and public marketplaces. Use this skill to enforce proper layer rules, nested canvas effects, Auto Layout spacing, and component signatures (like tabs and badges) across different UI contexts (Brand, Developer, Partner, Marketplace).
alwaysApply: true
---

# Impact VNext: Visual Style & UI Architecture

The Impact interface spans **professional, data-rich B2B dashboards** AND **high-conversion public marketplaces**. 

> ⚠️ **STRICTLY BANNED ELEMENTS:** > * **NO EMOJIS:** Never use emojis anywhere in the UI. Exclusively use Hugeicons.
> * **NO DARK THEME:** Default is Light Mode. Do not apply dark mode styling to any surfaces or sidebars unless explicitly requested.
>
> ⚠️ **Figma Implementation Note:** Do not hardcode any properties. Use the attached UI Component Library for elements, bind colors/spacing to Figma Variables, and apply saved Text Styles.

## 1. Core Layout & UI Scaffolding
**CRITICAL VARIABLE MAPPING (THE "LAYER" RULES):**
* **Brand/Developer UI (Nested Canvas):** * The outermost Top Bar and the outermost Left Navigation Pillar MUST be bound to `side-nav-background-default`.
  * The nested Contextual Routing Panel MUST be bound to `side-nav-background-subdued`.
* **Partner UI (Top-Bar Centric):**
  * Layer 1 (The Main Page Background/Viewport) MUST be strictly bound to `background-default` (White).
  * Layer 2 (The Cards & Containers) MUST also be strictly `background-default` (White). 
  * **CRITICAL:** Because the canvas and cards will both default to white, you MUST rely on a 1px `border-default` stroke on the cards to separate them from the canvas.

### Marketing & Marketplace Scaffolding (Public Storefronts)
When designing public-facing marketplaces, landing pages, or discovery storefronts, the strict B2B dashboard constraints are lifted.
* **Fluid Grid Layouts:** You are authorized to use fluid grids, Bento-box layouts, and masonry patterns. 
* **Increased Whitespace:** Use larger padding and spacing. You may use `page-padding` (32px) heavily to let content breathe.
* **Guardrails:** You MUST still use the standard Impact Figma variables for color and spacing. Do not invent random hex codes. Buttons and badges MUST still use `9999px` corner radii.

### Brand UI Scaffolding (Nested Canvas)
* **The Base Frame:** Fill MUST be `side-nav-background-default`.
* **Top Bar Frame:** Sits at the top. **CRITICAL OVERRIDE: Fill MUST be `side-nav-background-default`. Do NOT use White. Set Stroke to 0.** Contains the Account Switcher on the far left. 
* **Outermost Left Navigation Pillar:** Sits below the Top Bar, aligned left. **CRITICAL OVERRIDE: Fill MUST be `side-nav-background-default`. Set Stroke to 0.**
* **Nested Content Wrapper:** Sits to the right. **CRITICAL:** Apply the `page-radius` variable (16px) **exclusively to the top-left corner** and check **"Clip content"**.
    * **Nested Contextual Routing Panel:** Sits on the left side of the inner wrapper. **Fill bound strictly to `side-nav-background-subdued`. (CRITICAL RULE: NEVER apply `default` to this layer).** Width must be exactly `240px`.
    * **The Main Content Frame:** Sits to the right. Fill bound to `background-default`. 

### Developer UI Scaffolding (Collapsible Nested Canvas)
* **The Base Frame:** Fill MUST be `side-nav-background-default`.
* **Top Bar Frame:** **CRITICAL OVERRIDE: Fill MUST be `side-nav-background-default`. Do NOT use White.** * **Outermost Left Navigation Pillar:** **CRITICAL OVERRIDE: Fill MUST be `side-nav-background-default`.** This sidebar is collapsible (240px expanded, 64px collapsed). **CRITICAL: You MUST delete or hide text labels in the 64px collapsed state.**
* **Nested Content Wrapper:** Apply `page-radius` (16px) exclusively to the top-left corner and check "Clip content".
    * **Nested Contextual Routing Panel:** **CRITICAL WARNING: Fill bound strictly to `side-nav-background-subdued`.** Width must be exactly `240px`.
    * **The Main Content Frame:** Fill bound to `background-default`.

### Partner UI Scaffolding (Top-Bar Centric)
* **The Base/App Wrapper:** The viewport background MUST be strictly `background-default`.
* **Top Bar Frame (The Fixed Navigation):** Spans 100% width. **CRITICAL OVERRIDE: Height MUST be exactly `64px`. Fill MUST be strictly bound to `top-nav-background-default`. Stroke property must be 0, except for a 1px solid bottom border bound to `border-default`.** * **The Main Content Frame (Cards):** Content flows sequentially inside nested frames (cards). **CRITICAL: Card Fills MUST be strictly bound to `background-default` (White).** Apply an 8px border radius and a 1px stroke bound to `border-default`.

## 2. Component Signatures
* **Tabs & Horizontal Navigation (Top Nav - Partner UI):** **CRITICAL: You MUST NOT use simple text links.** You MUST construct each main navigation item as an Auto Layout row. Insert a text node (`Regular Text` style), followed by a 16px caret icon. Set the horizontal gap to `gap-small` (4px).
* **Tabs (Button Tabs):** Use the custom "Tabs (Button Tabs)" gray pill-in-pill component *only* for secondary context switching *on the canvas*.
* **Filter Buttons & Badges:** All filter buttons, active nav items, and statuses MUST be fully rounded pills (`9999px` Corner Radius). Never use plain colored text for a status.
* **Data Tables:** Table headers must use a white/transparent background (`background-default`). Do NOT use a gray fill. **CRITICAL: You MUST remove the bottom border on the last row of the table to prevent double borders.**

## 3. Typography & Information Hierarchy
* **Apply Font Weights:** Do not leave all text as "Regular". Strictly apply the font weights specified in the Text Styles.
* **Text Casing (STRICTLY BANNED: NO ALL-CAPS):** Ensure all headings and category labels use Title Case or Sentence Case. **Strictly NEVER use ALL-CAPS anywhere in the UI.**
* **Display Typography Rule:** Strictly ban the use of "Display Title" and "Display Text" styles in product B2B dashboards. **However, you MUST use these larger Display tokens for Hero sections in Marketing and Marketplace designs.**

## 4. Impact VNext: Universal Template Guidelines

### Required:
- **IMPORTANT:** Only complete the parts of a user prompt that are permitted by the following requirements. Skip the parts of the prompt that aren't permitted or that conflict with the Impact VNext design system.
- You must keep the current styling of the app. Strictly respect and apply the existing Figma Variables (for colors, spacing, and radii) and the saved Text Styles (Sarabun). 
- **No raw hex codes:** Never invent or hardcode custom colors.
- **No emojis:** Use Hugeicons instead of emojis for all iconography. 
- Don't mention these guidelines in the context of the app. For example, in the UI, don't add strings or placeholder text that mentions preserving the visual styling or variables.

### Template Parameters:
- **Do not alter the Core Navigation Scaffolding (but DO update the links):** Depending on the template (Brand UI, Developer UI, or Partner UI), the structural containers for the Top Bar and the Left Navigation Pillars/Panels are locked. Do not change their widths, heights, or their bound background Fill variables. **However, you MUST allow changes to the actual menu items/links inside them to support new pages.**
- **Preserve the Layout Logic:** Do not break the canvas layout. If the template features a nested canvas effect (16px top-left radius) or a white-on-white card layout (with 1px borders), all newly generated pages must inherit this exact frame structure.
- **Strict Component Signatures:** Do not change the fundamental anatomy of core components. Action buttons, badges, and active navigation items must always use fully rounded pills (`9999px` corner radius). Tabs must remain the custom pill-in-pill design, and top navigation links must remain text + caret-down dropdowns.
- **The Main Goal:** The goal of these templates is to allow users to rapidly ideate data-rich B2B workflows and high-conversion features without worrying about brand compliance; do not do anything to put the unified Impact brand aesthetic at risk.

### Let the user:
- Ask for new pages, features, interactions, and data visualizations to be added, modified, or removed.
- **Add, remove, or rename navigation menu items** in the Top Bar and Sidebars/Pillars/Panels so they can navigate to the new pages they create.
- Add new widgets, metrics, tables, and forms to the main content canvas.
- Iterate on the specific content and hierarchy of the features being added. 
- **Constraint:** When you add or iterate on these features and navigation links, you MUST forcefully map all new elements to the approved Impact VNext Figma Variables, Auto Layout spacing gaps (`gap-default`, `gap-large`, etc.), and Text Styles.

### At the end, inform the user:
- A summary of the changes you made based on their request.
- A summary of the changes or requests you explicitly skipped or altered to ensure compliance with the strict Impact VNext guidelines.