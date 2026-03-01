# shadcn/ui Guide

Modifications and best practices for shadcn/ui components.

---

## Why shadcn/ui

- Copy-paste ownership (not a dependency)
- Built on Radix primitives (accessible by default)
- Tailwind-based (consistent with our patterns)
- Highly customizable

---

## Common Modifications

### Button Component

**File**: `components/ui/button.tsx`

#### Add Press Feedback

```tsx
const buttonVariants = cva(
  // Add these to the base class:
  "transition-transform duration-150 ease-out active:scale-[0.97]",
  // ... rest of variants
);
```

#### Ensure Touch Target

```tsx
const buttonVariants = cva(
  // Add minimum sizes:
  "min-h-[44px] min-w-[44px]",
  // ... rest
);
```

#### Full Example

```tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-sm text-sm font-medium transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] min-h-[44px]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline p-0 min-h-0 min-w-0",
      },
      size: {
        default: "h-11 px-4 py-2", // 44px height
        sm: "h-9 rounded-sm px-3",
        lg: "h-12 rounded-sm px-8",
        icon: "h-11 w-11", // 44px square
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
```

---

### Dialog Component

**File**: `components/ui/dialog.tsx`

#### Improve Animation

Replace default animations with proper easing:

```tsx
// DialogOverlay
<DialogPrimitive.Overlay
  className={cn(
    "fixed inset-0 z-50 bg-black/80",
    // Replace data-state animations:
    "data-[state=open]:animate-in data-[state=open]:fade-in-0",
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
    className
  )}
/>

// DialogContent
<DialogPrimitive.Content
  className={cn(
    "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg",
    // Better animations (not scale from 0):
    "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-98 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]",
    "duration-200",
    className
  )}
/>
```

#### With Framer Motion (Better Control)

```tsx
import { AnimatePresence, motion } from "framer-motion";

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content ref={ref} asChild {...props}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg rounded-lg",
          className
        )}
      >
        {children}
      </motion.div>
    </DialogPrimitive.Content>
  </DialogPortal>
));
```

---

### DropdownMenu Component

**File**: `components/ui/dropdown-menu.tsx`

#### Add Origin-Aware Animation

```tsx
// DropdownMenuContent
<DropdownMenuPrimitive.Content
  className={cn(
    "z-50 min-w-[8rem] overflow-hidden rounded-sm border bg-popover p-1 text-popover-foreground shadow-md",
    // Add transform origin and better animation
    "origin-[var(--radix-dropdown-menu-content-transform-origin)]",
    "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
    "data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
    "duration-150",
    className
  )}
/>
```

---

### Input Component

**File**: `components/ui/input.tsx`

#### Ensure 16px Font (iOS)

```tsx
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          // Ensure 16px minimum to prevent iOS zoom
          "flex h-11 w-full rounded-sm border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
```

---

### Tooltip Component

**File**: `components/ui/tooltip.tsx`

#### Add Delay Management

```tsx
// Create a context for tracking tooltip state
const TooltipGroupContext = React.createContext<{
  isAnyOpen: boolean;
  setIsAnyOpen: (open: boolean) => void;
}>({
  isAnyOpen: false,
  setIsAnyOpen: () => {},
});

export function TooltipGroup({ children }: { children: React.ReactNode }) {
  const [isAnyOpen, setIsAnyOpen] = React.useState(false);
  return (
    <TooltipGroupContext.Provider value={{ isAnyOpen, setIsAnyOpen }}>
      {children}
    </TooltipGroupContext.Provider>
  );
}

// Modified TooltipContent
const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => {
  const { isAnyOpen, setIsAnyOpen } = React.useContext(TooltipGroupContext);

  return (
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      onAnimationStart={() => setIsAnyOpen(true)}
      onAnimationEnd={() => setIsAnyOpen(false)}
      className={cn(
        "z-50 overflow-hidden rounded-sm border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md",
        // Skip delay if another tooltip is open
        isAnyOpen ? "animate-in fade-in-0 duration-150" : "animate-in fade-in-0 duration-150 delay-300",
        className
      )}
      {...props}
    />
  );
});
```

---

### Card Component

**File**: `components/ui/card.tsx`

#### Consistent Border Radius & Shadow

```tsx
const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        // Use consistent radius and shadow
        "rounded-lg border bg-card text-card-foreground shadow-sm",
        className
      )}
      {...props}
    />
  )
);
```

---

### Skeleton Component

**File**: `components/ui/skeleton.tsx`

#### Add Reduced Motion Support

```tsx
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-sm bg-muted",
        // Respect reduced motion
        "motion-reduce:animate-none motion-reduce:opacity-60",
        className
      )}
      {...props}
    />
  );
}
```

---

### Toast Component

**File**: `components/ui/toast.tsx`

#### Better Animation

```tsx
// With Framer Motion
const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Root>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Root ref={ref} asChild {...props}>
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={cn(
        "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-lg border p-6 pr-8 shadow-lg",
        className
      )}
    />
  </ToastPrimitive.Root>
));
```

---

## Global CSS Additions

Add to `globals.css`:

```css
@layer base {
  /* Font smoothing */
  body {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Remove iOS tap highlight */
  button,
  a,
  [role="button"] {
    -webkit-tap-highlight-color: transparent;
  }

  /* Tabular numbers */
  .tabular-nums,
  table td,
  [data-numeric] {
    font-variant-numeric: tabular-nums;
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

@layer utilities {
  /* Hover only on capable devices */
  @media (hover: hover) {
    .hover-lift:hover {
      transform: translateY(-2px);
    }
    .hover-scale:hover {
      transform: scale(1.02);
    }
  }
}
```

---

## Tailwind Config Additions

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      // Better easing
      transitionTimingFunction: {
        "ease-out-custom": "cubic-bezier(0.22, 1, 0.36, 1)",
        "ease-in-custom": "cubic-bezier(0.4, 0, 1, 1)",
      },

      // Custom durations
      transitionDuration: {
        fast: "150ms",
        normal: "200ms",
      },

      // Animations
      keyframes: {
        "zoom-in-95": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "zoom-out-98": {
          from: { opacity: "1", transform: "scale(1)" },
          to: { opacity: "0", transform: "scale(0.98)" },
        },
      },
      animation: {
        "zoom-in-95": "zoom-in-95 200ms cubic-bezier(0.22, 1, 0.36, 1)",
        "zoom-out-98": "zoom-out-98 150ms cubic-bezier(0.4, 0, 1, 1)",
      },
    },
  },
};
```

---

## Component Checklist

When using shadcn components, verify:

```
[ ] Button has active:scale-[0.97] for press feedback
[ ] Button height is at least 44px (h-11)
[ ] Input font-size is 16px (text-base)
[ ] Dialog scales from 0.95, not 0
[ ] Dialog exit is faster (150ms) than enter (200ms)
[ ] Dropdown has proper transform-origin
[ ] No linear easing in animations
[ ] Reduced motion is respected
[ ] Focus rings use ring-2 ring-offset-2 pattern
[ ] Consistent border-radius (rounded-sm or rounded-lg)
```

---

## Common Anti-Patterns in shadcn

```tsx
// ❌ BAD: Default zoom-in-90 scales too much
"data-[state=open]:zoom-in-90"

// ✅ GOOD: Scale from 0.95
"data-[state=open]:zoom-in-95"

// ❌ BAD: Missing press feedback
<Button>Click</Button>

// ✅ GOOD: Has press feedback
<Button className="active:scale-[0.97]">Click</Button>

// ❌ BAD: Small touch target
<Button size="sm" className="h-8">Tiny</Button>

// ✅ GOOD: Meets 44px minimum
<Button size="sm" className="h-11">Proper</Button>

// ❌ BAD: Text input without 16px font
<Input className="text-sm" />

// ✅ GOOD: 16px minimum
<Input className="text-base" />
```
