# Adaptive quiz algorithms and Persian/RTL mathematics

**Repository:** sace-course-math-quiz  
**Reviewed:** 2026-12-25  
**Scope:** app.js, data.js, index.html, README.md  
**Research workspace:** [Consensus research thread](https://consensus.app/search/research-a-practical-evidence-based-design-for-the/90GYWGHjSSOesW5z66uJBA/)

## Findings

### 1. The current engine is a staircase heuristic, not calibrated CAT

The current implementation is a reasonable prototype for a small, static question bank, but its terminology overstates what it measures.

- app.js starts with one medium-difficulty probe per topic branch, then moves the target difficulty up after a correct response and down after an incorrect response. This is a **difficulty staircase**.
- The branch field named confidence increases by one after every non-skipped answer, whether the answer is correct or incorrect.
- confidenceSufficient() therefore does not measure confidence or uncertainty. It stops once each branch has accumulated two answered questions.
- estimateLevel() multiplies accuracy by average difficulty and maps the result to beginner/intermediate/advanced labels. Those labels are not calibrated proficiency estimates.
- The 10-question budget and small hand-authored bank are not enough to justify an IRT ability estimate.

Operational computerized adaptive testing (CAT) normally calibrates item parameters before use, then estimates ability sequentially and selects items using information-based or Bayesian criteria. 1PL/Rasch constrains discrimination across items; 2PL estimates item discrimination; 3PL also models pseudo-guessing. These models require a calibrated item bank and a defensible estimation procedure. See El Msayer et al. (2026), Apró and Tajti (2025), and Zhuang et al. (2026).

**Recommendation:** retain a transparent staircase for now. Rename the UI and documentation to describe an adaptive practice quiz, not a validated diagnostic or CAT. Report raw correct/attempted counts by topic and the difficulty path. Do not display a numerical ability score, θ estimate, or beginner/advanced proficiency claim.

### 2. Concrete corrections in app.js

1. Rename branchState.confidence to answeredCount (or evidenceCount). It currently counts responses, not confidence.
2. Remove confidenceSufficient() as an early stopping rule. Stop at the fixed question budget or when the bank is exhausted; preserve the initial branch-coverage phase.
3. Keep the correct/incorrect difficulty step explicit and bounded to 1–5. A skipped item must not change the target difficulty or accuracy.
4. Choose the next branch by lowest evidence count. If counts tie, use a deterministic rotation or a documented uncertainty rule; do not imply that the current count is a psychometric confidence interval.
5. Keep the method trace, but call it a difficulty-step trace rather than a divide-and-conquer proof.
6. Replace estimateLevel() with descriptive evidence: attempts, correct answers, accuracy, and topics not yet sampled. Use wording such as “practice signal from N questions; not a validated ability estimate.”
7. Apply the focus preference beyond the initial seed only if the product explicitly intends focus to override balanced topic coverage. Otherwise, describe it as a seed preference.

### 3. Question-bank quality in data.js

Add explicit metadata to each item:

- reviewed: boolean
- reviewer or review date
- rationale: why the correct answer is correct
- distractorRationale: the misconception represented by each wrong option
- source: textbook, lecture note, or authoritative reference when the question depends on a factual convention
- prerequisites: optional topic IDs, only when a real prerequisite relation is known

Add a validation script or tests that reject:

- duplicate question IDs;
- a parent/topic that is absent from the topic tree;
- difficulty outside 1–5;
- an answer index outside the choices array;
- duplicate choices;
- an item with fewer than two plausible choices;
- an item not marked reviewed.

AI can draft question variants, but should not approve or publish them. In a 2026 study of AI-generated national-test items, expert review identified issues with difficulty, wording and curricular alignment; a substantial portion of generated items required correction. The authors' context is a Kazakh national-testing platform, so its reported percentages should not be generalized to this project. A symbolic checker can verify arithmetic and answer keys, but a human reviewer must still judge whether distractors represent plausible student misconceptions.

### 4. Persian/RTL math display and input

Keep the document direction Persian-first (html[dir="rtl"]) and isolate mathematical expressions from surrounding prose.

- For known LTR formulas, use a wrapper with dir="ltr". For dynamic labels or unknown-direction strings, use semantic <bdi> isolation.
- Keep formula markup separate from Persian prose instead of mixing punctuation, digits and Latin identifiers in one unstructured text node.
- Prefer CSS logical properties such as margin-inline-start and padding-inline-end over left/right-specific rules.
- Test expressions containing fractions, parentheses, negative signs, subscripts, superscripts, Latin variables and Persian explanatory text on desktop and Android browsers.

The Unicode Bidirectional Algorithm (UAX #9) defines the display behavior for mixed RTL/LTR text. MDN documents <bdi> as a semantic way to isolate embedded text and dir as a direction-setting and isolation mechanism.

**Rendering recommendation:** MathJax 4 is the strongest first choice for this repository's display layer. Its official documentation supports TeX, MathML and AsciiMath input, multiple output formats, and accessibility features including speech, exploration and Braille-related support. Native MathML is now widely available, but MathJax provides more consistent rendering and accessibility tooling across browsers.

**Input recommendation:** do not add a math editor while the quiz only needs multiple-choice responses. If free-response math input becomes a real requirement, evaluate MathLive: its <math-field> component supports a touch-oriented virtual keyboard and exports formats including LaTeX and MathML. Test Persian labels, focus order, keyboard navigation and Android input before adoption.

KaTeX is a credible lightweight display alternative and documents support for major browsers, but it is a renderer rather than a full math-entry editor. Do not treat MathJax, KaTeX and MathLive as interchangeable products.

For GitHub Pages reliability, prefer bundling or self-hosting any adopted library instead of relying on an unverified external CDN at runtime. Check bundle size and licensing before committing a dependency. **OPEN:** actual CDN/package availability and any regional access restrictions from Iran have not been verified.

## Evidence table

| Finding | Source | URL | Date / checked |
|---|---|---|---|
| Operational CAT calibrates item parameters before administration and estimates ability during the test | El Msayer, Bouihi & Bousselham, A Phase-Aware Hybrid Control Architecture for 3PL IRT-Based Computerized Adaptive Testing | https://doi.org/10.48084/etasr.18366 | 2026; accessed 2026-12-25 |
| 1PL, 2PL and 3PL differ in the item parameters they estimate or constrain; an adaptive programming test uses MAP estimation | Apró & Tajti, An adaptive testing system for programming proficiency using Item Response Theory | https://doi.org/10.33039/ami.2025.10.018 | 2025; accessed 2026-12-25 |
| CAT selection and test-control methods include information criteria, content balance and exposure control | Zhuang et al., Survey of Computerized Adaptive Testing: A Machine Learning Perspective | https://doi.org/10.1109/TPAMI.2026.3672850 | 2026; accessed 2026-12-25 |
| MathJax supports TeX, MathML and AsciiMath input components | MathJax 4.1 documentation | https://docs.mathjax.org/en/latest/web/components/input.html | Current docs; accessed 2026-12-25 |
| MathJax provides speech, explorer and accessibility components | MathJax 4.1 accessibility documentation | https://docs.mathjax.org/en/latest/basic/accessibility.html | Current docs; accessed 2026-12-25 |
| MathLive supports a touch-device virtual keyboard and configurable layouts | MathLive virtual keyboard guide | https://mathlive.io/mathlive/guides/virtual-keyboard/ | Current docs; accessed 2026-12-25 |
| KaTeX supports major browsers and provides TeX rendering | KaTeX browser documentation | https://katex.org/docs/browser | Current docs; accessed 2026-12-25 |
| MathML is widely available across modern browsers | MDN MathML reference | https://developer.mozilla.org/en-US/docs/Web/MathML | Accessed 2026-12-25 |
| The Unicode Bidirectional Algorithm defines mixed RTL/LTR display behavior | Unicode Standard Annex #9, Unicode 18.0 | https://unicode.org/reports/tr9/ | 2026-09-01; accessed 2026-12-25 |
| <bdi> isolates embedded bidirectional text; dir sets element direction | MDN <bdi> and dir references | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdi and https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir | Accessed 2026-12-25 |
| Expert review is needed for AI-generated question quality and distractor logic | Abdrasilov et al., Generation of Kazakhstan's unified national testing variants using AI: a platform for automatic task creation with expert control | https://doi.org/10.3389/fdata.2026.1772101 | 2026; accessed 2026-12-25 |
| Automated checking can verify mathematical correctness but not all pedagogical qualities | Perdikoulias, Vance & Watt, Generative AI for Multiple Choice STEM Assessments | https://doi.org/10.21125/edulearn.2026.0738 | 2026; accessed 2026-12-25 |

## Recommended implementation order

1. **Correct claims and result labels:** make the heuristic explicit; remove the uncalibrated ability bands; report per-topic evidence and the difficulty trace.
2. **Harden the item bank:** add review metadata and automated schema checks for IDs, branch references, choices, answer keys and difficulty.
3. **Improve formula rendering:** prototype MathJax 4 with self-hosted assets, LTR formula wrappers and screen-reader checks.
4. **Add mathematical input only if needed:** prototype MathLive on mobile and desktop for one free-response item before expanding it.
5. **Consider IRT only after calibration data exists:** collect response data with informed consent, define the target population, review item fairness and fit, and calibrate item parameters before displaying ability estimates.

## Open questions

- **OPEN:** no source reviewed here establishes a universal minimum response count for calibrating this particular question bank. Do not invent a threshold.
- **OPEN:** no live Iran-access test was performed for npm, CDN or documentation endpoints.
- **OPEN:** no cross-browser test was run for Persian text mixed with MathJax or MathLive fields.
- **OPEN:** no learner-response dataset exists in this repository to estimate item difficulty, discrimination, guessing or fairness.
- **OPEN:** a qualified mathematics instructor should review the bank and distractor rationales before the quiz is used for any consequential assessment.

## References

- Consensus research thread: https://consensus.app/search/research-a-practical-evidence-based-design-for-the/90GYWGHjSSOesW5z66uJBA/
- El Msayer et al. (2026): https://doi.org/10.48084/etasr.18366
- Apró & Tajti (2025): https://doi.org/10.33039/ami.2025.10.018
- Zhuang et al. (2026): https://doi.org/10.1109/TPAMI.2026.3672850
- MathJax: https://docs.mathjax.org/en/latest/
- MathLive: https://mathlive.io/
- KaTeX: https://katex.org/docs/
- Unicode UAX #9: https://unicode.org/reports/tr9/
- MDN <bdi>: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdi
- MDN dir: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir
