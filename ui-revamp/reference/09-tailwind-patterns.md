# Tailwind CSS Patterns

Tailwind-specific implementations of UI revamp rules.

---

## Config Setup

### tailwind.config.js

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      // Custom easing curves
      transitionTimingFunction: {
        'ease-out-custom': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'ease-in-custom': 'cubic-bezier(0.4, 0, 1, 1)',
        snappy: 'cubic-bezier(0.2, 0, 0, 1)',
      },

      // Animation durations
      transitionDuration: {
        fast: '150ms',
        normal: '200ms',
        slow: '300ms',
      },

      // Custom animations
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        'fade-in': 'fade-in 200ms cubic-bezier(0.22, 1, 0.36, 1)',
        skeleton: 'pulse 1.5s ease-in-out infinite',
      },

      // Border radius (pick ONE or TWO)
      borderRadius: {
        sm: '6px',
        lg: '12px',
      },

      // Spacing scale (optional, Tailwind already uses good scale)
      // You can restrict to specific values if needed
    },
  },
};
```

---

## Base Styles

Add to your global CSS file:

```css
@layer base {
  /* Font smoothing */
  body {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Prevent iOS zoom on inputs */
  input,
  textarea,
  select {
    @apply text-base; /* 16px minimum */
  }

  /* Remove tap highlight */
  button,
  a,
  [role='button'] {
    -webkit-tap-highlight-color: transparent;
  }

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
}
```

---

## Button Component

### Basic Button with Press Feedback

```jsx
function Button({ children, variant = 'primary', ...props }) {
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'border border-gray-300 bg-transparent hover:bg-gray-50',
    tertiary: 'text-blue-600 hover:text-blue-700 p-0',
    destructive: 'bg-red-600 text-white hover:bg-red-700',
  };

  return (
    <button
      className={`
        rounded-sm px-4 py-2.5 font-medium
        transition-transform duration-fast ease-out-custom
        active:scale-[0.97]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
```

### Hover Only on Hover-Capable Devices

```jsx
// In global CSS
@layer utilities {
  @media (hover: hover) {
    .hover-scale:hover {
      @apply scale-[1.02];
    }
    .hover-lift:hover {
      @apply -translate-y-0.5;
    }
  }
}

// Usage
<button className="transition-transform duration-normal ease-out-custom hover-scale active:scale-[0.97]">
  Click me
</button>
```

---

## Focus States

### Ring Style (Recommended)

```jsx
// Add to components
className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"

// Or create utility class
@layer components {
  .focus-ring {
    @apply focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2;
  }
}
```

---

## Touch Targets

### Minimum 44px

```jsx
// Button with proper touch target
<button className="min-h-[44px] min-w-[44px] px-4 py-2">
  Click
</button>

// Icon button
<button className="flex h-11 w-11 items-center justify-center rounded-sm">
  <Icon className="h-5 w-5" />
</button>

// Expanded hit area for small icons
<button className="relative p-2">
  <Icon className="h-4 w-4" />
  {/* Expand hit area */}
  <span className="absolute inset-[-8px]" />
</button>
```

---

## Typography

### Tabular Numbers

```jsx
// For prices, timers, tables
<span className="tabular-nums">$1,234.56</span>
<span className="tabular-nums">12:34:56</span>

// In table cells
<td className="tabular-nums text-right">1,234</td>
```

### Font Hierarchy

```jsx
// Primary heading
<h1 className="text-2xl font-semibold tracking-tight text-gray-900">
  Title
</h1>

// Secondary heading
<h2 className="text-lg font-medium text-gray-900">
  Subtitle
</h2>

// Body text
<p className="text-base text-gray-600">
  Description
</p>

// Muted/secondary text
<span className="text-sm text-gray-500">
  Metadata
</span>
```

---

## Cards & Shadows

### Consistent Shadow System

```jsx
// Card with subtle shadow
<div className="rounded-lg bg-white p-6 shadow-sm">
  Content
</div>

// Elevated card
<div className="rounded-lg bg-white p-6 shadow-md">
  Content
</div>

// Hover lift (desktop only)
<div className="rounded-lg bg-white p-6 shadow-sm transition-shadow duration-normal hover:shadow-md">
  Content
</div>
```

### Replace Borders with Shadow

```jsx
// Instead of border
<div className="rounded-lg border border-gray-200 p-6">
  ❌ Uses border
</div>

// Use shadow
<div className="rounded-lg bg-white p-6 shadow-sm">
  ✅ Uses shadow
</div>
```

---

## Spacing

### Consistent Scale

```jsx
// Use Tailwind's spacing scale consistently
// gap-1 = 4px, gap-2 = 8px, gap-3 = 12px, gap-4 = 16px...

// Card content
<div className="space-y-4 p-6">
  <h3 className="text-lg font-medium">Title</h3>
  <p className="text-gray-600">Description</p>
  <div className="flex gap-3">
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
  </div>
</div>

// Form fields
<div className="space-y-4">
  <input className="..." />
  <input className="..." />
  <button className="...">Submit</button>
</div>
```

---

## Modal / Dialog

```jsx
// Overlay
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
  {/* Content */}
  <div
    className="
      w-full max-w-md rounded-lg bg-white p-6 shadow-xl
      animate-in fade-in zoom-in-95 duration-200
    "
  >
    {children}
  </div>
</div>

// With Framer Motion
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.98 }}
  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
  className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
>
  {children}
</motion.div>
```

---

## Dropdown

```jsx
<div className="relative">
  <button className="...">Trigger</button>

  {/* Dropdown content - origin-aware */}
  <div
    className="
      absolute left-0 top-full mt-1
      origin-top
      rounded-sm bg-white p-2 shadow-lg
      animate-in fade-in slide-in-from-top-2 duration-150
    "
  >
    {items}
  </div>
</div>
```

---

## Skeleton Loading

```jsx
function Skeleton({ className }) {
  return (
    <div
      className={`animate-skeleton rounded bg-gray-200 ${className}`}
    />
  );
}

// Usage
<div className="space-y-4">
  <Skeleton className="h-8 w-3/4" />
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-5/6" />
</div>
```

---

## Icons

### Consistent Sizing

```jsx
// Navigation icons
<Icon className="h-5 w-5" />

// Inline with text
<Icon className="h-4 w-4" />

// Button icons
<button className="flex items-center gap-2">
  <Icon className="h-4 w-4" />
  Label
</button>

// Large empty state
<Icon className="h-12 w-12 text-gray-400" />
```

---

## Border Radius Consistency

### Pick ONE or TWO Values

```jsx
// Small (buttons, inputs, chips)
className="rounded-sm"  // 6px

// Large (cards, modals)
className="rounded-lg"  // 12px

// Consistent usage
<button className="rounded-sm ...">Button</button>
<input className="rounded-sm ..." />
<div className="rounded-lg ...">Card</div>
<div className="rounded-lg ...">Modal</div>
```

---

## Color Consistency

### Using CSS Variables

```css
@layer base {
  :root {
    --primary: 220 90% 50%;
    --primary-foreground: 0 0% 100%;

    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;

    --muted: 220 14% 96%;
    --muted-foreground: 220 9% 46%;
  }
}
```

```jsx
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
      },
    },
  },
};
```

---

## Anti-Patterns to Avoid

```jsx
// ❌ BAD: Arbitrary values everywhere
className="p-[13px] mt-[17px] rounded-[7px]"

// ✅ GOOD: Use scale
className="p-3 mt-4 rounded-sm"

// ❌ BAD: Multiple border-radius values
className="rounded-md" // in one place
className="rounded-lg" // in another
className="rounded-xl" // in another

// ✅ GOOD: Consistent (pick ONE or TWO)
className="rounded-sm" // small elements
className="rounded-lg" // large elements

// ❌ BAD: transition-all
className="transition-all duration-200"

// ✅ GOOD: Specific properties
className="transition-transform duration-150"
className="transition-colors duration-150"

// ❌ BAD: No reduced motion support
className="animate-bounce"

// ✅ GOOD: Respect preferences
className="animate-bounce motion-reduce:animate-none"
```
