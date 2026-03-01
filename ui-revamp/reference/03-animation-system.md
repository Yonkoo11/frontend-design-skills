# Animation System

Complete reference for timing, easing, and spring physics.

---

## The Frequency Principle

**Animation value is INVERSELY proportional to usage frequency.**

| Usage | Animation Approach | Duration |
|-------|-------------------|----------|
| Rare (weekly/monthly) | Rich, delightful | 300ms+, choreographed |
| Regular (daily) | Purposeful, quick | 150-200ms, simple |
| Frequent (hourly) | Minimal | 100-150ms |
| Constant (100s/day) | **NONE** | Instant |

### Real-World Examples

- **Raycast**: Zero animation on open (used constantly)
- **Slack**: Instant message appearance (typing rapidly)
- **Linear**: Minimal nav transitions (switching constantly)
- **Stripe Dashboard**: Smooth page transitions (browsed, not hammered)

---

## Timing Reference

### By Element Type

| Element | Duration | Notes |
|---------|----------|-------|
| Button press feedback | 150ms | Scale to 0.97 |
| Modal/dialog enter | 200ms | Scale from 0.95 |
| Modal/dialog exit | 150ms | Scale to 0.98 or instant |
| Dropdown open | 180ms | Origin-aware transform |
| Dropdown close | 150ms | Or instant |
| Tooltip appear | 150ms | After 300ms delay (first only) |
| Toast enter | 200ms | Often with spring |
| Toast exit | 150ms | Or instant |
| Page transition | 250ms | Max 300ms |
| List item stagger | 30-70ms | Between each item |

### By Perception

| Duration | User Perception |
|----------|-----------------|
| <100ms | Instant |
| 100-300ms | Responsive |
| 300-1000ms | Loading (needs indicator) |
| >1000ms | Requires progress bar |

---

## Easing Functions

### Built-in CSS (Often Too Weak)

```css
ease        /* default, often too subtle */
ease-in     /* slow start, fast end - for exits */
ease-out    /* fast start, slow end - for enters */
ease-in-out /* slow start and end - rarely useful */
linear      /* NEVER use for UI */
```

### Recommended Custom Curves

| Feel | Cubic-Bezier | Use Case |
|------|--------------|----------|
| Strong ease-out | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary choice for entrances |
| Snappy | `cubic-bezier(0.2, 0, 0, 1)` | Quick, precise feedback |
| Smooth ease-out | `cubic-bezier(0, 0, 0.2, 1)` | Standard entrances |
| Smooth ease-in | `cubic-bezier(0.4, 0, 1, 1)` | Standard exits |

### When to Use What

**Entrances (opening, appearing)**: ease-out or spring
- Fast start catches attention
- Slow end feels settled

**Exits (closing, disappearing)**: ease-in or instant
- Slow start gives time to register
- Fast end clears the way
- Often better to skip entirely

---

## Spring Physics

Springs create the most natural-feeling motion through physical simulation.

### Core Parameters

```jsx
transition={{
  type: "spring",
  stiffness: 300,  // Higher = more sudden movement
  damping: 30,     // Higher = less bounce, more controlled
  mass: 1          // Higher = more lethargic, sluggish feel
}}
```

### Preset Configurations

| Feel | Stiffness | Damping | Mass | Use Case |
|------|-----------|---------|------|----------|
| Snappy | 400-500 | 30-40 | 1 | Buttons, toggles, small elements |
| Smooth | 200-300 | 25-30 | 1 | Modals, panels, cards |
| Bouncy | 300 | 10-15 | 1 | Playful UI, notifications |
| Heavy | 100-150 | 20-25 | 1 | Large elements, pages |

### Spring vs Easing Decision

**Use Springs When:**
- Animation can be interrupted
- Gesture-driven interaction
- Physics-based (drag, flick)
- Organic, alive feeling needed

**Use Easing When:**
- Simple CSS transition
- Predictable timing needed
- Sequential animations
- No interactivity during animation

---

## Animation Patterns

### Button Press Feedback

```css
.button {
  transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.button:active {
  transform: scale(0.97);
}
```

Scale range: 0.96-0.98 (subtle but perceptible)

### Modal/Dialog

```jsx
// Framer Motion / Motion
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.98 }}
  transition={{
    duration: 0.2,
    ease: [0.22, 1, 0.36, 1],
    exit: { duration: 0.15 }
  }}
/>
```

**Never scale from 0** - minimum 0.93-0.95

### Dropdown Menu (Origin-Aware)

```jsx
<motion.div
  style={{ transformOrigin: 'top' }} // Match trigger position
  initial={{ opacity: 0, y: -8 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -8 }}
  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
/>
```

Always set `transform-origin` to match trigger location.

### Tooltip with Delay Management

```jsx
// First tooltip (none visible)
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.3, duration: 0.15 }}
/>

// Subsequent tooltips (while any visible)
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.15 }} // No delay!
/>
```

Skip delay after first tooltip to feel faster.

### List Stagger

```jsx
// Parent container
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05 // 50ms between items
    }
  }
}

// Child items
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 }
}

// Usage
<motion.ul variants={container} initial="hidden" animate="show">
  {items.map((item) => (
    <motion.li key={item.id} variants={item} />
  ))}
</motion.ul>
```

Stagger timing:
- Few items (3-5): 50-70ms
- Many items (10+): 30-40ms

### Toast/Notification

```jsx
<motion.div
  initial={{ opacity: 0, y: 20, scale: 0.9 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  exit={{ opacity: 0, y: -10 }}
  transition={{ type: "spring", stiffness: 300, damping: 25 }}
/>
```

### Page Transition

```jsx
// Using framer-motion AnimatePresence
<AnimatePresence mode="wait">
  <motion.div
    key={pathname}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
</AnimatePresence>
```

---

## CSS-Only Animation Patterns

### Hover Scale

```css
.card {
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  .card:hover {
    transform: scale(1.02);
  }
}
```

### Fade In on Load

```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 200ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
```

### Skeleton Loading Pulse

```css
@keyframes pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.8; }
}

.skeleton {
  animation: pulse 1.5s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .skeleton {
    animation: none;
    opacity: 0.6;
  }
}
```

### Spin (Loading)

```css
@keyframes spin {
  to { transform: rotate(360deg); }
}

.spinner {
  animation: spin 1s linear infinite;
}
```

---

## Performance Optimization

### GPU-Accelerated Properties Only

**Animate these** (compositor only):
- `transform`
- `opacity`

**Avoid animating** (triggers layout/paint):
- `width`, `height`
- `top`, `left`, `right`, `bottom`
- `margin`, `padding`
- `border-radius`
- `font-size`

### Will-Change Hint

```css
.will-animate {
  will-change: transform, opacity;
}
```

Use sparingly - apply only to elements that will definitely animate.

### Pause Off-Screen Animations

```jsx
// Intersection Observer pattern
const [isVisible, setIsVisible] = useState(false);

<motion.div
  animate={isVisible ? "animate" : "initial"}
/>
```

---

## Anti-Patterns (Never Do)

1. **Linear easing on UI** - Feels robotic
2. **Scale from 0** - Feels broken
3. **Animate keyboard actions** - Speed is the feature
4. **Animate theme toggles** - Elements shouldn't transition
5. **>300ms for functional UI** - Feels slow
6. **Bounce on serious UI** - Undermines trust
7. **Animate width/height** - Use transform instead
8. **Forget reduced motion** - Accessibility violation

---

## The 2px Blur Trick

When animation still looks slightly off:

```jsx
animate={{
  filter: ["blur(2px)", "blur(0px)"]
}}
```

Masks imperfections elegantly during motion.
