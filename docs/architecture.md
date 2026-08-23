# Architecture notes

## Modules and responsibilities

### identity-service
- Accepts login from a citizen once.
- Issues a JWT that every connected mock portal trusts.
- Avoids each portal needing its own separate login/signup flow.

### master-data-service
- Stores one canonical record per citizen: name, national ID, address, phone.
- Other services read from here instead of keeping their own stale copy.
- Any update here should be the single source of truth.

### notification-service
- When the master record changes (e.g. address update), publish an event.
- Mock portals "subscribe" to relevant events so they stay in sync without
  the citizen re-entering data everywhere.
- For the demo: a simple in-memory pub/sub or Redis channel is enough —
  doesn't need to be a full Kafka setup at this stage.

### audit-service
- Every read/write to a citizen's data through the layer gets logged:
  who accessed it, which service, what field, when.
- This becomes a simple transparency dashboard slide for the PPT.

### citizen-dashboard (frontend)
- The payoff screen: one login, then a single page showing status across
  all connected mock portals instead of three separate logins/pages.

## Demo scenario for the PPT / prototype

1. Citizen logs in once via identity-service.
2. Dashboard shows their applications across 2-3 mock portals
   (e.g. "Ration Card Portal", "Pension Portal", "Trade License Portal").
3. Citizen updates their address in one mock portal.
4. notification-service pushes that update; the other mock portals reflect
   the new address without the citizen re-entering it.
5. audit-service log shows the update was tracked.

## Open questions for the team to decide

- Final tech stack (Node/Express assumed here — confirm or swap).
- Do we mock 2 or 3 "legacy portals" for the demo?
- Who owns which service? (Suggested: split identity + master-data between
  two backend people, notification + audit to a third, dashboard to
  whoever's strongest on frontend.)
