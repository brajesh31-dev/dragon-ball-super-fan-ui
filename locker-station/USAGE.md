# Use Locker Station

Open [the illustrated source](index.html) from fresh local state. Follow these native actions with benign invented sample inputs.

1. select `#slot` with `1` → `#summary` text `2/6 USED`.
2. fill `#name` with `Sample guest` → `#summary` text `2/6 USED`.
3. click `#assign` → `#summary` text `3/6 USED`.
4. named `Release locker 2 Sample guest` → `#summary` text `2/6 USED`.
5. click `#undo` → `#summary` text `3/6 USED`.

Six fictional slots, two initial occupied by fixed named franchise values in JS; Assign trimmed unique name only to empty slot. Release snapshots all slots then clears selected slot. Undo restores prior occupants while preserving later assignments, rejects restore if target conflict or old name already elsewhere; blocked undo retains history, successful pops. Assignment itself not undoable. No actual access, security, booking or personal record. Held source-only.

No actual registration, device, food service, external invitation or remote account. [Testing](TESTING.md)
