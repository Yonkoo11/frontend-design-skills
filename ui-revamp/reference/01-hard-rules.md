# Hard Rules (Non-Negotiable)

These 42 rules MUST be followed. No exceptions.

---

## Animation Rules

### Rule 1: Never Use Linear Easing on UI Elements
**Rationale**: Linear easing feels robotic because nothing in physical reality moves at constant velocity. The brain detects unnatural motion instantly.

**Bad**: `transition: transform 200ms linear`
**Good**: `transition: transform 200ms ease-out` or `cubic-bezier(0.22, 1, 0.36, 1)`

### Rule 2: Never Scale from 0
**Rationale**: Things don't appear from nothing. Scale(0) feels broken and unnatural.

**Bad**: `initial={{ scale: 0 }}`
**Good**: `initial={{ scale: 0.95 }}` (minimum 0.93)

### Rule 3: Never Animate Keyboard-Triggered Actions
**Rationale**: Keyboard shortcuts may be used hundreds of times daily. Animation becomes annoying.

**Examples that should be instant**:
- CMD+K command palette
- Search results appearing
- Keyboard navigation between items
- Tab switching via keyboard

### Rule 4: Never Animate Theme Toggles
**Rationale**: When theme changes, elements should NOT transition. It looks broken.

**Bad**: All elements fade/transition when theme changes
**Good**: Theme change is instant; no element-level animations

### Rule 5: Never Animate Scroll Position
**Rationale**: Disorienting to users. Let them control scroll.

### Rule 6: Never Exceed 300ms for Functional UI
**Rationale**: Anything longer feels like loading, not feedback.

| Duration | Perception |
|----------|------------|
| <100ms | Instant |
| 100-300ms | Responsive |
| 300-1000ms | Loading |
| >1000ms | Needs progress indicator |

### Rule 7: Avoid Bounce on Serious UI
**Rationale**: Bounce undermines trust and credibility in professional interfaces.

**Exception**: Playful apps, games, notifications in casual contexts.

### Rule 8: Only Animate Transform and Opacity
**Rationale**: These are GPU-accelerated (compositor only). Other properties trigger expensive layout/paint.

**Cheap** (compositor):
- `transform`
- `opacity`

**Expensive** (avoid animating):
- `width`, `height`
- `top`, `left`
- `margin`, `padding`
- `border-radius` changes

### Rule 9: Always Respect prefers-reduced-motion
**Rationale**: Accessibility requirement. Some users experience motion sickness.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Accessibility Rules

### Rule 10: Contrast Ratio ≥4.5:1 for Normal Text
**Rationale**: WCAG AA minimum. Required for readability.

### Rule 11: Contrast Ratio ≥3:1 for Large Text
**Rationale**: Large text (18px+ bold or 24px+) can have slightly lower contrast.

### Rule 12: All Interactive Elements Must Be Keyboard Focusable
**Rationale**: Screen reader and keyboard users must be able to reach all controls.

### Rule 13: Focus Indicators Must Be Visible
**Rationale**: Users must see where focus is. Use box-shadow (respects border-radius).

```css
:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--bg), 0 0 0 4px var(--focus-ring);
}
```

### Rule 14: Color Cannot Be the Sole Indicator of State
**Rationale**: Colorblind users (8% of males) can't distinguish states by color alone.

**Bad**: Red text for error, green for success (no other indicator)
**Good**: Icon + color + text label

### Rule 15: Touch Targets Must Be ≥44×44px
**Rationale**: Apple HIG and WCAG requirement. Fingers are imprecise.

**Target**: 48×48px (excellent)
**Minimum**: 44×44px

### Rule 16: Use Semantic HTML
**Rationale**: Screen readers depend on proper HTML structure.

- Use `<button>` for buttons, not `<div onclick>`
- Use `<nav>` for navigation
- Use `<main>` for main content
- Use `<article>` for self-contained content

### Rule 17: Escape Key Must Close Modals/Dropdowns
**Rationale**: Standard keyboard convention. Users expect it.

### Rule 18: Images Must Have Alt Text
**Rationale**: Screen readers need descriptions. Decorative images use `alt=""`.

### Rule 19: Icon-Only Buttons Require aria-label
**Rationale**: Screen readers can't see icons.

```html
<button aria-label="Close dialog">
  <CloseIcon />
</button>
```

### Rule 20: Form Inputs Must Have Associated Labels
**Rationale**: Screen readers need to announce what the input is for.

```html
<label for="email">Email</label>
<input id="email" type="email" />
```

### Rule 21: Error Messages Must Be Associated with Inputs
**Rationale**: Screen readers need to announce errors in context.

```html
<input aria-describedby="email-error" />
<span id="email-error">Invalid email format</span>
```

---

## Input & Interaction Rules

### Rule 22: Input Font Size Must Be ≥16px
**Rationale**: iOS Safari zooms on focus if font-size < 16px. Horrible UX.

```css
input, textarea, select {
  font-size: 16px; /* minimum */
}
```

### Rule 23: Hover States Only on Hover-Capable Devices
**Rationale**: Touch devices get stuck hover states without this.

```css
@media (hover: hover) {
  .button:hover {
    background: var(--hover-bg);
  }
}
```

### Rule 24: Disabled Buttons Must NOT Have Tooltips
**Rationale**: Misleading. If it's disabled, there's no action to explain.

### Rule 25: No Auto-Focus on Touch Devices
**Rationale**: Opens keyboard unexpectedly, covers content.

### Rule 26: Customize or Disable iOS Tap Highlight
**Rationale**: Default blue highlight looks unprofessional.

```css
button, a, [role="button"] {
  -webkit-tap-highlight-color: transparent;
}
```

---

## Typography Rules

### Rule 27: Apply Font Smoothing
**Rationale**: Makes text crisp on macOS/iOS.

```css
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
```

### Rule 28: Use Tabular Numbers for Data
**Rationale**: Prevents numbers from shifting when values change.

```css
.numeric, table td, .timer, .price {
  font-variant-numeric: tabular-nums;
}
```

### Rule 29: Maximum 3-4 Font Sizes
**Rationale**: More than this creates visual chaos and lack of hierarchy.

### Rule 30: Line Height 1.4-1.6 for Body Text
**Rationale**: Readability standard. Too tight or too loose impairs reading.

---

## Visual Design Rules

### Rule 31: Consistent Border-Radius (1-2 Values Max)
**Rationale**: Multiple values (8px, 12px, 16px, 20px) looks amateur.

**Good**: One value (8px everywhere) or two (6px small, 12px large)

### Rule 32: Icon Style Must Be Consistent
**Rationale**: Mixing filled and outlined icons looks unprofessional.

**Pick one**: All filled OR all outlined

### Rule 33: Clear Button Hierarchy
**Rationale**: Users must instantly know what the primary action is.

```
Primary:   Solid background, high contrast
Secondary: Outline/ghost style
Tertiary:  Link style, minimal weight
```

### Rule 34: Maximum One Primary Action Per View
**Rationale**: Multiple primary buttons compete and confuse.

### Rule 35: Shadows Must Follow Consistent Light Source
**Rationale**: Mixed shadow directions look physically impossible.

Light from top → shadows go DOWN

```css
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 4px 6px rgba(0,0,0,0.07);
--shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
```

### Rule 36: Consistent Spacing Scale
**Rationale**: Random values (13px, 17px, 22px) look unintentional.

Use 4px or 8px base:
```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
/* etc. */
```

### Rule 37: Consistent Color Palette
**Rationale**: Limited hues with clear purpose. Random colors = amateur.

---

## State Handling Rules

### Rule 38: Loading States Must Exist
**Rationale**: Users need to know system is working.

### Rule 39: Empty States Must Guide Users Forward
**Rationale**: Blank screens are dead ends.

### Rule 40: Error States Must Show Recovery Path
**Rationale**: Users need to know what to do next.

### Rule 41: No Dead-End Screens
**Rationale**: Every screen must have a clear next action.

### Rule 42: Destructive Actions Require Confirmation
**Rationale**: Prevent accidental data loss.

**Examples**: Delete, remove, clear all, cancel subscription

---

## Red Flags Summary

If any of these exist, FIX IMMEDIATELY:

| Red Flag | Rule Violated |
|----------|---------------|
| Linear easing in transitions | Rule 1 |
| scale(0) in animations | Rule 2 |
| Animated keyboard shortcuts | Rule 3 |
| Touch targets < 44px | Rule 15 |
| Missing focus states | Rule 13 |
| Contrast < 4.5:1 | Rule 10 |
| Multiple primary button styles | Rule 34 |
| Mixed icon styles | Rule 32 |
| Inconsistent border-radius | Rule 31 |
| Input font-size < 16px | Rule 22 |
| Destructive actions without confirm | Rule 42 |
