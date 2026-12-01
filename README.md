# ACCT 261 Accounting Study Hub

A static study site for BMIS 235. The original personal learning problem appears first on the home page. The exercises use fictional businesses and original scenarios.

## Study workflow

1. Start the six-question baseline in **My Progress**.
2. Use **Formula Trainer** for 16 flashcards and 24 practice questions organized by Chapter 7, Chapter 11, and ESG. Numeric problems that ask for a method require locking a formula before selecting a result. Practice orders each selection by difficulty and tracks missed questions from the most recent attempt.
3. Use **Case Simulator** to complete 10 business cases. Two include segmented income statement inputs. Each case offers a hint and provides a worked solution and side-by-side figures after submission.
4. Complete the six-question final in **My Progress**. It uses different scenarios with the same skills, chapter weights, and difficulty as the baseline. One point requires all selections for an item to be correct. The change is reported in percentage points using the first completed attempt on each form. Worked assessment answers become available after the final.

Practice and case submissions and assessment results persist in local storage on the current browser and origin. An assessment in progress stays available while navigating within the same page session. A reload clears unfinished answers. The site starts with empty progress and generates results only from submitted answers.

## Run or deploy

From the repository root run `python3 -m http.server 8000` and visit `http://localhost:8000`. No build step, package installation, backend, or API credentials are required. For Cloudflare Pages, select the repository and use the **None** framework preset. Leave the build command empty and set the output directory to the repository root (`.`). Navigation uses URL fragments and works without route rewrites.

## Accounting coverage and lecture verification

- **Chapter 7.** Sales and variable expenses, contribution margin, traceable and common fixed expenses, segment margin, and company net operating income. The statement shows common expenses only at company level.
- **Chapter 11.** Relevant, sunk, and opportunity costs, differential analysis, and keep/drop, make/buy, constrained resource, further processing, and special order decisions. Opportunity cost is counted once. Comparative tables keep unchanged and sunk amounts out of differential totals.
- **ESG.** Environmental, social, and governance classifications, stakeholder and shareholder interests, externalities, and financial and impact materiality. ESG case financial estimates are annualized for comparison and tracked alongside the associated impact measures.

The supplied lecture formulas guided the answer keys. Check course-specific presentation for segmented statements, the expected sign convention for comparing alternatives, how the instructor handles multiple capacity constraints, and the exact ESG framework, thresholds, and terminology against the full lecture materials. The constrained-resource case assumes one bottleneck and sufficient demand. The ESG exercises use general double-materiality concepts and do not assume a specific reporting standard.

## Verification

Run `node --check content.js` and `node --check app.js` to check script syntax. Use the review flow to verify formula locking, numerical submissions, optional hints, worked comparisons, missed-question retries, and progress persistence across reloads.
