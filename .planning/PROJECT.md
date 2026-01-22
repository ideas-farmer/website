# Ideas Farmer Marketing Website

## What This Is

A marketing website for Ideas Farmer — a micro-SaaS builder that accepts public idea submissions. The site explains the service, showcases existing portfolio companies, and allows non-technical domain experts to submit their SaaS ideas through a form with a protective digital agreement. Positioning is selective and accelerator-style: being accepted into the programme is a privilege.

## Core Value

Non-technical people with domain expertise can safely submit their SaaS ideas knowing they'll be protected and paid if Ideas Farmer builds it.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Marketing content explaining the service (what Ideas Farmer does)
- [ ] Clear explanation of how the process works (submit → evaluate → build → revenue share)
- [ ] Portfolio showcase of existing SaaS companies for credibility
- [ ] Idea submission form
- [ ] Digital agreement integrated into submission process
- [ ] Agreement covers: won't build without paying, won't share idea, guaranteed revenue % if built
- [ ] Submitter receives copy of signed agreement
- [ ] Confirmation message displayed after submission
- [ ] Confirmation email sent after submission

### Out of Scope

- GSD-powered conversational intake — deferred to v2+
- AI agent evaluation of submissions — future feature
- Complex authentication/accounts — simple form submission for v1

## Context

**Target Audience:**
- Primary: Non-technical domain experts — people who know their industry's pain points but can't build software
- Secondary: Entrepreneurs who've spotted a market gap

**Positioning & Tone:**
- Selective, accelerator-style (Ideas Farmer chooses which ideas to pursue)
- Being accepted is a privilege, not a given
- Core message: "You have the idea, we have the builders"
- Emphasis on safety and protection for idea submitters

**Business Model:**
- No upfront fee from submitters
- Ideas Farmer builds and deploys accepted SaaS products
- Submitters receive % of revenue
- Goal: large portfolio of micro-SaaS products generating modest monthly revenue each

**Agreement Protection:**
- Won't build the idea without paying the submitter
- Won't share the idea with third parties
- Guaranteed revenue percentage if built

**Existing Codebase:**
- Some existing code in farmer/ and old/ directories (not mapped)
- This project is for the marketing website, separate from existing tooling

## Constraints

- **Platform**: Must be a SaaS (web application)
- **Design**: To be determined in planning phase (no existing brand guidelines specified)

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Simple form for v1, conversational intake later | Ship faster, validate concept, add smart intake when proven | — Pending |
| AI evaluation is future feature | Focus v1 on human review; automate when submission volume justifies it | — Pending |
| Agreement signed during submission (not after) | Submitters need to feel safe before sharing their idea | — Pending |

---
*Last updated: 2026-01-22 after initialization*
