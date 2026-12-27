# Use Festival Schedule

Open [the illustrated source](index.html) from fresh local state. Follow these native actions with benign invented sample inputs.

1. click `#add` → `#summary` text `2 EVENTS`.
2. click `#undo` → `#conflicts` text `No overlaps`.
3. fill `#name` with `Sample exhibit` → `#summary` text `1 EVENTS`.

Starts with Garden tour fixed 10:00–11:00. Add trimmed name and same-day interval, rejects missing name/time or end>1440. Displays sorted by start; overlap pair list uses strict half-open comparisons so touching endpoints allowed. Undo removes last added row, preserves initial row. Invalid status can remain after successful draw. No calendar or notification.

No actual registration, device, food service, external invitation or remote account. [Testing](TESTING.md)
