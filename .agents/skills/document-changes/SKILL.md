---
name: document-changes
description: >-
  Use this skill whenever the user asks to change, fix, or develop something in
  the codebase. Ensures every feature, bug fix, or code change is documented in
  its own dedicated folder inside docs/.
---

# Document Changes

Every time you implement a feature, fix a bug, or make a code change for the user, document the work inside `docs/` in its own dedicated folder.

## Folder Organization

Place each documented task in its own folder under `docs/` using the category that best matches the request:

* **New feature / development**: `docs/features/<YYYY-MM-DD>-<slug>/`
* **Bug fix**: `docs/fixes/<YYYY-MM-DD>-<slug>/`
* **General change / refactor**: `docs/changes/<YYYY-MM-DD>-<slug>/`

Rules for naming:
* Use today's date in `YYYY-MM-DD` format.
* Use a short, descriptive `kebab-case` `<slug>` (e.g., `2026-12-15-appointment-filter`).
* If continuing or updating an existing documented item, update its existing folder instead of creating a duplicate.

## Documentation Contents

Create a `README.md` inside the task's folder. Keep it concise, accurate, and aligned with the project's educational focus in `AGENTS.md`. Include:

1. **Title & Metadata**: Date, category (`Feature` | `Fix` | `Change`), and affected module(s).
2. **Summary**: What was requested and what was accomplished.
3. **Context / Root Cause**: Why the change was needed (for fixes, state the root cause).
4. **Implementation Details**: Key architectural decisions, patterns used, and tradeoffs made.
5. **Files Changed**: List of created, modified, or deleted files with brief notes on each.
6. **Verification**: Commands run (e.g., `npm run build`, `npm run lint`) and observed results.

Add supporting files (e.g., diagrams or migration notes) inside the same folder only when they add clear value.

## Workflow

1. Implement and verify the requested change (including `npm run build` and `npm run lint` as required by `AGENTS.md`).
2. Create the documentation folder and `README.md` under `docs/`.
3. Mention the created documentation path in your final response to the user.
