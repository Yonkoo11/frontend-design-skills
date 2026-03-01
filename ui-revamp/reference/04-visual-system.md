# Visual Design System

Typography, colors, spacing, shadows, and visual consistency rules.

---

## Typography

### Font Smoothing (Required)

```css
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
```

### Font Size Scale (3-4 Sizes Max)

```css
:root {
  --text-xs: 12px;    /* Labels, captions, metadata */
  --text-sm: 14px;    /* Secondary text, descriptions */
  --text-base: 16px;  /* Body text, default */
  --text-lg: 18px;    /* Emphasis, intro text */
  --text-xl: 24px;    /* Section headings */
  --text-2xl: 32px;   /* Page titles */
  --text-3xl: 48px;   /* Hero, marketing */
}
```

**Rule**: Use maximum 3-4 sizes in actual UI. More creates visual chaos.

### Line Height

| Content Type | Line Height |
|--------------|-------------|
| Body text | 1.5-1.6 |
| UI labels | 1.2-1.4 |
| Headings | 1.1-1.3 |
| Single-line buttons | 1 |

### Letter Spacing

| Context | Adjustment |
|---------|------------|
| Uppercase labels | +0.05em to +0.1em |
| Large headings | -0.02em (tighter) |
| Body text | Normal (0) |
| Small caps | +0.05em |

### Hierarchy Beyond Size

Don't rely solely on font size for hierarchy. Combine:

```css
/* Primary */
.heading-primary {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

/* Secondary */
.heading-secondary {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-secondary);
}

/* Muted */
.text-muted {
  font-size: 14px;
  font-weight: 400;
  color: var(--text-muted);
}
```

### Tabular Numbers (For Data)

```css
/* Tables, timers, prices, counts */
.numeric,
table td,
.timer,
.price,
.count,
[data-numeric] {
  font-variant-numeric: tabular-nums;
}
```

Prevents numbers from shifting when values change.

### Fluid Typography

```css
/* Responsive headings */
h1 {
  font-size: clamp(32px, 5vw, 64px);
}

h2 {
  font-size: clamp(24px, 4vw, 48px);
}
```

### Input Font Size (iOS Fix)

```css
/* Prevents iOS zoom on focus */
input,
textarea,
select {
  font-size: 16px; /* minimum */
}
```

---

## Color System

### OKLCH (Recommended)

OKLCH is perceptually uniform - adjusting L changes brightness predictably.

```css
:root {
  /* Primary */
  --primary: oklch(55% 0.2 250);
  --primary-hover: oklch(50% 0.22 250);
  --primary-active: oklch(45% 0.24 250);
  --primary-muted: oklch(95% 0.05 250);

  /* Semantic */
  --success: oklch(65% 0.2 145);
  --success-muted: oklch(95% 0.05 145);
  --warning: oklch(75% 0.15 85);
  --warning-muted: oklch(95% 0.05 85);
  --error: oklch(55% 0.2 25);
  --error-muted: oklch(95% 0.05 25);
}
```

### HSL Alternative

```css
:root {
  --primary: hsl(220, 90%, 50%);
  --primary-hover: hsl(220, 90%, 45%);
  --primary-light: hsl(220, 90%, 95%);
  --primary-dark: hsl(220, 90%, 35%);
}
```

Adjust lightness channel for variants.

### Neutral Scale (Single Hue)

Use a single hue for all grays to maintain cohesion:

```css
:root {
  /* Blue-tinted neutrals */
  --gray-50: oklch(98% 0.005 250);
  --gray-100: oklch(95% 0.005 250);
  --gray-200: oklch(90% 0.01 250);
  --gray-300: oklch(80% 0.01 250);
  --gray-400: oklch(70% 0.01 250);
  --gray-500: oklch(60% 0.01 250);
  --gray-600: oklch(50% 0.01 250);
  --gray-700: oklch(40% 0.01 250);
  --gray-800: oklch(30% 0.01 250);
  --gray-900: oklch(20% 0.01 250);
}
```

### Contrast Requirements (WCAG AA)

| Text Type | Minimum Ratio |
|-----------|---------------|
| Normal text (<18px) | 4.5:1 |
| Large text (18px+ bold or 24px+) | 3:1 |
| UI components, focus indicators | 3:1 |
| Target (AAA) | 7:1 |

**Tools**: Use contrast checkers before finalizing colors.

### Color as Indicator

**Never use color alone** to indicate state. Always combine with:
- Icon
- Text label
- Pattern/texture

This ensures colorblind users (8% of males) can understand state.

---

## Spacing System

### Base Unit: 4px or 8px

```css
:root {
  /* 4px base */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
}
```

**Rule**: Never use arbitrary values (13px, 17px, 22px). They look unintentional.

### Component Spacing

| Component | Padding |
|-----------|---------|
| Button (small) | 8px 12px |
| Button (default) | 10px 16px |
| Button (large) | 12px 24px |
| Input | 10px 12px |
| Card | 16px or 24px |
| Modal | 24px |
| Section | 48px or 64px |

### Grouping Principle

Related items should be closer together than unrelated items.

```
[Header]
      <- 24px ->
[Title]
      <- 8px ->
[Description]
      <- 24px ->
[Actions]
```

---

## Shadows

### Single Light Source (Top)

All shadows should go DOWN, implying light from above.

```css
:root {
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.12);
  --shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.15);
}
```

**Never** mix shadow directions (some up, some down, some left).

### Elevation System

| Level | Shadow | Use Case |
|-------|--------|----------|
| 0 | None | Flat elements |
| 1 | shadow-xs | Subtle lift |
| 2 | shadow-sm | Cards, panels |
| 3 | shadow-md | Dropdowns, popovers |
| 4 | shadow-lg | Modals, dialogs |
| 5 | shadow-xl | Toasts, notifications |

### Replace Borders with Shadows

Borders often add visual noise. Alternatives:

```css
/* Instead of border */
.card {
  /* border: 1px solid #eee; */
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}
```

Or use background color differences, or just more spacing.

---

## Border Radius

### Maximum 2 Values

```css
:root {
  --radius-sm: 6px;   /* Buttons, inputs, small cards */
  --radius-lg: 12px;  /* Modals, large cards, containers */
}

/* Or single value */
:root {
  --radius: 8px;      /* Everything */
}
```

**Never** mix random values (4px, 8px, 12px, 16px, 20px).

### Usage Guide

| Element | Radius |
|---------|--------|
| Buttons | --radius-sm |
| Inputs | --radius-sm |
| Small cards | --radius-sm |
| Large cards | --radius-lg |
| Modals | --radius-lg |
| Tooltips | --radius-sm |
| Avatars | 50% (circle) |

---

## Button Hierarchy

### Three Levels

```css
/* Primary - ONE per view */
.btn-primary {
  background: var(--primary);
  color: white;
  font-weight: 500;
}

/* Secondary */
.btn-secondary {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-primary);
}

/* Tertiary / Ghost */
.btn-tertiary {
  background: transparent;
  color: var(--primary);
  padding: 0;
}
```

**Rule**: Maximum ONE primary action per view.

### Destructive Actions

```css
.btn-destructive {
  background: var(--error);
  color: white;
}
```

Always require confirmation for destructive actions.

---

## Icon Consistency

### Pick ONE Style

All icons should be:
- **All filled** (solid shapes)
- OR **All outlined** (strokes only)

**Never mix** filled and outlined in the same interface.

### Icon Sizing

| Context | Size |
|---------|------|
| Inline with text | Same as text line-height |
| Button icon | 16-20px |
| Navigation | 20-24px |
| Empty state | 48-64px |

---

## Visual Weight Balance

### Principles

1. **More whitespace beats embellishment** - When in doubt, add space
2. **Let one element dominate** - Asymmetric hierarchy, not equal weight
3. **Gray on colored backgrounds needs adjustment** - Test carefully
4. **Consistent light source for shadows** - Always from top

### The Blur Test

Apply 5-10px Gaussian blur to your interface. You should still be able to identify:
- Primary action
- Navigation hierarchy
- Content sections
- Most important information

If hierarchy fails, revise visual weight distribution.

### The Squint Test

Squint at your interface. You should see:
- Clear focal point
- Logical grouping
- Balanced composition

---

## Dark Mode Considerations

When implementing dark mode:

1. **Don't just invert colors** - Adjust saturation and brightness
2. **Reduce contrast slightly** - Pure white (#fff) on black is too harsh
3. **Shadows become less effective** - Consider using borders or glows
4. **Test color semantics** - Error red should still read as error

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: oklch(15% 0.01 250);
    --text-primary: oklch(90% 0.01 250);
    --text-secondary: oklch(70% 0.01 250);
  }
}
```
