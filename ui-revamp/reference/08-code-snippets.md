# Code Snippets

Copy-paste CSS and JS patterns for common UI improvements.

---

## Universal CSS Reset

Apply to ANY project for instant improvement:

```css
/* ========================================
   UI REVAMP FOUNDATION
   ======================================== */

/* === TYPOGRAPHY === */

body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

/* Prevent iOS zoom on input focus */
input,
textarea,
select,
button {
  font-size: 16px;
}

/* Tabular numbers for data */
.numeric,
[data-numeric],
table td,
.timer,
.price,
.count {
  font-variant-numeric: tabular-nums;
}

/* === MOTION SYSTEM === */

:root {
  /* Easing curves */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);

  /* Durations */
  --duration-instant: 100ms;
  --duration-fast: 150ms;
  --duration-normal: 200ms;
  --duration-slow: 300ms;
}

/* Respect user preferences */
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

/* === INTERACTION === */

/* Only apply hover on hover-capable devices */
@media (hover: hover) {
  .interactive:hover {
    /* hover styles */
  }
}

/* Remove iOS tap highlight */
button,
a,
[role="button"] {
  -webkit-tap-highlight-color: transparent;
}

/* Focus rings that respect border-radius */
:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--bg, white),
    0 0 0 4px var(--focus-ring, #3b82f6);
}

/* === SPACING SCALE (4px base) === */

:root {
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
}

/* === TOUCH TARGETS === */

.touch-target {
  min-height: 44px;
  min-width: 44px;
}
```

---

## Button Press Feedback

### CSS Only

```css
.button {
  transition: transform var(--duration-fast, 150ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
}

.button:active {
  transform: scale(0.97);
}

/* Ensure hover only on capable devices */
@media (hover: hover) {
  .button:hover {
    /* hover styles */
  }
}
```

### React + Framer Motion

```jsx
<motion.button
  whileTap={{ scale: 0.97 }}
  transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
>
  Click me
</motion.button>
```

---

## Modal / Dialog

### CSS Approach

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 200ms ease-out;
}

.modal-overlay.open {
  opacity: 1;
}

.modal-content {
  background: white;
  border-radius: var(--radius-lg, 12px);
  padding: 24px;
  transform: scale(0.95);
  opacity: 0;
  transition:
    transform 200ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 200ms ease-out;
}

.modal-overlay.open .modal-content {
  transform: scale(1);
  opacity: 1;
}

/* Exit (faster) */
.modal-overlay.closing .modal-content {
  transform: scale(0.98);
  opacity: 0;
  transition-duration: 150ms;
}
```

### React + Framer Motion

```jsx
import { AnimatePresence, motion } from 'framer-motion';

function Modal({ isOpen, onClose, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

---

## Dropdown Menu

### Origin-Aware Animation

```jsx
<motion.div
  style={{ transformOrigin: 'top' }} // Match trigger position
  initial={{ opacity: 0, y: -8 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -8 }}
  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
>
  {/* Dropdown content */}
</motion.div>
```

### CSS Only

```css
.dropdown {
  transform-origin: top;
  transform: translateY(-8px);
  opacity: 0;
  transition:
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 180ms ease-out;
  pointer-events: none;
}

.dropdown.open {
  transform: translateY(0);
  opacity: 1;
  pointer-events: auto;
}
```

---

## Tooltip with Delay Management

```jsx
// State to track if any tooltip is showing
const [tooltipActive, setTooltipActive] = useState(false);

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{
    duration: 0.15,
    delay: tooltipActive ? 0 : 0.3, // Skip delay if another tooltip showing
  }}
  onAnimationStart={() => setTooltipActive(true)}
  onAnimationComplete={() => setTooltipActive(false)}
>
  Tooltip content
</motion.div>
```

---

## List Stagger Animation

```jsx
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05, // 50ms between items
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function List({ items }) {
  return (
    <motion.ul variants={container} initial="hidden" animate="show">
      {items.map((item) => (
        <motion.li key={item.id} variants={item}>
          {item.content}
        </motion.li>
      ))}
    </motion.ul>
  );
}
```

---

## Toast / Notification

```jsx
<motion.div
  initial={{ opacity: 0, y: 20, scale: 0.9 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  exit={{ opacity: 0, y: -10 }}
  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
  className="toast"
>
  {message}
</motion.div>
```

---

## Page Transitions

```jsx
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

function AnimatedRoutes({ children }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
```

---

## Hover Scale (Cards)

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

---

## Skeleton Loading

```css
@keyframes pulse {
  0%,
  100% {
    opacity: 0.4;
  }
  50% {
    opacity: 0.8;
  }
}

.skeleton {
  background: var(--gray-200);
  border-radius: var(--radius-sm);
  animation: pulse 1.5s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .skeleton {
    animation: none;
    opacity: 0.6;
  }
}
```

---

## Focus Ring

```css
/* Works with any border-radius */
:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--bg, white),
    0 0 0 4px var(--focus-ring, hsl(220, 90%, 50%));
}

/* Alternative with offset */
.focus-offset:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}
```

---

## Expand Touch Target

```css
/* Make small element have larger hit area */
.small-icon-button {
  position: relative;
  width: 24px;
  height: 24px;
}

.small-icon-button::after {
  content: '';
  position: absolute;
  inset: -10px; /* Expand hit area to 44x44 */
}
```

---

## Disabled State

```css
button:disabled,
[aria-disabled='true'] {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none; /* Prevent interaction */
}

/* Don't show tooltips on disabled */
button:disabled + .tooltip {
  display: none;
}
```

---

## Spring Presets (Framer Motion)

```jsx
// Snappy (buttons, toggles)
const snappy = { type: 'spring', stiffness: 450, damping: 35 };

// Smooth (modals, panels)
const smooth = { type: 'spring', stiffness: 250, damping: 28 };

// Bouncy (playful, notifications)
const bouncy = { type: 'spring', stiffness: 300, damping: 12 };

// Heavy (large elements)
const heavy = { type: 'spring', stiffness: 120, damping: 22 };

// Usage
<motion.div transition={smooth}>...</motion.div>;
```

---

## CSS Variables for Design Tokens

```css
:root {
  /* Colors */
  --primary: oklch(55% 0.2 250);
  --primary-hover: oklch(50% 0.22 250);
  --error: oklch(55% 0.2 25);
  --success: oklch(65% 0.2 145);

  /* Neutrals */
  --gray-50: oklch(98% 0.005 250);
  --gray-100: oklch(95% 0.005 250);
  --gray-200: oklch(90% 0.01 250);
  --gray-500: oklch(60% 0.01 250);
  --gray-900: oklch(20% 0.01 250);

  /* Semantic */
  --bg: var(--gray-50);
  --text-primary: var(--gray-900);
  --text-secondary: var(--gray-500);
  --border: var(--gray-200);

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);

  /* Radius */
  --radius-sm: 6px;
  --radius-lg: 12px;

  /* Focus */
  --focus-ring: var(--primary);
}
```

---

## 2px Blur Trick

When animation looks slightly off:

```jsx
<motion.div
  animate={{
    filter: ['blur(2px)', 'blur(0px)'],
  }}
  transition={{ duration: 0.2 }}
>
  Content that animates in
</motion.div>
```

Masks imperfections during motion.
