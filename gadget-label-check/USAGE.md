# Use Gadget Label Check

Open [the illustrated source](index.html) from fresh local state. Follow these native actions with benign invented sample inputs.

1. click `#generate` → `#code` text `123453`.
2. click `#check` → `#validation` text `Valid toy code`.
3. fill `#input` with `123450` → `#code` text `123453`.
4. click `#check` → `#validation` text `Invalid toy code`.

Only five ASCII digits accepted for toy payload; generated six-digit string with deterministic check digit, decorative stripe widths are not a barcode. Generate copies displayed code into validation field; Check validates current independent input. Invalid payload clears stripes and disables Generate but may leave prior summary/validation. No credential, security, product identifier or external verification.

No actual registration, device, food service, external invitation or remote account. [Testing](TESTING.md)
