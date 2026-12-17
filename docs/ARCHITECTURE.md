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

* Supabase for authentication and backend services (`src/shared/lib/supabase`)
* Google Calendar API integration
* Recharts for charts and analytics visualizations

---

# Forms

* React Hook Form
* Zod validation
* Radix Dialog for modal forms
* Toast notifications (`react-hot-toast`) for user feedback

---

# Folder Structure

## Modular Structure

Feature code lives under `src/modules/<feature>/`. Each module should contain only the folders it needs from:

* `components/`
* `hooks/`
* `layouts/`
* `pages/`
* `services/`
* `types/`
* `utils/`

Current modules:

```text
src/
├── modules/
│   ├── appointments/
│   ├── auth/
│   ├── contact/
│   ├── dashboard/
│   ├── email-blasts/
│   ├── home/
│   ├── inquiries/
│   └── projects/
└── shared/
    ├── lib/
    └── ui/
```

---

# Shared Kernel Pattern

Reusable and cross-module logic belongs in `src/shared/`.

Examples:

* `src/shared/ui/` — Shared UI components (`GlobalLoader`, `ConfirmationDialog`, etc.)
* `src/shared/lib/` — Shared clients and utilities (e.g., Supabase client)
* Shared hooks, schemas, and types when used across multiple modules

Extract shared logic only when it is genuinely reusable across modules; avoid premature abstraction.

---

# Services

* API calls and external integrations belong in `services/`
* Avoid placing fetch logic directly inside UI components
