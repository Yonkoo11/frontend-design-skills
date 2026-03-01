# Audit Phases

Complete checklists for all 5 audit phases.

---

## Phase 1: Heuristic Evaluation

### Nielsen's 10 Heuristics

Rate each 0-4:
- 0 = Not a problem
- 1 = Cosmetic only
- 2 = Minor usability problem
- 3 = Major problem, important to fix
- 4 = Usability catastrophe, must fix

**Priority Formula**: Severity × Frequency × Impact

---

#### H1: Visibility of System Status

| Question | Yes/No | Severity |
|----------|--------|----------|
| Does UI communicate current state? | | |
| Is feedback immediate? | | |
| Are loading states present? | | |
| Do buttons show pressed state? | | |
| Is progress shown for long operations? | | |

**Notes**: _____________________

---

#### H2: Match with Real World

| Question | Yes/No | Severity |
|----------|--------|----------|
| Uses user's language (not tech jargon)? | | |
| Follows real-world conventions? | | |
| Logical information order? | | |
| Icons match expected meaning? | | |

**Notes**: _____________________

---

#### H3: User Control and Freedom

| Question | Yes/No | Severity |
|----------|--------|----------|
| Can users undo actions? | | |
| Are exits clearly marked? | | |
| Can users cancel mid-process? | | |
| Is there a way back from any screen? | | |

**Notes**: _____________________

---

#### H4: Consistency and Standards

| Question | Yes/No | Severity |
|----------|--------|----------|
| Similar things look similar? | | |
| Similar things act similar? | | |
| Platform conventions followed? | | |
| Internal consistency maintained? | | |

**Notes**: _____________________

---

#### H5: Error Prevention

| Question | Yes/No | Severity |
|----------|--------|----------|
| Destructive actions require confirmation? | | |
| Inputs validated before submit? | | |
| Clear constraints shown (e.g., char limits)? | | |
| Good defaults provided? | | |

**Notes**: _____________________

---

#### H6: Recognition over Recall

| Question | Yes/No | Severity |
|----------|--------|----------|
| Are options visible (not hidden)? | | |
| Do users need to remember info between screens? | | |
| Are instructions visible when needed? | | |
| Recent items easily accessible? | | |

**Notes**: _____________________

---

#### H7: Flexibility and Efficiency

| Question | Yes/No | Severity |
|----------|--------|----------|
| Keyboard shortcuts available? | | |
| Can experts customize workflows? | | |
| Frequent actions easily accessible? | | |
| Power user paths exist? | | |

**Notes**: _____________________

---

#### H8: Aesthetic Minimalism

| Question | Yes/No | Severity |
|----------|--------|----------|
| Is design focused on essentials? | | |
| Is there visual noise? | | |
| Is information density appropriate? | | |
| Are decorative elements purposeful? | | |

**Notes**: _____________________

---

#### H9: Error Recovery

| Question | Yes/No | Severity |
|----------|--------|----------|
| Are error messages in plain language? | | |
| Do errors suggest solutions? | | |
| Is it clear what went wrong? | | |
| Can users recover without losing work? | | |

**Notes**: _____________________

---

#### H10: Help and Documentation

| Question | Yes/No | Severity |
|----------|--------|----------|
| Is help searchable? | | |
| Is help task-focused? | | |
| Is help easy to find? | | |
| Are complex features explained? | | |

**Notes**: _____________________

---

### Heuristic Summary

| Heuristic | Severity (0-4) | Priority |
|-----------|----------------|----------|
| H1: System Status | | |
| H2: Real World Match | | |
| H3: User Control | | |
| H4: Consistency | | |
| H5: Error Prevention | | |
| H6: Recognition | | |
| H7: Flexibility | | |
| H8: Minimalism | | |
| H9: Error Recovery | | |
| H10: Help | | |

---

## Phase 2: Visual Design Audit

### Typography Checklist

```
[ ] Font smoothing applied (-webkit-font-smoothing: antialiased)
[ ] Maximum 3-4 font sizes in use
[ ] Clear hierarchy without relying solely on size
[ ] Tabular nums for tables/timers (font-variant-numeric: tabular-nums)
[ ] Input font size ≥16px (iOS zoom prevention)
[ ] Line height 1.4-1.6 for body text
[ ] Appropriate letter spacing for labels/caps
```

**Font sizes found**: _____________________
**Issues**: _____________________

---

### Color & Contrast Checklist

```
[ ] Normal text contrast ≥4.5:1
[ ] Large text contrast ≥3:1
[ ] Focus indicators visible (≥3:1 contrast)
[ ] Color not sole indicator of state
[ ] Consistent palette (limited hues, clear purpose)
[ ] Dark mode handled (if applicable)
```

**Contrast issues found**: _____________________
**Color inconsistencies**: _____________________

---

### Spacing & Layout Checklist

```
[ ] Consistent spacing scale (4px or 8px base)
[ ] Proper grouping (related items closer together)
[ ] Adequate whitespace (not cramped)
[ ] Alignment grid followed
[ ] Grid-breaking is intentional (if any)
[ ] Touch targets ≥44×44px
```

**Spacing values found**: _____________________
**Issues**: _____________________

---

### Visual Consistency Checklist

```
[ ] Single border-radius value (or max two: small/large)
[ ] Shadows follow consistent light source (top-down)
[ ] Icon style consistent (all filled OR all outlined)
[ ] Button hierarchy clear (Primary/Secondary/Tertiary)
[ ] No more than one primary action per view
```

**Border-radius values found**: _____________________
**Icon style issues**: _____________________

---

## Phase 3: Animation Audit

### Timing Check

| Element | Current Duration | Target | Pass? |
|---------|-----------------|--------|-------|
| Button feedback | | ≤150ms | |
| Modal open | | ≤200ms | |
| Modal close | | ≤150ms | |
| Dropdown | | ≤200ms | |
| Tooltip | | ≤150ms | |
| Page transitions | | ≤300ms | |

---

### Easing Check

```
[ ] No linear easing on UI elements
[ ] ease-out (or spring) for entrances
[ ] ease-in (or instant) for exits
[ ] Custom curves for signature animations (if needed)
```

**Linear easing found in**: _____________________

---

### Scale Animation Check

```
[ ] No scale(0) animations anywhere
[ ] Minimum scale is 0.93-0.95
[ ] Modal/dialog scales from ≥0.95
[ ] Button press scale is 0.96-0.98
```

**scale(0) found in**: _____________________

---

### Frequency Analysis

| Action | Usage Frequency | Current Animation | Should Animate? |
|--------|-----------------|-------------------|-----------------|
| | Rare (weekly) | | Yes - can delight |
| | Daily | | Maybe - keep fast |
| | Hourly | | Minimal or none |
| | Constant | | No |
| | Keyboard-triggered | | Never |

---

### Animation Anti-patterns

```
[ ] No animating keyboard-triggered actions
[ ] No theme toggle animations on elements
[ ] No scroll position animations
[ ] No bounce on serious/professional UI
[ ] Looping animations pause off-screen
[ ] Transform origins set correctly
[ ] prefers-reduced-motion respected
```

**Anti-patterns found**: _____________________

---

## Phase 4: Interaction & Accessibility Audit

### Keyboard Navigation

```
[ ] All interactive elements focusable via Tab
[ ] Logical tab order (follows visual flow)
[ ] Focus indicators visible on ALL elements
[ ] Escape closes modals/dropdowns
[ ] Arrow keys work on lists/menus
[ ] Enter/Space activate buttons
[ ] Skip link available (for long pages)
```

**Unfocusable elements**: _____________________
**Missing focus states**: _____________________

---

### Touch & Pointer

```
[ ] Hover states only on hover-capable devices (@media (hover: hover))
[ ] Touch targets ≥44×44px
[ ] No auto-focus on touch devices
[ ] iOS tap highlight customized or disabled
[ ] Adequate spacing between touch targets (≥8px)
```

**Touch targets too small**: _____________________

---

### Screen Reader Readiness

```
[ ] Semantic HTML used appropriately (button, nav, main, article)
[ ] Images have alt text
[ ] Icon-only buttons have aria-label
[ ] Form inputs have associated labels
[ ] Error messages associated with inputs (aria-describedby)
[ ] Dynamic content announced (aria-live)
[ ] Proper heading hierarchy (h1 → h2 → h3)
```

**Missing aria-labels**: _____________________
**Semantic HTML issues**: _____________________

---

### State Handling

```
[ ] Loading states present
[ ] Empty states guide users forward
[ ] Error states show recovery path
[ ] Disabled states don't have tooltips
[ ] No dead-end screens
[ ] Destructive actions require confirmation
```

**Missing states**: _____________________

---

## Phase 5: Quality Validation Tests

### The Blur Test

Apply 5-10px Gaussian blur to the interface.

```
[ ] Primary action identifiable
[ ] Navigation hierarchy visible
[ ] Content sections apparent
[ ] Most important information clear
```

**Result**: Pass / Fail
**Issues**: _____________________

---

### The Squint Test

Squint at the interface.

```
[ ] Clear focal point visible
[ ] Logical grouping apparent
[ ] Balanced composition
```

**Result**: Pass / Fail
**Issues**: _____________________

---

### Fresh Eyes Review

After 24 hours, review again:

```
[ ] Does anything feel off?
[ ] Any animation feel slow/annoying?
[ ] Any text hard to read?
[ ] Any interaction feel broken?
[ ] Any visual inconsistency noticed?
```

**Issues found**: _____________________

---

## Red Flags Summary

### Critical (Fix Immediately)

```
[ ] Multiple primary button styles
[ ] Inconsistent border-radius
[ ] Mixed icon styles (filled + outlined)
[ ] Linear easing on UI animations
[ ] Scale(0) animations
[ ] Missing focus states
[ ] Contrast below 4.5:1
[ ] Touch targets below 44px
[ ] Destructive actions without confirmation
[ ] Input font-size below 16px
```

### Structural

```
[ ] Dead-end states (no way forward)
[ ] Actions without feedback
[ ] Infinite scroll without progress
[ ] Missing loading states
[ ] Missing empty states
[ ] Missing error states
```

---

## Audit Summary Template

```markdown
## Audit Summary

**Date**: ___________
**Auditor**: ___________

### Violations Found

| Category | Critical | Major | Minor |
|----------|----------|-------|-------|
| Animation | | | |
| Visual | | | |
| Accessibility | | | |
| Interaction | | | |
| **Total** | | | |

### Top 10 Issues (by priority)

1. ___________
2. ___________
3. ___________
4. ___________
5. ___________
6. ___________
7. ___________
8. ___________
9. ___________
10. ___________

### Quick Wins (high impact, low effort)

1. ___________
2. ___________
3. ___________

### Structural Changes Needed

1. ___________
2. ___________
3. ___________
```
