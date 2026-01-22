---
status: testing
phase: 02-marketing-site
source: [02-01-SUMMARY.md]
started: 2026-01-22T13:30:00Z
updated: 2026-01-22T13:30:00Z
---

## Current Test

[paused - design redesign required]

## Tests

### 1. Hero Section Value Proposition
expected: Hero displays large headline, exact tagline "You have the idea, we have the builders", supporting text, and prominent CTA button
result: issue
reported: "Content present but styling doesn't match desired aesthetic. Want farming theme with cartoon mascot and farm symbols."
severity: major

### 2. How It Works Section
expected: Section shows 4 clear steps - Submit, Evaluate, Build, Earn - with visual progression (numbers, icons, or arrows)
result: [pending]

### 3. Benefits Section
expected: 4 benefit cards visible covering: No Upfront Cost, Your Idea Protected, 25% Revenue Share, We Do All The Work
result: [pending]

### 4. Sticky Header Navigation
expected: Header stays fixed at top when scrolling. Contains logo/wordmark and navigation links
result: [pending]

### 5. Navigation Smooth Scrolling
expected: Clicking "How It Works" or "Benefits" in header smooth-scrolls to that section
result: [pending]

### 6. CTA Scrolls to Submit Section
expected: Clicking any "Submit Your Idea" button smooth-scrolls to bottom of page (submit placeholder)
result: [pending]

### 7. Visual Aesthetic
expected: Site feels friendly and professional (fly.io-inspired), not corporate. Teal accent color, clean typography, good visual hierarchy
result: [pending]

## Summary

total: 7
passed: 0
issues: 1
pending: 6
skipped: 0

## Gaps

- truth: "Site reflects friendly, professional aesthetic with farming theme"
  status: failed
  reason: "User reported: Want light-hearted farming theme with cartoon farmer mascot (Mailchimp style), farming symbols (seed→watering→sprout→crop), earthy colors with modern teal accents, clean cartoon style that's slightly whimsical"
  severity: major
  test: 1
  scope: site-wide
  requirements:
    - Cartoon farmer mascot (friendly/simple like Mailchimp)
    - Farming symbols for 4-step process (seed, watering can, sprout, full crop)
    - Earthy color palette (greens, browns, yellows) + teal accents
    - Clean cartoon aesthetic, slightly whimsical/playful
    - Modern feel despite farming theme
