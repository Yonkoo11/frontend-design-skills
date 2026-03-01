# Decision Frameworks

When to animate, what easing to use, how to handle borders, and more.

---

## Framework 1: Should I Animate This?

### Flowchart

```
START
  │
  ▼
Is it keyboard-triggered? ──YES──► NO ANIMATION
  │
  NO
  │
  ▼
Used 100+ times/day? ──YES──► NO ANIMATION
  │
  NO
  │
  ▼
Is speed the primary value? ──YES──► NO ANIMATION (or ≤100ms)
  │
  NO
  │
  ▼
How frequently used?
  │
  ├── Constantly ──► NO ANIMATION
  │
  ├── Hourly ──► MINIMAL (100-150ms)
  │
  ├── Daily ──► PURPOSEFUL (150-200ms)
  │
  └── Rarely ──► DELIGHTFUL (300ms+)
```

### Quick Reference

| Trigger | Animation |
|---------|-----------|
| Keyboard shortcut | None |
| Command palette | None |
| Search results | None |
| Tab switching (keyboard) | None |
| Dropdown (mouse) | 180ms |
| Modal (mouse) | 200ms |
| Toast notification | 200ms + spring |
| First-run experience | 300ms+ |

---

## Framework 2: Spring vs Easing

### Decision Tree

```
START
  │
  ▼
Is animation interruptible? ──YES──► SPRING
(can user cancel mid-animation?)
  │
  NO
  │
  ▼
Is it gesture-driven? ──YES──► SPRING
(drag, swipe, pinch)
  │
  NO
  │
  ▼
Need physics-like behavior? ──YES──► SPRING
(momentum, bounce)
  │
  NO
  │
  ▼
Simple CSS transition? ──YES──► EASING
  │
  NO
  │
  ▼
Predictable timing required? ──YES──► EASING
  │
  NO
  │
  ▼
DEFAULT ──► EASING (simpler to implement)
```

### Quick Reference

| Context | Use |
|---------|-----|
| Buttons | Easing |
| Modals (simple) | Easing |
| Drag & drop | Spring |
| Swipe gestures | Spring |
| Carousel/slider | Spring |
| Notifications | Spring |
| Tooltips | Easing |

---

## Framework 3: Which Easing Curve?

### Decision Tree

```
START
  │
  ▼
Is element entering/appearing? ──YES──► EASE-OUT
                                        (fast start, slow end)
  │
  NO
  │
  ▼
Is element exiting/closing? ──YES──► EASE-IN or INSTANT
                                     (slow start, fast end)
  │
  NO
  │
  ▼
Is it a signature animation? ──YES──► CUSTOM CURVE
                                       (from easings.co)
  │
  NO
  │
  ▼
DEFAULT ──► EASE-OUT
```

### Recommended Curves

```css
/* Entrances */
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);

/* Exits */
--ease-in: cubic-bezier(0.4, 0, 1, 1);

/* Snappy interactions */
--ease-snappy: cubic-bezier(0.2, 0, 0, 1);
```

---

## Framework 4: Replace Borders With...

### Decision Tree

```
START
  │
  ▼
Need separation between elements?
  │
  YES
  │
  ▼
Can shadow work? ──YES──► USE SHADOW
(implies elevation)       box-shadow: 0 1px 3px rgba(0,0,0,0.06)
  │
  NO
  │
  ▼
Can background color work? ──YES──► USE BACKGROUND DIFFERENCE
(section separation)
  │
  NO
  │
  ▼
Can more spacing work? ──YES──► USE SPACING
(grouping principle)
  │
  NO
  │
  ▼
DEFAULT ──► USE BORDER (1px, subtle)
            border: 1px solid var(--border)
```

### When Borders Are OK

- Form field borders (clear affordance)
- Table grids (structural definition)
- Focus indicators (must be visible)
- Explicit dividers (user expects line)

---

## Framework 5: Button Hierarchy

### Visual Weight Levels

```
PRIMARY (one per view)
├── Solid background
├── High contrast text
├── Font-weight: 500-600
└── Most visual weight

SECONDARY
├── Outline/ghost style
├── Border: 1px solid
├── Background: transparent
└── Medium visual weight

TERTIARY
├── Link style
├── No border
├── Minimal padding
└── Lowest visual weight

DESTRUCTIVE (special case)
├── Error/red color
├── Solid or outline
└── Always requires confirmation
```

### Decision Process

1. Identify the single most important action → PRIMARY
2. Other actions that aren't primary → SECONDARY
3. Less important/utility actions → TERTIARY
4. Irreversible actions → DESTRUCTIVE + CONFIRMATION

---

## Framework 6: Touch Target Sizing

### Decision Tree

```
START
  │
  ▼
Is it interactive (clickable/tappable)?
  │
  YES
  │
  ▼
Is visual size ≥44px? ──YES──► OK
  │
  NO
  │
  ▼
Can increase visual size? ──YES──► INCREASE SIZE
  │
  NO
  │
  ▼
Can expand hit area invisibly? ──YES──► USE PSEUDO-ELEMENT
                                         ::after { inset: -8px }
  │
  NO
  │
  ▼
VIOLATION ──► Must fix or remove element
```

### Minimum Sizes

| Element | Minimum | Recommended |
|---------|---------|-------------|
| Buttons | 44×44px | 48×48px |
| Links (inline) | 44px height | 48px height |
| Icons (clickable) | 44×44px | 48×48px |
| Form controls | 44×44px | 48×48px |

---

## Framework 7: Focus State Approach

### Decision Tree

```
START
  │
  ▼
Is element interactive? ──NO──► NO FOCUS STATE NEEDED
  │
  YES
  │
  ▼
Does it have border-radius? ──YES──► USE BOX-SHADOW
                                      (respects radius)
  │
  NO
  │
  ▼
USE OUTLINE or BOX-SHADOW
(either works)
```

### Implementation

```css
/* Box-shadow approach (recommended) */
:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--bg),           /* Inner ring matches bg */
    0 0 0 4px var(--focus-ring);   /* Outer visible ring */
}

/* Outline approach (simpler) */
:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}
```

---

## Framework 8: Loading State Type

### Decision Tree

```
START
  │
  ▼
How long is the wait?
  │
  ├── <300ms ──► NO LOADING INDICATOR
  │              (feels instant)
  │
  ├── 300ms-1s ──► SPINNER
  │                (simple feedback)
  │
  ├── 1-3s ──► SKELETON
  │            (content placeholder)
  │
  └── >3s ──► PROGRESS BAR
              (show completion %)
```

### Implementation Notes

- Delay showing spinner by 300ms (avoid flash for fast loads)
- Skeleton should match final layout structure
- Progress bar needs actual progress data (not fake)

---

## Framework 9: Animation Duration by Size

```
START
  │
  ▼
What size is the element?
  │
  ├── Small (icon, button) ──► 100-150ms
  │
  ├── Medium (card, dropdown) ──► 150-200ms
  │
  ├── Large (modal, panel) ──► 200-250ms
  │
  └── Full-page ──► 250-300ms (MAX)
```

### Quick Reference Table

| Size | Duration | Examples |
|------|----------|----------|
| XS | 100ms | Icon, toggle |
| S | 150ms | Button, chip |
| M | 180ms | Card, dropdown |
| L | 200ms | Modal, dialog |
| XL | 250ms | Side panel |
| Page | 300ms | Page transition |

---

## Framework 10: Dark Mode Color Adjustment

### Decision Tree

```
START
  │
  ▼
Converting to dark mode?
  │
  YES
  │
  ▼
Pure black background? ──NO──► Use dark gray (e.g., #0a0a0a)
  │                            (pure black is too harsh)
  YES
  │
  ▼
AVOID ──► Use dark gray instead
```

### Color Adjustments

```css
/* Light mode */
--bg: white;
--text: oklch(20% 0.01 250);
--shadow: rgba(0, 0, 0, 0.1);

/* Dark mode */
--bg: oklch(12% 0.01 250);        /* Not pure black */
--text: oklch(90% 0.01 250);      /* Not pure white */
--shadow: none;                    /* Shadows less effective */
```

---

## Framework 11: Microinteraction Design (Dan Saffer)

### Four-Part Structure

```
1. TRIGGER
   └── What initiates? (user action, system event)

2. RULES
   └── What happens during? (behavior, constraints)

3. FEEDBACK
   └── How does user know? (visual, haptic, audio)

4. LOOPS & MODES
   └── Long-term behavior? (repeated use, context changes)
```

### Example: Button Press

| Part | Implementation |
|------|----------------|
| Trigger | mousedown / touchstart |
| Rules | Scale to 0.97, duration 150ms |
| Feedback | Visual scale, subtle shadow change |
| Loops | Same every time (predictable) |

### Principles

1. **Subtlety** - Flow without demanding attention
2. **Predictability** - Users anticipate outcomes
3. **Continuity** - Fluid transitions show relationships
4. **Restraint** - Do as much as possible with as little as possible
