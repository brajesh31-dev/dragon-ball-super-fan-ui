# Use Festival Checklist

Open [the illustrated source](index.html) from fresh local state. Follow these native actions with benign invented sample inputs.

1. click `#add` → `#progress-text` text `1/3 complete`.
2. click `#clear` → `#progress-text` text `0/3 complete`.
3. click `#todo` → `#progress-text` text `0/3 complete`.

Starts with two tasks, one complete. Add trims nonempty text and appends incomplete task; duplicates allowed, input remains. Incomplete only filters display but progress and exported array use all records. Clear completion resets done flags not tasks or filter. Export festival-tasks.json array of name/done records.

No actual registration, device, food service, external invitation or remote account. [Testing](TESTING.md)
