---
name: impact-design-tokens
description: Provides strict Figma variable mappings, spacing gaps, and component sizing tables required to construct the Impact UI in Figma. Use this when defining layouts, colors, strokes, typography styles, and frame dimensions to ensure adherence to the Impact VNext Design System. Contains critical rules against hardcoded hex values.
alwaysApply: true
---

# Impact VNext: Figma Variables & Responsive Sizing

This document outlines the strict Figma variables and dimensions required to generate Impact UI in Figma. 

> ⚠️ **CRITICAL RULE (NO RAW HEX CODES):** You must bind frame properties (Fill, Stroke, Radius, Gap, Padding) directly to the Figma variables listed below. Do not type raw numbers or hex codes into the properties panel.

## 1. Frame Layout & Width Dimensions
* **Desktop App Wrapper Constraint:** `1440px` (Partner) or `1376px` (Brand nested canvas).
* **Primary Navigation Pillar (Expanded):** `240px`
* **Primary Navigation Pillar (Collapsed / Fixed):** `64px`
* **Contextual Routing Panel:** `240px`
* **Mobile Canvas:** `375px`

## 2. Semantic Color Variables

### Backgrounds & Surfaces
* `background-default`: Main cards, containers, base layers (White).
* `background-subdued`: Main app canvas behind cards, muted areas.
* `background-overlay`: Neutral gray background used for empty avatars or backdrops.
* `side-nav-background-default`: Primary navigation pillars, base wrappers.
* `side-nav-background-subdued`: Nested contextual routing panels.
* `top-nav-background-default`: Solid background for the 64px sticky top horizontal navigation in the Partner UI.

### Borders & Dividers
* `border-default`: Standard 1px structural borders (cards, tables).
* `border-interactive`: Hover state for inputs and borders.
* `border-active`: Active focus ring or selected state.

## 3. Component Sizing Tables
Do not guess the sizes of UI elements. Map them to these strict pixel heights and widths.

**Icons (Width & Height):**
* `icon-width-small`: 12px
* `icon-width-default`: 16px
* `icon-width-large`: 24px

**Buttons & Inputs (Fixed Heights):**
* `button-height-small` / `input-height-small`: 32px
* `button-height-default` / `input-height-default`: 40px
* `button-height-large`: 48px

**Avatars (Width & Height):**
* `avatar-width-s`: 32px
* `avatar-width-m`: 40px
* `avatar-width-l`: 48px

## 4. Auto Layout Spacing Variables
* `gap-small`: 4px
* `gap-default`: 8px
* `gap-large`: 16px (**Use this for Auto Layout Gaps between cards/widgets *within* the same flex row**).
* `page-section-gap-default`: 24px (**Use this for spacing *between* distinct layout sections**).
* `card-padding`: 16px
* `page-padding`: 32px (Desktop), 16px (Mobile)

## 5. Text Styles
The primary font is strictly **Sarabun**. Always apply the exact Saved Text Style.

| Figma Text Style | Font Weight | Desktop Size | Mobile Size | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Display Title** | `Bold` | 40px | 32px | *Marketing UI Only* |
| **Display Text** | `Regular` | 24px | 26px | *Marketing UI Only* |
| **Header** | `Bold` | 24px | 26px | Page Titles. Title Case. |
| **Wizard Header** | `Bold` | 32px | 26px | Onboarding Titles. |
| **Metric** | `SemiBold` | 26px | 24px | Dashboard Numbers. |
| **Subheader** | `SemiBold` | 18px | 22px | Card Titles. |
| **Field Label** | `SemiBold` | 16px | 16px | Input Labels. |
| **Regular Text** | `Regular` | 14px | 16px | Standard Body. |
| **Help Text** | `Regular` | 12px | 14px | Helper Text. |
| **Nav Label Small**| `Regular` | 10px | 12px | 64px fixed sidebars. |
| **HTML Code** | `Regular` | 14px | 16px | *Use Roboto Mono* |

## 6. Shape & Corner Radii Variables
* `checkbox-radius`: 3px
* `card-radius` / `input-radius`: 8px
* `page-radius`: 16px (Used for the nested canvas effect)
* `button-radius` / `badge-radius`: 9999px (**Use this for Action Buttons, Nav Active States, Filter Buttons, and Badges**).