# Architecture Overview

## Frontend

* React 19
* TypeScript
* Tailwind CSS

---

# State Management

* TanStack React Query for server state and caching
* Prefer local component state whenever possible
* Avoid unnecessary global state

---

# APIs & Integrations

* Google Calendar API integration
* Recharts for charts and analytics visualizations

---

# Forms

* React Hook Form
* Zod validation
* Radix Dialog for modal forms
* Toast notifications for user feedback

---

# Folder Structure

## Modular Structure

Each module should contain its own:

* `components/`
* `hooks/`
* `pages/`
* `services/`
* `types/`
* `utils/`

Example:

modules/
modules/attendance/
modules/components/
modules/hooks/
modules/pages/
modules/services/
modules/types/
modules/utils/

---

# Shared Kernel Pattern

Reusable and cross-module logic belongs in shared directories.

Examples:

* shared components
* shared hooks
* shared utilities
* shared services
* shared schemas/types

Avoid duplicating reusable logic across modules.

---

# Coding Conventions

## Readability

* Prefer readable and maintainable code over compact code
* Avoid overly complex one-liners
* Split complex logic into helper functions when appropriate
* Use descriptive variable and function names

---

# Reusability

* Design modules with reusability in mind
* Extract shared logic only when it is genuinely reusable
* Avoid premature abstraction

---

# Debugging

* Use meaningful console logs during development when debugging
* Remove unnecessary console logs before production

---

# Components

* Prefer functional React components
* Keep components focused on a single responsibility
* Extract large UI sections into smaller components when appropriate

---

# TypeScript

* Avoid using `any` unless absolutely necessary
* Reuse shared types when possible
* Keep schemas and types close to their module unless shared globally

---

# Services

* API calls and external integrations belong in `services/`
* Avoid placing fetch logic directly inside UI components

---

# AI-Assisted Development Rules

When using AI tools:

* Prefer incremental changes over massive rewrites
* Preserve existing functionality unless intentionally changing behavior
* Explain important architectural decisions briefly
* Prioritize understandable implementations over overly clever abstractions

---

# Learning Goal

This project is intended to be a learning experience.

Prefer:

* explicit code
* understandable abstractions
* maintainable structure

Avoid:

* premature optimization
* unnecessary complexity
* overengineering
