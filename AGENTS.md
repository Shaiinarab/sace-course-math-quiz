# AGENTS.md — Adaptive Math Quiz

## Project identity

Independent SACE student-learning resource. It is not an official representative of Zand Institute or another institution.

## Runtime and architecture

- Browser-only static HTML, CSS and vanilla JavaScript.
- No backend, account system, database, Go server, TypeScript build or htmx endpoint is currently required.
- data.js is the question-bank and topic-tree source.
- app.js owns question selection, session state and result rendering.
- scripts/check-data.mjs validates structural invariants.
- GitHub Actions validates data and publishes the static site.

Do not add Go or htmx without a real server/fragment use case. If TypeScript is introduced, prefer a small type-checking step for the data model and state rather than a framework rewrite.

## Assessment integrity

- This is a practice quiz using a transparent staircase heuristic.
- It is not a validated diagnostic, placement test, psychometric CAT or CEFR-style ability measure.
- Do not infer stable ability from a short session or present accuracy as proficiency.
- Any consequential question bank requires human subject review. Structural validation does not prove mathematical correctness.
- Keep question IDs unique, answer indexes valid, difficulty within 1–5 and parent/topic references consistent.
- Do not publish synthetic questions as reviewed items without a human check.

## RTL and mathematics

- Keep Persian labels and prose RTL.
- Treat conventional formulas as isolated LTR regions unless a tested mathematical convention requires otherwise.
- Do not mirror formulas just because the surrounding page is RTL.
- Test keyboard navigation, screen readers and Android/mobile rendering before claiming RTL math support.
- MathJax is a display engine; MathLive is an input component. Do not treat them as interchangeable.

## Privacy and telemetry

- No personal profile or account is required.
- Do not add analytics or persistent learner identifiers without explicit design review and data minimization.
- Any pilot logging should be anonymous and limited to question ID, topic, difficulty, correctness and response time.

## Wants workflow

Read README.md, AI-LEARNING.md and wants/README.md before work. Claim one open item, write only to its declared target_path, cite primary sources with URLs and access dates, and mark unverified access/cost as OPEN. Update wants.json and wants/README.md only after acceptance criteria are met.
