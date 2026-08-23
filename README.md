# SIH26129 — Government Digital Platform Interoperability

**Problem Statement ID:** SIH26129
**Org:** Government of Maharashtra — Dept. of Skills, Employment, Entrepreneurship & Innovation
**Team:** Innov8ers

## The problem

Government portals (ration card, pension, licenses, etc.) don't share data with each
other. Citizens resubmit the same documents repeatedly, track applications across
multiple disconnected portals, and officials have no consolidated view of a citizen's
interactions with the state.

## Our approach

We're building an **interoperability middleware layer** that sits between existing
government systems (left untouched) and lets identity + data flow between them safely.

```
  [Ration Card Portal]   [Pension Portal]   [Trade License Portal]
            \                   |                    /
             \                  |                   /
              v                 v                  v
        +---------------------------------------------+
        |           INTEROPERABILITY LAYER             |
        |-----------------------------------------------|
        |  identity-service   | master-data-service      |
        |  notification-service | audit-service          |
        +---------------------------------------------+
                            |
                            v
                 [Unified Citizen Dashboard]
```

## Repo structure

```
services/
  identity-service/       - single sign-on / auth federation across portals
  master-data-service/    - canonical, deduplicated citizen record store
  notification-service/   - event bus - pushes updates to subscribed services
  audit-service/          - logs who accessed what data, when
frontend/
  citizen-dashboard/      - unified view: one login, one status view
docs/
  architecture.md         - detailed module responsibilities + data flow
```

## Tech stack (proposed — swap freely if the team prefers something else)

- **Backend:** Node.js + Express (each module is its own small service)
- **Database:** MongoDB or PostgreSQL (one per service, or shared for the PPT-stage demo)
- **Frontend:** React (citizen dashboard)
- **Auth:** JWT-based tokens for the identity-federation demo
- **Events:** simple pub/sub (Redis or even an in-memory event emitter for the demo)

## Status

Skeleton only — folder structure + placeholder endpoints so the whole team can see
the shape of the system and start filling in pieces in parallel. Nothing here is
production logic yet.

## Team

Innov8ers — Anurag Kumawat (Team Lead), Shaurya Pratap Singh, Siva Priya,
Thota Roshini, Aman Verma, Hemanth S.
