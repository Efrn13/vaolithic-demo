# Phase 1 Plan

## Phase Name

Phase 1: Building Operations OS

## Objective

Turn the current demo into a coherent building-level operating system for day-to-day community management.

This phase is intentionally narrow:

- focus on one building at a time
- focus on building operators, not corporate users
- focus on role-based command centers, not generic dashboards

## Primary Users In Scope

- Executive Director
- Clinical / Wellness Director

## Out of Scope For Phase 1

- Tharon Group corporate finance workspace
- regional operations portfolio workspace
- owner / investor workspace
- full AP / AR / payroll operating flows
- real backend integrations
- full auth / RBAC system

## Implementation Order

### Step 1

Build the role foundation.

Minimum requirement:

- `executive-director`
- `clinical-director`

This should remain lightweight and demo-oriented.

### Step 2

Rework the IA for building operations.

Primary nav:

- Home
- Residents
- Clinical
- Staffing
- Admissions
- Operations
- Communications
- Compliance
- Settings

### Step 3

Build `Executive Director Home`.

This is the first major deliverable in Phase 1 and the current active focus.

### Step 4

Build `Clinical Director Home` on top of the same role foundation.

### Step 5

Refine supporting modules so they align with the role-based home screens.

## Executive Director Home

### Purpose

This is the daily command center for the Executive Director.

It should be action-first, not metrics-first.

### Questions It Must Answer

- What is wrong today?
- What needs escalation?
- What blocks occupancy or move-ins?
- Where is staffing weak?
- What resident, family, or compliance issues need intervention?

### Priority Areas

- staffing risk
- admissions / move-in readiness
- critical alerts / incidents
- compliance exposure
- action queue
- family escalations
- operations blockers
- occupancy snapshot

### Secondary Areas

- schedule / handoffs
- move-ins and move-outs
- resident escalations
- light business snapshot

### Things To Avoid

- large analytics charts
- overexposure to deep clinical detail
- finance-heavy focus
- AI cards that do not lead to action

## Clinical Director Home

### Purpose

The Clinical Director home should become the care operations command center after the Executive Director home is stable.

### Priority Areas

- high-risk residents
- med issues
- overdue assessments
- care plans due
- physician orders
- incident follow-up
- staffing by acuity
- documentation/compliance risk

This is the next major workstream after ED Home.

## Supporting Module Expectations

### Residents

Must support:

- resident identity
- clinical summary
- medications
- family communication context
- housing / unit context
- activity / engagement context

### Clinical

Must support:

- assessments
- care plans
- eMAR
- physician orders
- incident follow-up

### Staffing

Must support:

- shift view
- gaps / uncovered shifts
- scheduling context
- training / compliance

### Admissions

Must support:

- referral pipeline
- intake readiness
- move-in blockers
- room readiness dependencies

### Operations

Must support:

- maintenance
- units
- vendors
- work orders
- blocked inventory

### Communications

Must support:

- family follow-up
- physician communication
- escalation handling

### Compliance

Must support:

- deficiencies
- policy visibility
- deadline / survey risk

## AI Requirements For Phase 1

AI should be embedded inside the role-based home screens and workflows.

Priority AI behaviors:

- operating brief
- next-best-action recommendations
- concise root-cause explanation
- risk identification tied to concrete action
- draft communication support

AI should not be treated as a separate novelty destination during this phase.

## Acceptance Criteria For Phase 1 Foundation

- the app has a clean building-operations IA
- the Executive Director home feels like a command center
- the role foundation can support a Clinical Director home without rework
- the demo tells a coherent building-level story
- finance, portfolio, and investor scope remain intentionally deferred

## Active Focus Right Now

Current active work:

- implement `Executive Director Home`
- keep the home screen sharply operational
- preserve Oxnard Vista as the strongest demo community
- avoid scope drift into corporate finance
