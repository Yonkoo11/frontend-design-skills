# DNA System - Structural Variety Enforcer

## Purpose

The DNA system forces structural variety by requiring each design proposal to declare explicit choices across 5 dimensions. This prevents Claude from generating slight variations of the same template.

---

## DNA Code Format

```
DNA-[Layout]-[Navigation]-[Hero]-[Color]-[Typography]
```

Each gene is a single letter code representing a structural choice.

---

## Gene Definitions

### Layout (L)

| Code | Name | Description |
|------|------|-------------|
| **A** | Asymmetric | Intentionally unbalanced composition, off-center elements, breaking grid |
| **G** | Grid | Strict grid system (12-column, bento, masonry), clear alignment |
| **S** | Single-column | One vertical flow, optimal for reading, minimal horizontal complexity |
| **B** | Bento | Box-based layout (like Apple), varied cell sizes, contained sections |
| **F** | Full-bleed | Edge-to-edge elements, no margins, immersive sections |

### Navigation (N)

| Code | Name | Description |
|------|------|-------------|
| **T** | Top-fixed | Traditional fixed header navigation |
| **S** | Side | Vertical sidebar navigation (left or right) |
| **H** | Hidden | Navigation hidden until triggered (hamburger, scroll-reveal) |
| **B** | Bottom | Mobile-first bottom navigation bar |
| **O** | Overlay | Full-screen overlay menu when triggered |

### Hero (H)

| Code | Name | Description |
|------|------|-------------|
| **F** | Full-viewport | 100vh hero section, dramatic first impression |
| **S** | Split | Two-column hero (text/image or text/form) |
| **C** | Centered | Text-centered hero, symmetrical, clean |
| **I** | Immersive | Background video/animation/image with overlay content |
| **M** | Minimal | Small hero, quick transition to content |

### Color (C)

| Code | Name | Description |
|------|------|-------------|
| **M** | Monochrome | Single hue + black/white, maximum restraint |
| **D** | Duotone | Two contrasting colors, bold impact |
| **V** | Vibrant | Multiple saturated colors, energetic palette |
| **N** | Neutral | Grays + one accent, corporate/professional |
| **G** | Gradient-heavy | Extensive gradient usage, depth through color transition |

### Typography (T)

| Code | Name | Description |
|------|------|-------------|
| **S** | Sans-serif | Modern sans fonts (Inter, Helvetica, SF Pro) |
| **E** | Serif | Classic serif fonts (Georgia, Playfair, Times) |
| **X** | Mixed | Intentional pairing of sans + serif |
| **R** | Retro | Nostalgic fonts (pixel, typewriter, 70s display) |
| **C** | Custom/Display | Decorative or display fonts as primary |

---

## DNA Examples

| DNA Code | Description |
|----------|-------------|
| `DNA-A-H-I-D-R` | Asymmetric layout, hidden nav, immersive hero, duotone, retro fonts |
| `DNA-G-T-S-V-S` | Grid layout, top nav, split hero, vibrant colors, sans fonts |
| `DNA-F-O-F-M-E` | Full-bleed layout, overlay nav, full-viewport hero, mono, serif fonts |
| `DNA-B-S-M-G-X` | Bento layout, side nav, minimal hero, gradients, mixed fonts |
| `DNA-S-B-C-N-S` | Single-column, bottom nav, centered hero, neutral, sans fonts |

---

## Uniqueness Rule

**CRITICAL:** No two proposals in a catalogue may share more than 2 DNA genes.

### Valid Example (4 proposals)

```
Proposal 1: DNA-A-H-I-D-R  (shares 0-1 genes with others)
Proposal 2: DNA-G-T-S-V-S  (shares 1 gene with P1: none match)
Proposal 3: DNA-F-O-F-M-E  (shares 1 gene with P1: I/F similar concept)
Proposal 4: DNA-B-S-C-N-X  (shares 0-1 genes with others)
```

### Invalid Example

```
Proposal 1: DNA-G-T-S-V-S
Proposal 2: DNA-G-T-C-V-S  ← INVALID: shares 4 genes (G, T, V, S)
```

---

## Auto-Assignment Algorithm

When generating N proposals, the system should:

1. **Start with maximum diversity:**
   - Proposal 1: Select randomly
   - Proposal 2: Select genes that DON'T appear in P1
   - Proposal 3+: Select genes minimizing overlap with all previous

2. **Validate uniqueness:**
   - For each new proposal, count shared genes with ALL previous
   - If >2 shared with ANY previous, reassign conflicting genes

3. **Prioritize variety:**
   - Prefer unused gene values first
   - Track which genes are overrepresented

### Example Auto-Assignment for 4 Proposals

```javascript
// Pool tracking
const used = {
  layout: [],
  nav: [],
  hero: [],
  color: [],
  typo: []
};

// P1: Random selection
P1 = "DNA-G-T-S-V-S"
used.layout.push('G'), used.nav.push('T'), // etc.

// P2: Avoid P1's choices
P2 = "DNA-A-H-I-M-E"  // All 5 different from P1

// P3: Mix unused + some from P1/P2
P3 = "DNA-B-O-F-D-R"  // Still all different

// P4: Use remaining unused values
P4 = "DNA-F-S-C-N-X"  // Still unique enough
```

---

## Gene Combinations: Mood Matrix

Certain gene combinations create distinct moods:

| Combination | Mood | Best For |
|-------------|------|----------|
| A + H + D + R | Avant-garde | Art, fashion, experimental |
| G + T + N + S | Corporate | B2B, enterprise, finance |
| S + M + M + E | Editorial | Blogs, magazines, reading |
| B + T + V + S | Modern tech | SaaS, apps, startups |
| F + O + G + C | Immersive | Landing pages, campaigns |

---

## Implementation Notes

### DNA Badge Display

Every proposal must display its DNA badge:

```html
<!-- DNA Badge - top right corner -->
<div style="
  position: fixed;
  top: 16px;
  right: 16px;
  background: rgba(0,0,0,0.8);
  color: white;
  padding: 8px 12px;
  font-family: monospace;
  font-size: 12px;
  border-radius: 4px;
  z-index: 9999;
">
  DNA-A-H-I-D-R
</div>
```

### Metadata Comment

Each proposal should include DNA in an HTML comment:

```html
<!--
  DESIGN PROPOSAL #1
  DNA: DNA-A-H-I-D-R
  Layout: Asymmetric
  Navigation: Hidden
  Hero: Immersive
  Color: Duotone
  Typography: Retro
  Inspiration: brutalistwebsites.com + Bloomberg
  Generated: 2026-01-10
-->
```

---

## Conflict Resolution

If uniqueness cannot be achieved (e.g., requesting 8 proposals):

1. **Allow up to 3 shared genes** for proposals 7-8
2. **Document the overlap** in the proposal metadata
3. **Flag in catalogue** as "Similar to Proposal X"

Maximum theoretical unique combinations: 5^5 = 3,125 (but practically ~50-100 distinctly different)
