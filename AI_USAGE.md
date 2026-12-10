# AI Usage Disclosure

## Tools Used Across the Project
- Google Gemini / ChatGPT (used for initial structure, logic verification, and edge-case handling).

---

## Individual Member Contributions & Prompts

### 1. Armen Sardaryan — Simple Average (`average.js`)
- **Tools Used:** Google Gemini / ChatGPT
- **Prompts Used:** 
  - *"Write a plain JavaScript function to calculate the arithmetic mean of multiple grades on a 20-point scale."*
- **Manual Corrections & Verification:** Added input validation to prevent negative numbers, grades above 20, or empty fields from returning `NaN`.

### 2. Hayk Sargsyan — Weighted Average (`weighted.js`)
- **Tools Used:** Google Gemini / ChatGPT
- **Prompts Used:** 
  - *"Create JavaScript logic to compute a weighted average with dynamic grade and coefficient rows."*
- **Manual Corrections & Verification:** Separated the logic into `weighted.js` and verified that zero or negative coefficients display clear error messages.

### 3. Tigran Antonyan — Final Exam Target (`final-needed.js`)
- **Tools Used:** Google Gemini / ChatGPT
- **Prompts Used:** 
  - *"Write a JavaScript function to calculate the required final exam score to reach a target overall grade on a 20-point scale."*
- **Manual Corrections & Verification:** Adjusted the formula to handle edge cases (e.g., when the target grade requires more than 20/20 on the final exam).

### 4. Edgar Sargsyan — Pass/Fail & Mentions (`status.js`)
- **Tools Used:** Google Gemini / ChatGPT
- **Prompts Used:** 
  - *"Create a JavaScript function that maps a 20-point scale grade to Pass/Fail status and French academic honors (Assez Bien, Bien, Très Bien)."*
- **Manual Corrections & Verification:** Verified the exact UFAR grading thresholds and integrated the output cleanly with the UI.

---

## Team Verification Summary
- We separated the initial code into 4 modular files (`average.js`, `weighted.js`, `final-needed.js`, `status.js`) so each member could work on an independent branch.
- Every team member reviewed and tested their file line-by-line to ensure full understanding for Demo Day.
