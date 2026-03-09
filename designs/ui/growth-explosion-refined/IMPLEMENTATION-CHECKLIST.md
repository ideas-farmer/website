# Implementation Checklist

## Continuous Growth Field Enhancement

**Designer**: Designer-Web Agent
**Date**: 2026-01-22
**For**: Engineer implementing Vite + React + Tailwind version

---

## Pre-Implementation

- [ ] Review enhanced HTML file: `desktop-full-page-enhanced.html`
- [ ] Read enhancement spec: `ENHANCEMENT-SPEC.md`
- [ ] Review visual comparison: `VISUAL-COMPARISON.md`
- [ ] Understand z-index layering strategy
- [ ] Confirm color tokens match design system

---

## Component Structure

### 1. Section Container
- [ ] Create `HowItWorksSection.tsx` component
- [ ] Set up proper padding: `py-24 px-12` (96px top/bottom, 48px sides)
- [ ] Background: `bg-white`
- [ ] Position: `relative` with `overflow-hidden`

### 2. Growth Field Container
- [ ] Create `GrowthField.tsx` component
- [ ] Height: `h-[700px]` (fixed height container)
- [ ] Position: `relative`
- [ ] Max width: `max-w-7xl mx-auto`

### 3. Continuous Growth SVG
- [ ] Extract SVG to `ContinuousGrowthVisual.tsx` or separate SVG file
- [ ] Position: `absolute bottom-[50px] left-0 right-0`
- [ ] Height: `h-[550px]`
- [ ] Z-index: `z-[2]`
- [ ] Optimize SVG paths (remove unnecessary decimals)
- [ ] Test SVG responsiveness

### 4. Field Ground Layer
- [ ] Create ground div with Tailwind classes
- [ ] Position: `absolute bottom-0 left-0 right-0`
- [ ] Height: `h-[120px]`
- [ ] Background gradient: Use Tailwind gradient utilities
- [ ] Border radius: `rounded-t-[80px]`
- [ ] Z-index: `z-[1]`

### 5. Step Cards Grid
- [ ] Create `StepCard.tsx` component (reusable)
- [ ] Grid container: `grid grid-cols-4 gap-8`
- [ ] Z-index: `z-10` (cards on top)
- [ ] Card background: `bg-white/98` with `backdrop-blur-sm`
- [ ] Implement staggered positioning for each card

---

## Styling Details

### Step Cards

**Base Styles:**
- [ ] Border: `border-4 border-olive-vibrant`
- [ ] Border radius: `rounded-[32px]`
- [ ] Padding: `p-10`
- [ ] Min height: `min-h-[320px]`
- [ ] Box shadow: Use Tailwind shadow utilities
- [ ] Rotation transforms (per card)

**Card 1:**
- [ ] `transform: rotate(-1.5deg) translateY(40px)`

**Card 2:**
- [ ] `transform: rotate(1deg) translateY(20px)`

**Card 3:**
- [ ] `transform: rotate(-0.5deg) translateY(0px)`

**Card 4:**
- [ ] `transform: rotate(1deg) translateY(-20px)`

**Hover State:**
- [ ] `hover:rotate-0 hover:-translate-y-4 hover:scale-105`
- [ ] Border: `hover:border-5 hover:border-forest-green-vibrant`
- [ ] Background: `hover:bg-white`
- [ ] Transition: `transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)]`

### Icons
- [ ] Size: `w-[90px] h-[90px]`
- [ ] Background gradient: `bg-gradient-to-br from-forest-green-vibrant to-spring-green`
- [ ] Border radius: `rounded-full`
- [ ] Box shadow: Custom shadow with forest green
- [ ] Hover scale: `hover:scale-130 hover:rotate-[-15deg]`

### Typography
- [ ] Number: `text-[3.5rem] font-bold opacity-30 text-spring-green`
- [ ] Heading: `text-[1.85rem] font-bold text-center mb-4`
- [ ] Body: `text-[1.05rem] leading-relaxed text-center opacity-75`

---

## Color Tokens

### Confirm These Exist in Tailwind Config

**Primary:**
- [ ] `forest-green`: #2d4a2b
- [ ] `forest-green-vibrant`: #3a6237
- [ ] `sage`: #7d8471
- [ ] `sage-vibrant`: #8a9b7e
- [ ] `olive`: #a4ac86
- [ ] `olive-vibrant`: #b8c399
- [ ] `moss`: #5a6b4a
- [ ] `moss-vibrant`: #6d8358
- [ ] `ivory`: #faf9f6

**Accents:**
- [ ] `spring-green`: #9bc490
- [ ] `leaf-bright`: #b8d4a8
- [ ] `earth-brown`: #6b5d48
- [ ] `sky-blue`: #c8dfe8
- [ ] `sunrise-gold`: #f5d97d
- [ ] `berry-red`: #c67171

---

## SVG Optimization

- [ ] Minify SVG markup
- [ ] Remove unnecessary `xmlns` attributes (keep only on root)
- [ ] Round coordinates to 1-2 decimals maximum
- [ ] Combine similar paths where possible
- [ ] Use `<defs>` for gradients
- [ ] Test SVG loads quickly on slow connections
- [ ] Ensure SVG scales properly at different viewport widths

---

## Responsive Design

### Desktop (1440px+)
- [ ] Full layout as designed
- [ ] All 4 cards visible in grid
- [ ] Complete growth field visible

### Tablet (768px - 1439px)
- [ ] Reduce container max-width
- [ ] Scale SVG proportionally
- [ ] Reduce card padding: `p-8` instead of `p-10`
- [ ] Adjust font sizes down by 10-15%
- [ ] Test card hover states still work

### Mobile (< 768px)
- [ ] Switch to vertical stack: `grid-cols-1`
- [ ] Remove or simplify growth field SVG
- [ ] **Option A**: Show simplified single-plant illustration
- [ ] **Option B**: Show 4 separate mini plants (one per card)
- [ ] **Option C**: Remove field, keep cards with decorative elements
- [ ] Reduce card min-height
- [ ] Center all card content
- [ ] Test touch interactions

---

## Animations & Interactions

### On Page Load
- [ ] Consider fade-in animation for growth field
- [ ] Optional: Subtle grow-up animation for plants (CSS animation)
- [ ] Stagger card appearance (delay 100ms between each)

### On Scroll
- [ ] Optional: Trigger growth animation when section enters viewport
- [ ] Use Intersection Observer API
- [ ] Ensure animations respect `prefers-reduced-motion`

### On Hover
- [ ] Card scale and lift (already in design)
- [ ] Icon rotate and scale (already in design)
- [ ] Border color change (already in design)
- [ ] Smooth transitions: `transition-all duration-400`

---

## Accessibility

- [ ] Section has semantic `<section>` tag
- [ ] Heading hierarchy: `<h2>` for "From Seed to Harvest"
- [ ] Each card has `<h3>` for step title
- [ ] Growth field SVG has `aria-hidden="true"` (decorative)
- [ ] Card content is keyboard accessible
- [ ] Focus states visible on cards (add focus ring)
- [ ] Color contrast meets WCAG AA standards
- [ ] Test with screen reader (VoiceOver / NVDA)

---

## Performance

- [ ] Lazy load SVG if section is below fold
- [ ] Use `will-change: transform` on cards for hover performance
- [ ] Ensure no layout shift on hover (use transform only)
- [ ] Test on mobile devices (especially older Android)
- [ ] Measure paint time in Chrome DevTools
- [ ] Optimize image if using PNG fallback for SVG

---

## Testing Checklist

### Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS 15+)
- [ ] Chrome Mobile (Android 11+)

### Visual QA
- [ ] Cards aligned properly over growth field
- [ ] All 4 growth stages visible
- [ ] Colors match design exactly
- [ ] Typography sizes correct at all breakpoints
- [ ] Hover states work smoothly
- [ ] No text overflow in cards
- [ ] Z-index layering correct (cards above field)

### Functional Testing
- [ ] Cards clickable (if linked)
- [ ] Hover states trigger correctly
- [ ] Focus states visible with keyboard navigation
- [ ] No console errors
- [ ] SVG renders on all browsers
- [ ] Responsive breakpoints work
- [ ] Animations smooth at 60fps

---

## Code Quality

- [ ] Component follows project conventions
- [ ] TypeScript types defined
- [ ] Props properly typed
- [ ] No hardcoded strings (use content constants)
- [ ] Reusable `StepCard` component created
- [ ] Clean separation: container → field → cards
- [ ] Commented complex sections (especially z-index strategy)
- [ ] No magic numbers (use Tailwind config or constants)

---

## Documentation

- [ ] Add JSDoc comments to components
- [ ] Document z-index strategy in code
- [ ] Note SVG source/optimization steps
- [ ] Include responsive behavior notes
- [ ] Document color token usage
- [ ] Add Storybook story (if using Storybook)

---

## Handoff to QA

Before marking complete:

- [ ] Component deployed to staging
- [ ] Screenshots shared with designer for approval
- [ ] Responsive versions tested
- [ ] Performance benchmarks recorded
- [ ] Known issues documented
- [ ] Designer sign-off obtained

---

## Post-Launch

- [ ] Monitor analytics for engagement metrics
- [ ] Gather user feedback on visual comprehension
- [ ] A/B test if needed (original vs enhanced)
- [ ] Optimize further based on performance data

---

## Questions for Designer

If anything is unclear during implementation:

1. Mobile strategy: Which option (A/B/C) for growth field?
2. Animation: Should growth animate on scroll, or static?
3. Hover focus: Should clicking cards do anything special?
4. Loading: Priority for this section (above fold vs lazy load)?

**Contact**: Review this checklist with design team before starting.

---

**Status**: Ready for implementation
**Estimated Effort**: 6-8 hours (including responsive + testing)
