# Current State

## Snapshot

Project:

- Vaolithic demo

Current phase:

- Phase 1: Building Operations OS

Current active focus:

- Executive Director Home

Primary users in scope:

- Executive Director
- Clinical / Wellness Director

## Current Branch

- `feature/dashboard-enhancements`

## Reality Check

The product is not at a finished Phase 1 state yet.

What is true right now:

- the repo is a frontend-only Next.js demo
- building-level planning direction is now clear
- Executive Director Home is the first major role-based implementation target
- Clinical Director Home is the next major target after ED Home

What is not yet true:

- Phase 1 is not complete
- corporate finance should not be treated as current implementation scope
- the repo should not claim production readiness

## Current Implementation Direction

Active code changes on the current branch are aimed at:

- role foundation
- navigation cleanup for building operations
- dashboard rewrite into Executive Director Home
- supporting ED-specific data and UI sections

The docs in this file set are intended to anchor review and planning while those changes continue.

## Product Scope Right Now

Keep focus on:

- Home
- Residents
- Clinical
- Staffing
- Admissions
- Operations
- Communications
- Compliance
- Settings

Do not let current work drift into:

- Tharon Group finance workspace
- investor reporting
- portfolio analytics
- full AP / AR / payroll operating scope

## Known Product Priorities

The Executive Director Home should feel like a command center for one building and should emphasize:

- staffing shortages
- move-in blockers
- open incidents
- compliance exposure
- family escalations
- operations blockers
- occupancy context

The Clinical Director Home should later emphasize:

- med issues
- assessments
- care plans
- incidents
- physician orders
- acuity-aware staffing
- clinical documentation risk

## Current Risks

- scope drift into finance or portfolio use cases
- the dashboard becoming a renamed analytics page instead of a real command center
- AI becoming a decorative section rather than an action layer
- documentation getting stale if not updated after major direction changes

## What To Review Next

When the current ED Home implementation lands, review it against these questions:

1. Does the page clearly answer what is wrong today?
2. Are staffing, admissions, incidents, and compliance visually prioritized?
3. Is finance present only as light context?
4. Does AI produce actions, not commentary?
5. Does the page feel role-specific rather than generic?

## Next Planned Work

After the Executive Director Home is stable:

1. build Clinical Director Home
2. refine supporting module alignment with role-based workflows
3. define the later corporate / Tharon Group workspace without implementing it yet

## Update Rule

Update this file whenever one of these changes:

- active phase
- active implementation target
- branch / workflow status
- major risks
- next planned work
