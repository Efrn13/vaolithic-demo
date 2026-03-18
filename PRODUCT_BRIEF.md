# Vaolithic Product Brief

## Product Definition

Vaolithic is a demo-stage senior living operations platform for building operators and management groups. The product vision is:

- one core system
- shared underlying operational data
- different role-based windows into that same truth
- AI embedded into day-to-day work, not isolated as a novelty feature

The current app is a frontend-only Next.js prototype used to shape product direction, demo workflows, and information architecture before backend integration.

## Product Thesis

Senior living operators are forced to work across disconnected systems for:

- residents
- clinical documentation
- staffing
- admissions
- maintenance / property operations
- family communication
- compliance
- finance

Vaolithic aims to replace fragmented monitoring with an action-first operating system. The goal is not just to display data. The goal is to tell each user what matters now, why it matters, and what action should happen next.

## Core Product Principle

Do not build separate disconnected apps first.

Build one platform with:

- one shared data model
- one shared shell
- role-based home screens
- workflow-specific modules
- different visibility / emphasis depending on the user

This is the main architectural product decision for the project.

## Current Strategic Focus

Focus first on building-level daily operations.

Current primary users:

- Executive Director
- Clinical / Wellness Director

Deferred until later:

- Corporate finance workspace for Tharon Group
- Regional operations workspace
- Owner / investor workspace
- deep AP / AR / payroll / portfolio analytics

## Phase 1 Goal

Phase 1 is the Building Operations OS.

The objective is to make Vaolithic feel like the daily command center for one senior living community, starting with the Executive Director and then the Clinical Director.

## Phase 1 Modules

Phase 1 module set:

- Home
- Residents
- Clinical
- Staffing
- Admissions
- Operations
- Communications
- Compliance
- Settings

Current route mapping target:

- `/dashboard` -> Home
- `/residents` -> Residents
- `/clinical` -> Clinical
- `/staff` -> Staffing
- `/referrals` -> Admissions
- `/property` -> Operations
- `/communications` -> Communications
- `/compliance` -> Compliance
- `/settings` -> Settings

Routes intentionally hidden from primary navigation during Phase 1:

- `/billing`
- `/analytics`
- `/ai-command-center`

These can still exist for demo continuity, but they should not drive the primary IA right now.

## Persona Windows

### Executive Director

Runs the building as an operating business.

Primary concerns:

- staffing shortages
- occupancy and move-ins
- open incidents needing admin attention
- family escalations
- blocked units / maintenance issues
- compliance exposure
- light business context

Their home screen should answer:

- What is wrong today?
- What needs escalation?
- What blocks occupancy or revenue?
- What needs intervention this week?

### Clinical / Wellness Director

Runs resident care and clinical compliance.

Primary concerns:

- med issues
- care plans
- assessments
- incidents
- physician orders
- staffing by acuity
- clinical documentation risk

Their home screen should answer:

- Which residents are highest risk today?
- What clinical work is overdue?
- Where is care quality exposed?
- What needs closure before it becomes a compliance problem?

## AI Product Standard

AI must be embedded into the workflow.

Good AI behavior:

- ranked morning brief
- next-best actions
- root-cause explanations
- risk prediction tied to specific operational decisions
- draft follow-up communication
- revenue / compliance leakage detection

Bad AI behavior:

- generic observations
- detached chatbot gimmicks
- cards that say something interesting but do not drive action

Rule: AI should reduce thinking load, not increase reading load.

## Demo Scope Reality

Current app reality:

- frontend-only
- static mock data
- no production auth
- no backend integration
- no live sync

That is acceptable for now. The product work is about shaping the right operating system before investing in infrastructure.

## Design Direction

The interface should feel:

- operational
- calm
- healthcare-appropriate
- warm, not sterile
- decisive, not cluttered

Important design principle:

Action-first beats analytics-heavy.

The home screens should not feel like BI dashboards. They should feel like command centers for running a building.

## Reference Organization

This repo should maintain four planning memory files:

- `PRODUCT_BRIEF.md` for product truth
- `PHASE_1_PLAN.md` for roadmap and scope
- `DECISIONS.md` for architectural and product decisions
- `CURRENT_STATE.md` for what is actively in progress and what to do next

These files should be updated whenever scope, priorities, or implementation direction changes materially.
