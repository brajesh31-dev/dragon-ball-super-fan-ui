# Visitor Tickets: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Issue default group3 Blue: first PASS 001 and3/12 VISITORS. Change size5 and issue:8/12. Issue another5 rejected, stays8. Cancel latest returns3. Issue second request5 now new PASS 003 (ID2 canceled, not reused). No real ticket.

## Exact native interaction walkthrough

1. Click `#issue`. Expect `#summary` text = `3/12 VISITORS`; `#tickets .card:first-child strong` text = `PASS 001`.
2. Fill `#size` to `5`. Expect `#summary` text = `3/12 VISITORS`.
3. Click `#issue`. Expect `#summary` text = `8/12 VISITORS`; `#capacity` text = `4 spaces remaining`.
4. Click `#issue`. Expect `#summary` text = `8/12 VISITORS`; `#status` text = `Group exceeds remaining capacity.`.
5. Click `#undo`. Expect `#summary` text = `3/12 VISITORS`.
6. Click `#issue`. Expect `#summary` text = `8/12 VISITORS`; `#tickets .card:last-child strong` text = `PASS 003`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Capacity is fixed twelve toy slots; rejected issue preserves count and ID sequence. Cancel is LIFO and does not reuse ID. Gate affects category, not separate capacity. Export JSON includes local id/gate/size even for empty, no personal records. No actual event or booking.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
