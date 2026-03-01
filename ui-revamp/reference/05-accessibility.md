# Accessibility Reference

WCAG requirements, keyboard navigation, screen readers, and touch targets.

---

## Core Principle

> "You can build something technically accessible but not inclusive. Every code decision—HTML element choice, CSS application—impacts user experience." — Sara Soueidan

---

## Contrast Requirements (WCAG AA)

### Minimum Ratios

| Element | Ratio | Notes |
|---------|-------|-------|
| Normal text (<18px) | 4.5:1 | Required |
| Large text (18px+ bold or 24px+) | 3:1 | Required |
| UI components | 3:1 | Buttons, inputs, icons |
| Focus indicators | 3:1 | Must be visible |
| Target (AAA) | 7:1 | Excellent |

### Testing Tools

- Chrome DevTools → Accessibility panel
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Stark](https://www.getstark.co/) (design tool plugin)

### Color Not Sole Indicator

Never use color alone to indicate state. Combine with:
- Icon (checkmark, X, warning)
- Text label
- Pattern or texture

**Bad**: Red text for error, green for success (no other indicator)
**Good**: Error icon + red text + "Error:" prefix

---

## Keyboard Navigation

### Requirements

| Key | Expected Behavior |
|-----|-------------------|
| Tab | Move to next interactive element |
| Shift+Tab | Move to previous interactive element |
| Enter | Activate button, submit form |
| Space | Activate button, toggle checkbox |
| Escape | Close modal, dropdown, popover |
| Arrow keys | Navigate within lists, menus |

### Focus Management

```css
/* Visible focus indicator using box-shadow */
:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--bg),        /* Inner ring matches background */
    0 0 0 4px var(--focus-ring); /* Outer ring is visible */
}

/* Default focus ring color */
:root {
  --focus-ring: hsl(220, 90%, 50%);
}
```

**Why box-shadow?** Respects border-radius, unlike outline.

### Focus Order

Tab order should follow visual flow:
1. Header/navigation
2. Main content (left to right, top to bottom)
3. Sidebar (if applicable)
4. Footer

Use `tabindex` sparingly:
- `tabindex="0"` - Add to tab order
- `tabindex="-1"` - Programmatically focusable, not in tab order
- **Avoid** `tabindex="1+"` - Breaks natural order

### Skip Links

For long pages, provide skip link:

```html
<a href="#main-content" class="skip-link">
  Skip to main content
</a>

<main id="main-content">
  <!-- content -->
</main>
```

```css
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  padding: 8px;
  background: var(--bg);
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
```

---

## Screen Reader Support

### Semantic HTML First

Use correct HTML elements:

| Need | Use | Not |
|------|-----|-----|
| Button | `<button>` | `<div onclick>` |
| Link | `<a href>` | `<span onclick>` |
| Navigation | `<nav>` | `<div class="nav">` |
| Main content | `<main>` | `<div class="main">` |
| Article | `<article>` | `<div class="article">` |
| List | `<ul>/<ol>` | `<div>` with items |
| Heading | `<h1>-<h6>` | `<div class="heading">` |

### ARIA When HTML Isn't Enough

| Pattern | ARIA |
|---------|------|
| Icon-only button | `aria-label="Close"` |
| Custom checkbox | `role="checkbox" aria-checked="true"` |
| Live updates | `aria-live="polite"` |
| Error message | `aria-describedby="error-id"` |
| Expanded state | `aria-expanded="true"` |
| Hidden visually | `aria-hidden="true"` |

### Icon-Only Buttons

```html
<!-- Always add aria-label -->
<button aria-label="Close dialog">
  <svg><!-- X icon --></svg>
</button>

<button aria-label="Delete item">
  <TrashIcon />
</button>
```

### Form Labels

```html
<!-- Explicit association -->
<label for="email">Email address</label>
<input id="email" type="email" />

<!-- Or wrap -->
<label>
  Email address
  <input type="email" />
</label>
```

### Error Messages

```html
<input
  id="email"
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
/>
<span id="email-error" role="alert">
  Please enter a valid email address
</span>
```

### Dynamic Content

```html
<!-- Announce updates -->
<div aria-live="polite">
  <!-- Content changes announced to screen readers -->
  3 items in cart
</div>

<!-- For urgent messages -->
<div aria-live="assertive">
  Error: Payment failed
</div>
```

---

## Touch Targets

### Size Requirements

| Standard | Size |
|----------|------|
| Minimum (WCAG) | 44×44px |
| Recommended | 48×48px |
| Apple HIG | 44×44pt |
| Material Design | 48×48dp |

### Implementation

```css
.touch-target {
  min-height: 44px;
  min-width: 44px;

  /* Padding can extend hit area without visual change */
  padding: 8px;
}

/* Invisible touch area expansion */
.small-button {
  position: relative;
}

.small-button::after {
  content: '';
  position: absolute;
  inset: -8px; /* Expand hit area */
}
```

### Spacing Between Targets

Leave at least 8px between adjacent touch targets to prevent accidental taps.

---

## Touch & Pointer Considerations

### Hover States

```css
/* Only on hover-capable devices */
@media (hover: hover) {
  .button:hover {
    background: var(--hover-bg);
  }
}
```

Prevents "stuck" hover on touch devices.

### Tap Highlight

```css
/* Remove default iOS tap highlight */
button, a, [role="button"] {
  -webkit-tap-highlight-color: transparent;
}

/* Provide alternative feedback */
button:active {
  transform: scale(0.97);
}
```

### Auto-Focus

```css
/* Don't auto-focus on touch devices */
@media (pointer: coarse) {
  /* Touch device - avoid auto-focus */
}

@media (pointer: fine) {
  /* Mouse/trackpad - auto-focus acceptable */
}
```

---

## State Handling

### Loading States

Always show system status:

```html
<button disabled aria-busy="true">
  <span class="spinner" aria-hidden="true" />
  Loading...
</button>
```

### Empty States

Guide users forward, don't show blank screens:

```html
<div class="empty-state">
  <h2>No items yet</h2>
  <p>Add your first item to get started</p>
  <button>Add item</button>
</div>
```

### Error States

Show recovery path:

```html
<div role="alert" class="error">
  <h2>Something went wrong</h2>
  <p>We couldn't load your data.</p>
  <button>Try again</button>
</div>
```

### Disabled States

```css
/* Disabled buttons shouldn't have tooltips */
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

---

## Reduced Motion

### System Preference

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### JavaScript Check

```js
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (prefersReducedMotion) {
  // Skip or minimize animations
}
```

---

## Progressive Enhancement

### Layer Architecture

1. **HTML** - Semantic structure, works without CSS/JS
2. **CSS** - Visual presentation, animations
3. **JavaScript** - Interactivity, enhancements

Each layer should work independently. Lower layers provide fallbacks.

### Example

```html
<!-- Works without JS -->
<details>
  <summary>FAQ Question</summary>
  <p>Answer content...</p>
</details>

<!-- Enhanced with JS -->
<script>
  // Add smooth animation, but fallback works
</script>
```

---

## Checklist

### Quick Audit

```
[ ] Contrast ratios meet 4.5:1 (normal text)
[ ] All interactive elements focusable via Tab
[ ] Focus indicators visible
[ ] Escape closes modals/dropdowns
[ ] Touch targets ≥44px
[ ] Images have alt text
[ ] Icon-only buttons have aria-label
[ ] Form inputs have labels
[ ] Error messages associated with inputs
[ ] Reduced motion respected
[ ] No color as sole indicator
[ ] Semantic HTML used
```

### Testing Methods

1. **Keyboard only** - Tab through entire interface
2. **Screen reader** - VoiceOver (Mac), NVDA (Windows)
3. **Zoom to 200%** - Content should remain usable
4. **Automated tools** - axe, Lighthouse (catch ~57% of issues)
5. **Manual review** - For context-dependent issues
