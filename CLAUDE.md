# StudyVault — Claude Code project guide

## Project snapshot
StudyVault is a React + Vite student learning platform. The repository currently declares React 19, React Router 7, Firebase 12, Chart.js, and Framer Motion. It uses JavaScript ES modules.

## Commands
- `npm run dev` — start the Vite development server.
- `npm run lint` — run ESLint.
- `npm run build` — create a production build.
- `npm run preview` — preview the production build.

There is currently no test script declared in package.json. Do not claim tests ran unless a test runner is added and executed.

## Working rules
1. Inspect the relevant files and existing patterns before changing code. Do not assume paths or architecture.
2. For non-trivial work, write a short plan before implementation and identify affected files.
3. Keep changes focused. Preserve existing UI, routes, Firebase behavior, and naming conventions unless the task requires changing them.
4. Never expose Firebase credentials, API keys, tokens, user data, or secrets. Never commit .env files or real credentials.
5. Validate user input and handle loading, empty, success, and error states where relevant.
6. Prefer accessible semantic HTML, keyboard-friendly interactions, responsive layouts, and clear error messages.
7. Do not add dependencies without explaining why they are needed.
8. Do not invent backend capabilities or claim a feature works without verifying the implementation.
9. Before finishing, run `npm run lint` and `npm run build` when dependencies are installed. Report any command that could not be run.
10. Summarize changed files, behavior, verification results, and remaining risks.

## Collaboration
Use the specialized agents in `.claude/agents/` for independent implementation, testing strategy, and review. Ask agents to inspect first; avoid having multiple agents edit the same files concurrently.
