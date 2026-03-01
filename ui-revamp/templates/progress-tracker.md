# UI Revamp Progress Tracker

Copy this checklist and update as you work.

---

## Project Info

**Project**: ___________
**Started**: ___________
**Status**: [ ] In Progress / [ ] Complete

---

## Phase 1: Audit

### Automated Checks
- [ ] Run `node ~/.claude/skills/ui-revamp/scripts/audit.js ./src`
- [ ] Review violations report
- [ ] Document total: Critical ___ | Major ___ | Minor ___

### Heuristic Evaluation
- [ ] H1: System status visibility (0-4): ___
- [ ] H2: Real world match (0-4): ___
- [ ] H3: User control (0-4): ___
- [ ] H4: Consistency (0-4): ___
- [ ] H5: Error prevention (0-4): ___
- [ ] H6: Recognition over recall (0-4): ___
- [ ] H7: Flexibility/efficiency (0-4): ___
- [ ] H8: Aesthetic minimalism (0-4): ___
- [ ] H9: Error recovery (0-4): ___
- [ ] H10: Help/documentation (0-4): ___

### Visual Inventory
- [ ] Border-radius values: ___________
- [ ] Spacing values: ___________
- [ ] Font sizes: ___________
- [ ] Icon style: [ ] Filled / [ ] Outlined / [ ] Mixed

### Top 10 Issues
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

---

## Phase 2: Plan (APPROVAL REQUIRED)

### Findings Summary
_Present to user before proceeding_

**Critical Issues**: ___________
**Quick Wins**: ___________
**Major Changes**: ___________

### Implementation Order
1. ___________
2. ___________
3. ___________
4. ___________
5. ___________

### User Approval
- [ ] Findings presented
- [ ] Plan reviewed
- [ ] **APPROVED TO PROCEED**: [ ] Yes / [ ] No

**Approval Date**: ___________

---

## Phase 3: Implement

### Foundation
- [ ] Apply CSS reset / font smoothing
- [ ] Establish design tokens (colors, spacing, radius)
- [ ] Set up animation variables (easing, durations)

### Hard Rule Fixes
- [ ] Remove linear easing
- [ ] Fix scale(0) animations → 0.95+
- [ ] Fix input font-size → 16px+
- [ ] Add button press feedback (scale 0.97)
- [ ] Fix hover states (@media hover: hover)
- [ ] Add focus states (box-shadow ring)
- [ ] Ensure touch targets ≥44px

### Conditional Rules
- [ ] Review animation frequency
- [ ] Apply appropriate durations by element size
- [ ] Set correct easing (ease-out enter, ease-in exit)
- [ ] Configure transform-origin for dropdowns

### Accessibility
- [ ] Verify contrast ratios ≥4.5:1
- [ ] Add aria-labels to icon buttons
- [ ] Associate error messages with inputs
- [ ] Ensure keyboard navigation works
- [ ] Add reduced motion support

### Visual Consistency
- [ ] Consolidate border-radius to 1-2 values
- [ ] Ensure single shadow direction (top-down)
- [ ] Verify icon style consistency
- [ ] Establish button hierarchy (one primary per view)

### States
- [ ] Add/verify loading states
- [ ] Add/verify empty states
- [ ] Add/verify error states
- [ ] Remove dead-end screens

---

## Phase 4: Validate

### Automated Check
- [ ] Run `node ~/.claude/skills/ui-revamp/scripts/audit.js ./src`
- [ ] Result: [ ] Pass / [ ] Fail
- [ ] Remaining violations: ___

### Visual Tests
- [ ] Blur test passes (hierarchy visible at 5-10px blur)
- [ ] Squint test passes (clear focal point)
- [ ] No animation feels slow
- [ ] No animation feels jarring

### Fresh Eyes (24hr later)
- [ ] Reviewed after break
- [ ] Any issues found: ___________

### Documentation
- [ ] Before/after documented for major changes
- [ ] Screenshots captured (if needed)

---

## Final Checklist

- [ ] No linear easing
- [ ] No scale(0)
- [ ] Max 2 border-radius values
- [ ] Spacing uses consistent scale
- [ ] Touch targets ≥44px
- [ ] Focus states visible
- [ ] Input font ≥16px
- [ ] Loading states exist
- [ ] Empty states exist
- [ ] Error states exist
- [ ] Contrast ≥4.5:1
- [ ] Reduced motion respected

---

## Sign-Off

**Completed**: ___________
**Reviewed by**: ___________
**Notes**: ___________
