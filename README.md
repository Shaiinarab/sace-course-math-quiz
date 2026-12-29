# Adaptive Practice Quiz

A small, browser-only practice quiz that samples topic branches and adjusts question difficulty with a transparent staircase heuristic.

**This is a practice tool, not a validated diagnostic, placement test or psychometric CAT.** Its question bank is small and its item difficulties have not been calibrated.

## Play

Live: https://shaiinarab.github.io/sace-course-math-quiz/

## Run locally

Open index.html in a browser (no build step or runtime dependency).

```bash
xdg-open index.html
# Or:
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Selection method

1. Choose a goal and a question domain.
2. The first pass samples unprobed topic branches, preferring questions near the middle of the difficulty scale.
3. Later questions prioritize branches with fewer answered items.
4. After a non-skipped answer, the target difficulty moves up one step for a correct answer or down one step for an incorrect answer. Skipping does not change the target.
5. The session ends after up to 10 questions, capped by the number of questions available in the selected domain.

This is a simple staircase heuristic. It is not divide-and-conquer, calibrated IRT, Bayesian ability estimation or a validated computerized adaptive test.

## Reading the result

The result screen reports the number of answered and skipped questions, correct answers, and observed accuracy by topic branch. Skipped questions are excluded from the accuracy denominator.

A percentage based on a few questions is only a description of this session. It must not be interpreted as a stable ability score or a beginner/intermediate/advanced placement.

## Question data

Question banks and topic trees live in data.js. The current bank contains 23 questions: 15 math and 8 computer-science items. A session asks up to 10 questions, so a single run does not cover the whole bank. The math tree currently has no question for the functions and statistics leaves.

Current question shape:

```js
{
  id,
  topic,
  parent,
  difficulty, // integer from 1 to 5
  prompt,
  choices,
  answer,     // zero-based index into choices
  concept
}
```

Keep parent aligned with a tree node id. Keep IDs unique within a domain, answer indexes valid, and choice text distinct. New questions should be checked by a subject reviewer before being used for any consequential assessment. AI-generated drafts are not approved questions.

## Data validation

Run `npm run check` to validate the question-bank structure before publishing. The check verifies IDs, topic-tree references, difficulty ranges, answer indexes and duplicate choices; it does not verify mathematical correctness or pedagogical quality.

## Known limitations

- Small, hand-authored question bank; no item calibration.
- No response dataset, IRT parameters, reliability study or fairness analysis.
- No persistent learner profile, authentication, server or analytics.
- Focus terms currently bias the initial branch-sampling phase only.
- No spaced repetition, prerequisite graph, free-response math input or timed assessment.
- Persian/RTL mathematical notation has not yet been audited across browsers and assistive technologies.

See wants/answers/ask-deep-research-adaptive-quiz-algorithms-and-rtl-mat.md for the research and staged recommendations on adaptive selection, item review and mathematical notation.

## Learning with AI

Use AI to ask for hints, challenge an explanation, generate alternative examples and review your reasoning. Attempt each question before asking for a solution. Do not treat generated questions, answer keys or AI feedback as verified without independent checking.

- AI-LEARNING.md — learning policy and study guidance.
- wants/README.md — open research and content tasks.
- wants/wants.json — machine-readable task list.
- llms.txt — short site map for AI assistants.
