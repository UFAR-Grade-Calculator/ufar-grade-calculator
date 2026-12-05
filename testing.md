# Manual Testing Log

## How We Tested

We tested the application by opening `index.html` locally on a laptop and accessing the live GitHub Pages URL.

### 1. Simple Average (average.js)

- Test 1: Entered 10, 15, and 20 → Output: 15.00 / 20 (Pass).
- Test 2: Entered 25 and -5 → Output: Error message asking for grades between 0 and 20 (Pass).

### 2. Weighted Average (weighted.js)

- Test 1: Entered grade 10 (coefficient 2) and grade 16 (coefficient 4) → Output: 14.00 / 20 (Pass).
- Test 2: Clicked "+ Add Course" and added a third course → The calculation updated correctly (Pass).

### 3. Final Exam Calculator (final-needed.js)

- Test 1: Current grade 8, final exam weight 50%, target grade 10 → Output: 12.00 / 20 needed (Pass).
- Test 2: Current grade 5, final exam weight 20%, target grade 15 → Output: 55.00 / 20 needed, with a warning that this is mathematically impossible (Pass).

### 4. Pass / Fail Status (status.js)

- Test 1: Entered 9.9 → Output: Fail in red (Pass).
- Test 2: Entered 14.5 → Output: Pass - Mention Bien in green (Pass).

## Conclusion

All eight reported manual tests passed successfully.
