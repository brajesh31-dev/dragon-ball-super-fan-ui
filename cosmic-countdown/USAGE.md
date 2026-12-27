# Use Cosmic Countdown

Open [the illustrated source](index.html) from fresh local state. Follow these native actions with benign invented sample inputs.

1. select `#duration` with `20` → `#time` text `20.0`.
2. click `#reset` → `#time` text `20.0`.
3. select `#duration` with `10` → `#time` text `10.0`.

Native duration 10/20/30 seconds. Start uses performance.now deadline; Pause stores remaining time, Resume starts new deadline, Reset returns current selected duration. A 50ms interval redraws ring and one-decimal remaining even when paused; only actual elapsed time is counted, not ticks. At zero COMPLETE disables Start until Reset. Changing duration resets only when not running. Local countdown, not a real astronomical/event timer.

No actual registration, device, food service, external invitation or remote account. [Testing](TESTING.md)
