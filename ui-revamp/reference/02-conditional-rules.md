# Conditional Rules (Context-Dependent)

These 37 rules apply based on specific conditions. Use the "IF condition THEN action" format.

---

## Animation Duration Rules

### Rule 1: Frequency Determines Animation
**IF** element used constantly (100+ times/day)
**THEN** no animation - speed is the feature

**IF** element used hourly
**THEN** minimal animation (100-150ms) or instant

**IF** element used daily
**THEN** purposeful, quick animations (150-200ms)

**IF** element used rarely (weekly/monthly)
**THEN** rich, delightful animations (300ms+)

### Rule 2: Element Size Determines Duration
**IF** small element (icons, buttons)
**THEN** 100-150ms duration

**IF** medium element (cards, dropdowns)
**THEN** 150-200ms duration

**IF** large element (modals, panels)
**THEN** 200-250ms duration

**IF** full-page transition
**THEN** 250-300ms duration

### Rule 3: Exit Animation Strategy
**IF** high-frequency action
**THEN** instant exit (no animation)

**IF** moderate frequency
**THEN** exit animation 60-80% of entrance duration

**IF** rare action
**THEN** symmetric animation allowed (same as entrance)

---

## Easing Selection Rules

### Rule 4: Entry Animation Easing
**IF** element is entering/opening
**THEN** use ease-out or spring physics

```css
/* ease-out */
transition: transform 200ms ease-out;
/* or custom */
transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
```

### Rule 5: Exit Animation Easing
**IF** element is exiting/closing
**THEN** use ease-in or instant

```css
transition: transform 150ms ease-in;
/* or instant - no transition */
```

### Rule 6: Spring vs Easing
**IF** animation is interruptible (can be cancelled mid-way)
**THEN** use spring physics

**IF** gesture-driven UI
**THEN** use spring physics

**IF** simple CSS transition
**THEN** use easing curves

**IF** predictable timing is needed
**THEN** use easing curves

---

## Spring Physics Rules

### Rule 7: Snappy Feel
**IF** buttons, small elements, quick feedback needed
**THEN** stiffness 400-500, damping 30-40

```jsx
transition={{ type: "spring", stiffness: 450, damping: 35 }}
```

### Rule 8: Smooth Feel
**IF** modals, panels, larger surfaces
**THEN** stiffness 200-300, damping 25-30

```jsx
transition={{ type: "spring", stiffness: 250, damping: 28 }}
```

### Rule 9: Bouncy Feel
**IF** playful UI, notifications, casual context
**THEN** stiffness 300, damping 10-15

```jsx
transition={{ type: "spring", stiffness: 300, damping: 12 }}
```

### Rule 10: Heavy Feel
**IF** large elements, page-level transitions
**THEN** stiffness 100-150, damping 20-25

```jsx
transition={{ type: "spring", stiffness: 120, damping: 22 }}
```

---

## Tooltip Rules

### Rule 11: First Tooltip Delay
**IF** showing first tooltip (none currently visible)
**THEN** delay 300ms before appearing

```jsx
transition={{ delay: 0.3, duration: 0.15 }}
```

### Rule 12: Subsequent Tooltip
**IF** any tooltip already visible
**THEN** show instantly (no delay)

```jsx
transition={{ duration: 0.15 }} // No delay
```

---

## Scale Transform Rules

### Rule 13: Modal/Dialog Enter
**IF** dialog/modal is opening
**THEN** scale from 0.95 to 1 (minimum 0.93)

```jsx
initial={{ opacity: 0, scale: 0.95 }}
animate={{ opacity: 1, scale: 1 }}
```

### Rule 14: Modal/Dialog Exit
**IF** dialog/modal is closing
**THEN** scale from 1 to 0.98 with shorter duration

```jsx
exit={{ opacity: 0, scale: 0.98 }}
transition={{ duration: 0.15 }}
```

### Rule 15: Button Press Scale
**IF** button is pressed (:active)
**THEN** scale to 0.97-0.98

```css
button:active {
  transform: scale(0.97);
}
```

---

## Transform Origin Rules

### Rule 16: Dropdown Origin
**IF** dropdown emerges from trigger
**THEN** set transformOrigin to match trigger position

```jsx
// Trigger at top
style={{ transformOrigin: 'top' }}
initial={{ opacity: 0, y: -8 }}
animate={{ opacity: 1, y: 0 }}

// Trigger at bottom
style={{ transformOrigin: 'bottom' }}
initial={{ opacity: 0, y: 8 }}
animate={{ opacity: 1, y: 0 }}
```

### Rule 17: Context Menu Origin
**IF** context menu appears at cursor
**THEN** set transformOrigin to cursor position

---

## List Animation Rules

### Rule 18: Stagger Duration
**IF** animating a list of items
**THEN** stagger 30-70ms between items

**IF** many items (10+)
**THEN** use shorter stagger (30-40ms)

**IF** few items (3-5)
**THEN** use longer stagger (50-70ms)

```jsx
const container = {
  animate: { transition: { staggerChildren: 0.05 }}
}
```

---

## Perception Time Rules

### Rule 19: Instant Perception
**IF** duration < 100ms
**THEN** feels instant to user (use for very fast feedback)

### Rule 20: Responsive Perception
**IF** duration 100-300ms
**THEN** feels responsive (ideal range for UI)

### Rule 21: Loading Perception
**IF** duration 300-1000ms
**THEN** feels like loading (telegraph this with loading state)

### Rule 22: Long Wait
**IF** duration > 1000ms
**THEN** requires progress indicator (spinner, progress bar)

---

## Device-Specific Rules

### Rule 23: Hover States
**IF** device is hover-capable (desktop)
**THEN** apply hover styles

**IF** device is touch-only
**THEN** skip hover styles

```css
@media (hover: hover) {
  .element:hover { /* hover styles */ }
}
```

### Rule 24: Touch Auto-Focus
**IF** device is touch-capable
**THEN** do NOT auto-focus inputs

**IF** device is desktop
**THEN** auto-focus is acceptable

### Rule 25: Tap Highlight
**IF** iOS device
**THEN** customize or disable tap highlight

```css
button {
  -webkit-tap-highlight-color: transparent;
}
```

---

## Typography Rules

### Rule 26: Tabular Numbers
**IF** displaying numbers in tables, timers, prices
**THEN** use tabular-nums

```css
font-variant-numeric: tabular-nums;
```

### Rule 27: Fluid Typography
**IF** responsive heading needed
**THEN** use clamp()

```css
font-size: clamp(32px, 5vw, 64px);
```

### Rule 28: Letter Spacing
**IF** small caps or uppercase labels
**THEN** increase letter-spacing

**IF** large headings
**THEN** slightly tighten letter-spacing

---

## Focus Management Rules

### Rule 29: Focus Ring Style
**IF** element has border-radius
**THEN** use box-shadow for focus (respects radius)

```css
:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--bg), 0 0 0 4px var(--ring);
}
```

### Rule 30: Gradient Text Selection
**IF** text uses gradient fill
**THEN** unset gradient on ::selection

---

## Animation Polish Rules

### Rule 31: Imperfect Animation Fix
**IF** animation looks slightly off despite correct settings
**THEN** add subtle blur during motion

```jsx
animate={{ filter: ["blur(2px)", "blur(0px)"] }}
```

### Rule 32: Will-Change Hint
**IF** element will definitely animate
**THEN** apply will-change hint (sparingly)

```css
.will-animate {
  will-change: transform, opacity;
}
```

### Rule 33: Looping Animation
**IF** element has looping animation
**THEN** pause when off-screen

---

## Validation Test Rules

### Rule 34: Blur Test
**IF** blur test fails (can't identify hierarchy at 5-10px blur)
**THEN** revise visual weight distribution

### Rule 35: Squint Test
**IF** squint test fails (no clear focal point)
**THEN** strengthen primary element visual weight

### Rule 36: Fresh Eyes Review
**IF** 24 hours have passed since implementation
**THEN** review for any issues fatigue missed

### Rule 37: Destructive Action
**IF** action is destructive (delete, remove, clear)
**THEN** require confirmation dialog
