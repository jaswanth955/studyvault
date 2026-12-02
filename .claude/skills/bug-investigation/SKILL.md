---
name: bug-investigation
description: Reproduce, diagnose, fix, and verify bugs in StudyVault without guessing at the cause.
---

# Bug investigation workflow

1. Capture the observed behavior, expected behavior, reproduction steps, and relevant error output.
2. Trace the affected UI, route, state, and Firebase/data boundary before editing.
3. Identify the most likely cause and distinguish evidence from hypotheses.
4. Make a minimal fix that addresses the root cause.
5. Add or update a regression test if the repository has a test framework; otherwise provide repeatable manual checks.
6. Run lint and production build when dependencies are available.
7. Ask the code-reviewer agent to inspect the diff.
8. Report root cause, fix, verification, and any remaining uncertainty.
