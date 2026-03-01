# Banned Defaults - "Discard First 10 Ideas"

## Purpose

This file documents Claude's default design patterns - the "first 10 ideas" that AI reaches for. These patterns are FORBIDDEN in makeover proposals because they produce generic, samey designs.

**Rule:** If a design choice appears in this file, it CANNOT appear in any proposal.

---

## Layout Defaults (BANNED)

### Page Structure

| Pattern | Why It's Banned | What To Do Instead |
|---------|-----------------|-------------------|
| Hero → Features Grid → Testimonials → CTA | Everyone does this exact flow | Jumble the order, remove sections, combine differently |
| Left-aligned hero text + right hero image | The most common split hero | Try right-text, overlapping, stacked, diagonal |
| Standard navbar with centered logo | Safe and forgettable | Side nav, hidden nav, bottom nav, floating orbs |
| 3-column feature cards (identical sizing) | Extremely generic | Vary sizes, use 2 or 5 columns, offset cards, use list |
| Fixed header that shrinks on scroll | Overused interaction | Let it scroll away, make it huge, put nav in footer |
| Footer with 4-column link lists | Standard footer template | Minimal single line, dramatic full-screen, just logo |

### Spacing & Sizing

| Pattern | Why It's Banned |
|---------|-----------------|
| `py-20` on every section | Creates monotonous rhythm |
| `max-w-7xl mx-auto` container everywhere | Safe but boring |
| `gap-8` on all grids | One-size-fits-all thinking |
| `rounded-lg` (8px radius) on everything | Tailwind default, instantly recognizable |
| Consistent padding (no variation) | Real design has intentional density shifts |

---

## Color Defaults (BANNED)

### Primary Colors

| Hex | Name | Why It's Banned |
|-----|------|-----------------|
| `#3B82F6` | Tailwind blue-500 | AI's go-to primary, instantly generic |
| `#8B5CF6` | Tailwind violet-500 | Second most common AI choice |
| `#EC4899` | Tailwind pink-500 | Third most common |
| `#6366F1` | Tailwind indigo-500 | Fourth most common |

### Color Patterns

| Pattern | Why It's Banned |
|---------|-----------------|
| Blue-to-purple gradient | The AI gradient cliche |
| Purple/violet as "premium" signal | Overused association |
| Gray-50 backgrounds everywhere | Safe neutral default |
| Green only for "success" | Limits palette creativity |
| Red only for "error" | Limits palette creativity |

### Better Alternatives

- Use unexpected color as primary (orange, teal, mustard, coral)
- Use black/white as feature, not just neutral
- Try duotone with unusual pairs (forest green + hot pink)
- Use color sparingly and boldly, not gradient everything

---

## Typography Defaults (BANNED)

### Font Choices

| Font | Why It's Banned |
|------|-----------------|
| Inter | Everyone's default. Literally everyone. |
| System font stack | Safe but generic |
| Poppins | Second most common AI choice |
| Roboto | Google's default, instantly recognizable |

### Size Patterns

| Pattern | Why It's Banned |
|---------|-----------------|
| 48px hero → 24px subhead → 16px body | Exact AI default scale |
| `text-gray-600` for secondary text | Tailwind's default muted text |
| 1.5 line-height everywhere | Default without thought |

### Better Alternatives

- Use serif fonts (Playfair, Georgia, Lora)
- Try display fonts for heroes (Clash Display, Cabinet Grotesk)
- Mix serif + sans intentionally
- Use 14px body for density, or 20px for comfort
- Vary line-height by context

---

## Component Defaults (BANNED)

### Buttons

| Pattern | Why It's Banned |
|---------|-----------------|
| "Get Started" as CTA text | Most overused CTA ever |
| "Learn More" as secondary | Second most overused |
| `bg-blue-600 hover:bg-blue-700` | Default button style |
| `rounded-lg` buttons | Safe radius choice |
| `shadow-md` on buttons | Default depth |

**Better button CTAs:**
- "Calculate My Tax" (specific action)
- "Show Me" (conversational)
- "Let's Go" (energetic)
- "Begin" (minimal)
- "Enter" (dramatic)

### Cards

| Pattern | Why It's Banned |
|---------|-----------------|
| `shadow-md` on every card | Default depth without thought |
| `rounded-xl` card radius | Safe choice |
| White card on gray background | Zero contrast thinking |
| Icon → Title → Description card | Exact same structure always |

**Better card approaches:**
- No shadow (rely on border/background)
- Sharp corners (0 radius)
- Inverted (dark card, light background)
- Overlap cards intentionally
- Vary card sizes dramatically

### Forms

| Pattern | Why It's Banned |
|---------|-----------------|
| Stacked label → input pattern | Everyone does this |
| `border-gray-300` input borders | Default input style |
| Placeholder text as only label | Accessibility issues too |
| Submit button full-width at bottom | Safe default |

---

## Animation Defaults (BANNED)

| Pattern | Why It's Banned |
|---------|-----------------|
| `hover:scale-105` on cards | Overused micro-interaction |
| `transition-all duration-300` | Default timing |
| Fade-in on scroll (basic) | Everyone's scroll animation |
| Pulse animation on CTAs | Desperate attention grab |
| Gradient animation (shift) | Trendy but overused |

**Better animation approaches:**
- No animation (restraint is powerful)
- Intentional delay for dramatic effect
- Transform origin variations
- State changes without scale

---

## Structural Defaults (BANNED)

### Hero Sections

| Pattern | Why It's Banned |
|---------|-----------------|
| Badge → Headline → Subhead → CTA → Image | Exact default structure |
| "Welcome to [Product]" headline | Zero creativity |
| Gradient mesh background | 2023 trend, now cliche |
| Floating mockup at angle | Seen a million times |

### Navigation

| Pattern | Why It's Banned |
|---------|-----------------|
| Logo left, links center, CTA right | The default layout |
| Hamburger at 768px breakpoint | Exact default behavior |
| Sticky header with blur backdrop | Every modern site |

### Sections

| Pattern | Why It's Banned |
|---------|-----------------|
| "How It Works" with 3 steps | Everyone's process section |
| "What Our Customers Say" testimonials | Generic section title |
| FAQ accordion at bottom | Default information dump |

---

## Semantic Defaults (BANNED)

### Color Meanings

| Default | Why It's Banned |
|---------|-----------------|
| Green = money/success | Obvious association |
| Blue = trust/security | Overused psychology |
| Red = urgency/warning | Limits creative use |
| Purple = premium/luxury | Cliche association |

**Challenge these:** Can green mean danger? Can red be calming? Can purple be playful?

---

## Meta-Patterns (BANNED)

These are higher-level patterns that make designs feel "AI-generated":

| Pattern | Why It's Banned |
|---------|-----------------|
| Everything perfectly aligned | Too clean, lacks character |
| Symmetrical everything | Real design has asymmetry |
| Consistent everything | Intentional inconsistency adds interest |
| "Safe" choices throughout | No memorable elements |
| Following trends exactly | Instant dating |

---

## How to Use This File

### When Generating Proposals

1. **Before designing:** Read this entire file
2. **During designing:** Check each choice against banned patterns
3. **After designing:** Audit for any banned patterns that slipped through

### Violation Handling

If a banned pattern appears in a proposal:
1. Identify the specific violation
2. Replace with a non-banned alternative
3. Document the replacement made

### Exceptions

Banned patterns MAY appear if:
- The DNA code specifically requires it (rare)
- The wild mode theme demands it (e.g., `90s-web` might need garish colors)
- The project brief explicitly requests a banned pattern

---

## Quick Reference: What TO Do

| Instead of... | Try... |
|---------------|--------|
| Blue primary | Teal, orange, coral, forest |
| Inter font | Serif, display, retro |
| 3-column cards | 2 columns, 5 columns, masonry |
| "Get Started" CTA | Specific action verb |
| Hero → Features → CTA | Any other order |
| `rounded-lg` | Sharp corners or `rounded-full` |
| `shadow-md` | Border only or deep shadow |
| Gradient background | Solid color or texture |
| Scale on hover | No animation or translate |
| Gray-50 background | White, dark, or colored |
