# Roadmap: Ideas Farmer Marketing Website

**Created:** 2026-01-22
**Depth:** quick
**Phases:** 3

## Overview

| Phase | Name | Goal | Requirements |
|-------|------|------|--------------|
| 1 | Project Setup ✓ | Development environment ready for building marketing site | None (foundational) |
| 2 | Marketing Site | Visitors understand Ideas Farmer's value and process | MKTG-01, MKTG-02, MKTG-03 |
| 3 | Submission System | Users can safely submit ideas with legal protection | SUBM-01, SUBM-02, SUBM-03, SUBM-04, SUBM-05, SUBM-06 |

## Phase Details

### Phase 1: Project Setup

**Goal:** Development environment ready for building marketing site

**Requirements:**
- Foundational phase (no specific requirements mapped)

**Success Criteria:**
1. Local development server runs and displays a page
2. Code can be committed to version control
3. Deployment pipeline deploys changes to production URL

**Dependencies:** None

**Plans:** 1 plan

**Status:** ✓ Complete (2026-01-22)

Plans:
- [x] 01-01-PLAN.md - Scaffold Vite + React project with Vercel deployment

---

### Phase 2: Marketing Site

**Goal:** Visitors understand Ideas Farmer's value and process

**Requirements:**
- **MKTG-01**: Homepage displays clear value proposition for Ideas Farmer
- **MKTG-02**: How it works section explains the process (submit → evaluate → build → revenue share)
- **MKTG-03**: Benefits section communicates selective positioning and why users should submit

**Success Criteria:**
1. Visitor sees clear value proposition on homepage ("You have the idea, we have the builders")
2. Visitor understands the four-step process (submit → evaluate → build → revenue share)
3. Visitor understands Ideas Farmer is selective and being accepted is a privilege
4. Site reflects accelerator-style positioning with emphasis on submitter safety

**Dependencies:** Phase 1

**Plans:** 2 plans

**Status:** In Progress (gap closure)

Plans:
- [x] 02-01-PLAN.md - Build complete marketing landing page with all sections
- [ ] 02-02-PLAN.md - Farming theme redesign with mascot and icons (gap closure)

---

### Phase 3: Submission System

**Goal:** Users can safely submit ideas with legal protection

**Requirements:**
- **SUBM-01**: User can submit an idea through a form
- **SUBM-02**: User must view and accept digital agreement before submitting
- **SUBM-03**: User can "sign" the agreement (checkbox or signature mechanism)
- **SUBM-04**: User sees confirmation message after successful submission
- **SUBM-05**: User receives confirmation email after submission
- **SUBM-06**: Email includes copy of the signed agreement

**Success Criteria:**
1. User can fill out idea submission form with all required fields
2. User must view digital agreement before submitting (cannot skip)
3. User can sign agreement via checkbox or signature mechanism
4. User sees confirmation message immediately after successful submission
5. User receives confirmation email within minutes containing copy of signed agreement

**Dependencies:** Phase 2

---

## Coverage Validation

- Total v1 requirements: 9
- Mapped: 9
- Unmapped: 0

All v1 requirements successfully mapped to phases.
