# Project Purpose

This project is both production-oriented and a learning experience.

Prioritize:

* readability
* maintainability
* educational implementations

Avoid overly clever abstractions unless they provide clear benefits.

---

# Development Philosophy

* Prefer incremental changes over massive rewrites
* Preserve existing functionality unless intentionally changing behavior
* Keep implementations understandable
* Explain important architectural decisions briefly

---

# Coding Preferences

* Use TypeScript strictly
* Avoid `any` unless absolutely necessary
* Prefer explicit and readable code
* Avoid overly compact one-liners
* Split complex logic into helper functions when appropriate
* Extract non-trivial inline callbacks into named functions

---

# React Guidelines

* Use functional components
* Keep components focused on a single responsibility
* Keep business logic outside presentation components when possible
* Prefer composition over deeply nested conditional logic

---

# Project Structure

Project architecture and reference documentation live in `docs/`:

* `docs/ARCHITECTURE.md` — Tech stack, folder structure (`src/modules/<feature>/`, `src/shared/`), and module boundaries

---

# Commands

* `npm run dev` — Start Vite dev server
* `npm run build` — Typecheck (`tsc -b`) and build
* `npm run lint` — Run ESLint

---

# AI Assistant Rules

When implementing features:

1. Always give an implementation plan before executing needed changes
2. Do not rewrite unrelated code
3. Avoid introducing unnecessary dependencies
4. Explain tradeoffs briefly when relevant
5. Keep changes scoped to the requested task
6. Prefer maintainable implementations over clever ones

When debugging:

1. Explain root cause first
2. Then propose the fix
3. Keep fixes minimal unless refactoring is justified

After code changes:

1. Run `npm run build` and `npm run lint` to verify there are no type or lint errors

---

# Learning Preference

Assume the developer wants to understand the code.

When appropriate:

* explain why a pattern is used
* mention cleaner alternatives
* point out potential pitfalls
* avoid hiding complexity unnecessarily

---

# Output Preferences

* Be concise unless detailed explanation is requested
* Prefer focused diffs over large rewrites
* Avoid generating unnecessary files
