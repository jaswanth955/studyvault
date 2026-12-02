# Claude Code workflow — StudyVault

This repository includes a starter Claude Code environment for structured, reviewable AI-assisted development.

## Included
- `CLAUDE.md`: project context, coding rules, and verification expectations.
- `.claude/agents/frontend-developer.md`: focused React implementation agent.
- `.claude/agents/test-engineer.md`: verification and regression-testing agent.
- `.claude/agents/code-reviewer.md`: independent quality and security review agent.
- `.claude/skills/feature-implementation/SKILL.md`: repeatable feature workflow.
- `.claude/skills/bug-investigation/SKILL.md`: repeatable debugging workflow.
- `.claude/settings.json` and `.claude/hooks/verify.js`: Stop hook that runs lint and production build when dependencies are installed.
- `.mcp.json`: optional GitHub MCP server configuration using Docker.

## Setup
1. Install project dependencies: `npm install`.
2. Install and open Claude Code from the repository root.
3. Review `CLAUDE.md` and confirm the project instructions match the current codebase.
4. For GitHub MCP, install Docker Desktop, create a GitHub token with only the repository permissions you need, and set `GITHUB_PERSONAL_ACCESS_TOKEN` in your local environment. Never put the token in this repository.
5. Restart Claude Code and approve the GitHub MCP server when prompted. If you do not need GitHub MCP, leave it unconfigured or remove the optional `.mcp.json`.

## Example task
"Use Plan Mode. Inspect the current dashboard implementation, propose a plan to add a notes search filter, then implement it. Delegate the implementation review to the code-reviewer agent and ask the test-engineer agent for regression checks. Do not modify unrelated files. Run lint and build and report exact results."

## Evidence checklist
For a truthful walkthrough, record:
1. Claude Code loading the StudyVault project instructions.
2. A feature task being planned before edits.
3. The frontend-developer, test-engineer, and code-reviewer agents being invoked.
4. GitHub MCP connected and a read-only repository operation performed.
5. The Stop hook running lint/build and displaying actual results.

This setup is a starting point, not proof that every integration has been connected or executed. Capture a real run before describing it as a working autonomous workflow.
