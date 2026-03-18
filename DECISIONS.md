# Decisions Log

This file captures durable product and architecture decisions so future work does not drift.

## D1: One Core System, Different Windows

Decision:

Vaolithic is one shared platform with different role-based views, not multiple disconnected products built in parallel.

Why:

- the same operational events affect multiple users
- resident, staffing, admissions, communications, and compliance data should stay connected
- this is the clearest path to a meaningful AI layer later

## D2: Phase 1 Focuses On Building Operations Only

Decision:

Phase 1 is for building-level day-to-day operations.

Why:

- trying to build building operations and corporate finance at the same time will dilute the product
- the strongest first demo story is the daily operating system for one building

Deferred:

- Tharon Group corporate finance
- regional operations
- owner / investor views

## D3: Build Executive Director Home Before Clinical Director Home

Decision:

The first role-based command center is the Executive Director home.

Why:

- it forces the product to become action-first
- it clarifies what the building operating spine actually is
- it gives a strong demo anchor before deeper clinical specialization

Clinical Director Home is next, not parallel.

## D4: Action-First Beats Analytics-Heavy

Decision:

Home screens should prioritize action, escalation, and intervention rather than dense KPI and chart presentation.

Why:

- the user needs to know what to do next
- generic metrics are less valuable than explicit operational priorities
- the product should feel like a command center, not a BI dashboard

## D5: AI Must Be Embedded, Not Decorative

Decision:

AI belongs inside daily workflows and role home screens.

Why:

- standalone AI destinations are less useful than embedded operating intelligence
- the product differentiator is proactive guidance, not chatbot novelty

Good AI:

- ranked brief
- next-best action
- root-cause explanation
- draft follow-up

Bad AI:

- generic insights without action
- duplicate “AI” sections with no operational consequence

## D6: Executive Director Home Priorities

Decision:

The ED home should emphasize:

- staffing risk
- admissions / move-in readiness
- critical incidents / alerts
- compliance exposure
- family escalations
- operations blockers
- occupancy context

Why:

Those are the problems that threaten building stability and require executive intervention.

## D7: Finance Should Be Light In Building Home Screens

Decision:

Business / finance context may appear in muted summary form, but it must not visually dominate building-level command centers.

Why:

- it is relevant context, not the main operating task in Phase 1
- mixing too much finance into the ED home weakens the story and distracts from operational control

## D8: Oxnard Vista Is The Hero Demo Community

Decision:

Oxnard Vista gets the richest authored data and should be the primary walkthrough community.

Why:

- demo quality matters more than equal depth across all communities
- fallback data is acceptable for the rest during this phase

## D9: Lightweight Role Foundation Only

Decision:

Role support should stay lightweight for now.

What that means:

- simple role context/provider
- no auth
- no heavy permission system
- enough structure to support multiple role-based home screens

Why:

- this is a demo-stage product
- overengineering access control now adds complexity without product value

## D10: Primary Navigation Should Match Building Work

Decision:

Primary nav should be:

- Home
- Residents
- Clinical
- Staffing
- Admissions
- Operations
- Communications
- Compliance
- Settings

Why:

- this matches the day-to-day operating model more closely than the earlier mixed IA
- it keeps the product story focused on building operations

## D11: Corporate Finance Is A Future Workspace, Not Current Scope

Decision:

Tharon Group’s finance and portfolio layer should become a later workspace built on top of shared system truth, not the current implementation focus.

Why:

- it is strategically important
- but it should not distort the building-level product foundation

## D12: Planning Memory Must Live In The Repo

Decision:

Long-lived context should be maintained in:

- `PRODUCT_BRIEF.md`
- `PHASE_1_PLAN.md`
- `DECISIONS.md`
- `CURRENT_STATE.md`

Why:

- chat context is temporary
- durable written context improves implementation quality and review continuity
