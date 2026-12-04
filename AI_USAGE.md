# AI Usage Disclosure

## Tools Used
- Google Gemini / ChatGPT (used to generate initial HTML/CSS structure and JavaScript logic).

## Prompts That Mattered
1. *"Create a clean, one-page HTML and CSS layout for a 20-point scale grade calculator without any frameworks."*
2. *"Write plain JavaScript functions to calculate simple average, weighted average with dynamic rows, required final exam score, and pass/fail status."*

## What We Had to Correct & Verify
- We separated the generated JavaScript into 4 individual files (`average.js`, weighted.js, final-needed.js, `status.js`) so each team member could work on a separate branch without merge conflicts.
- We added manual input validation checks to ensure negative numbers or grades above 20 show clear error messages instead of NaN.
- Every team member reviewed their file line-by-line to ensure full understanding for Demo Day.
