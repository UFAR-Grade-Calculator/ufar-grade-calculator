# Manual Testing Log

## How We Tested
We tested the application both by opening index.html locally on a laptop and via the live GitHub Pages URL.

### 1. Simple Average (`average.js`)
- Test 1: Entered 10, 15, 20 -> Output: 15.00 / 20 (Pass).
- Test 2: Entered 25, -5 -> Output: Error message asking for numbers between 0 and 20 (Pass).

### 2. Weighted Average (`weighted.js`)
- Test 1: Grade 10 (Coeff 2`) and Grade `16 (Coeff 4`) -> Output: `14.00 / 20 (Pass).
- Test 2: Clicked "+ Add Course" and added a 3rd course -> Calculation updated properly (Pass).

### 3. Final Exam Calculator (`final-needed.js`)
- Test 1: Current 8, Final weight 50%, Target 10 -> Output: 12.00 / 20 needed (Pass).
- Test 2: Current 5, Final weight 20%, Target 15 -> Output: Warning that > 20 is impossible (Pass).

### 4. Pass / Fail Status (`status.js`)
- Test 1: Entered 9.9 -> Output: Fail in red (Pass).
- Test 2: Entered 14.5 -> Output: Pass - Mention Bien in green (Pass).
