---
name: feature-implementation
description: Plan and implement a StudyVault feature with scoped changes, verification, and a review handoff.
---

# Feature implementation workflow

1. Clarify the expected user behavior and acceptance criteria. Ask only for genuinely missing requirements.
2. Inspect relevant routes, components, styles, Firebase usage, and package scripts.
3. Produce a short plan: files likely to change, implementation steps, risks, and verification.
4. Implement the smallest coherent change. Preserve established project patterns.
5. Check edge cases: unauthenticated user, missing/invalid data, loading, empty results, failures, and narrow screens where applicable.
6. Run `npm run lint` and `npm run build`. Use the existing test runner only if one is present.
7. Request a code-review pass using the code-reviewer agent.
8. Summarize behavior, changed files, checks run, results, and unresolved risks.

Do not claim that a feature is deployed or verified in production unless that was actually checked.
