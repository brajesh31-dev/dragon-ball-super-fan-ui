# Visitor Tickets: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Capacity is fixed twelve toy slots; rejected issue preserves count and ID sequence. Cancel is LIFO and does not reuse ID. Gate affects category, not separate capacity. Export JSON includes local id/gate/size even for empty, no personal records. No actual event or booking.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Issue default group3 Blue: first PASS 001 and3/12 VISITORS. Change size5 and issue:8/12. Issue another5 rejected, stays8. Cancel latest returns3. Issue second request5 now new PASS 003 (ID2 canceled, not reused). No real ticket.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check visitor-tickets/visitor-tickets.js
node --test visitor-tickets/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
