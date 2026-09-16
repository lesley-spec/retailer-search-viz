# CSS Theme Variables - Figma Design Tokens

This document explains how to use the design tokens extracted from Figma in your CSS and components.

## Quick Reference

### Background Colors
```css
/* Light mode: white, Dark mode: dark gray */
background: var(--background-default);

/* Subtle background for cards and sections */
background: var(--background-subdued);

/* Disabled state backgrounds */
background: var(--background-disabled);

/* Hover state */
background: var(--background-hover);
```

### Text Colors
```css
/* Primary text color */
color: var(--text-default);

/* Secondary/subdued text */
color: var(--text-subdued);

/* Disabled text */
color: var(--text-disabled);

/* Interactive links/buttons */
color: var(--text-interactive);

/* Status colors */
color: var(--text-success);
color: var(--text-warning);
color: var(--text-error);
color: var(--text-info);
```

### Border Colors
```css
/* Default borders */
border-color: var(--border-default);

/* Interactive borders (inputs, etc) */
border-color: var(--border-interactive);

/* Active/focused state */
border-color: var(--border-active);
border-color: var(--border-focus);
```

### Spacing
```css
/* Standard spacing scale */
padding: var(--space-8);
margin: var(--space-16);
gap: var(--space-12);

/* Component-specific padding */
padding: var(--space-padding-button-padding-leftright-default); /* 16px */
padding: var(--space-padding-input-padding-leftright); /* 12px */
```

### Border Radius
```css
/* Standard radius */
border-radius: var(--radius-8); /* 8px */

/* Component-specific radius */
border-radius: var(--button-radius); /* 9999px - fully rounded */
border-radius: var(--card-radius); /* 8px */
border-radius: var(--input-radius); /* 8px */
```

### Interactive States (Buttons)
```css
/* Primary button */
background: var(--interactive-default);
background: var(--interactive-hover); /* on hover */
background: var(--interactive-active); /* on click */
background: var(--interactive-disabled); /* disabled */
```

### Status Colors
```css
/* Success */
background: var(--status-success-subdued);
color: var(--status-success);

/* Warning */
background: var(--status-warning-subdued);
color: var(--status-warning);

/* Error */
background: var(--status-error-subdued);
color: var(--status-error);
```

### Typography
```css
/* Font families */
font-family: var(--font-family); /* Sarabun */
font-family: var(--font-family-code); /* Roboto Mono */

/* Font sizes */
font-size: var(--text-4xl); /* 40px - h1 */
font-size: var(--text-xl);  /* 24px - h2 */
font-size: var(--text-lg);  /* 18px - h3 */
font-size: var(--text-base); /* 14px - h4, p */
font-size: var(--text-sm);  /* 12px - label */

/* Font weights */
font-weight: var(--font-weight-medium); /* 600 */
font-weight: var(--font-weight-normal); /* 400 */
```

## Dark Mode

Dark mode is automatically applied when the `.dark` class is present on a parent element. All CSS variables automatically switch to their dark mode values.

```html
<!-- Light mode -->
<div>Content in light mode</div>

<!-- Dark mode -->
<div class="dark">Content in dark mode</div>
```

## Variable Naming Conventions

### Three Levels of Variables

1. **Full Figma Tokens** (most specific)
   - `--color-background-background-default`
   - `--color-text-text-interactive`
   - `--space-padding-button-padding-leftright-large`

2. **Shorthand Aliases** (recommended for most use)
   - `--background-default`
   - `--text-interactive`
   - `--button-radius`

3. **Legacy Compatibility** (for existing codebase)
   - `--background`
   - `--foreground`
   - `--primary`

All three reference the same underlying Figma design tokens, so use whichever is most convenient.

## Social Media Colors

Pre-defined background colors for social media platforms:

```css
background: var(--background-facebook);
background: var(--background-youtube);
background: var(--background-x);
background: var(--background-linkedin);
background: var(--background-tiktok);
/* ... and more */
```

## AI/Gradient Colors

Special gradient and AI-related colors:

```css
/* AI theme colors */
background: var(--color-ai-background-ai-purple);
background: var(--color-ai-background-ai-green);
color: var(--color-ai-text-ai-default);

/* Gradient endpoints */
--color-decorative-warm-gradient-color-1
--color-decorative-warm-gradient-color-2
--color-decorative-cool-gradient-color-1
--color-decorative-cool-gradient-color-2
```

## Component-Specific Tokens

### Buttons
```css
padding-left: var(--space-padding-button-padding-leftright-default);
padding-right: var(--space-padding-button-padding-leftright-default);
border-radius: var(--button-radius);
```

### Inputs
```css
padding: var(--space-padding-input-padding-leftright);
border-radius: var(--input-radius);
width: var(--space-width-input-width); /* 246px */
```

### Avatars
```css
width: var(--space-width-avatar-width-xs); /* 24px */
width: var(--space-width-avatar-width-s);  /* 32px */
width: var(--space-width-avatar-width-m);  /* 40px */
width: var(--space-width-avatar-width-l);  /* 48px */
width: var(--space-width-avatar-width-xl); /* 64px */
width: var(--space-width-avatar-width-xxl); /* 80px */
border-radius: var(--space-radius-avatar-radius); /* 9999px */
```

### Icons
```css
width: var(--space-width-icon-width-xsmall); /* 10px */
width: var(--space-width-icon-width-small);  /* 12px */
width: var(--space-width-icon-width-default); /* 16px */
width: var(--space-width-icon-width-large);  /* 24px */
width: var(--space-width-icon-width-xlarge); /* 32px */
```

## Best Practices

1. Use shorthand aliases (`--background-default`) for readability
2. Use full Figma tokens when you need very specific design system values
3. Use semantic names (status colors, interactive states) over hardcoded colors
4. All colors automatically adapt to dark mode - no need for manual overrides
5. Prefer design tokens over hardcoded values for consistency

## Reference Files

- **Theme CSS**: `/workspaces/default/code/src/styles/theme.css`
- **Light Mode Source**: `/workspaces/default/code/src/imports/VNext_Light.tokens-1.json`
- **Dark Mode Source**: `/workspaces/default/code/src/imports/VNext_Dark.tokens-1.json`
- **Extraction Summary**: `/workspaces/default/code/token-extraction-summary.md`
