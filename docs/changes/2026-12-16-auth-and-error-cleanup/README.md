# Phase 1 Refactor: Auth Hook Reuse & Shared Error Utility

* **Date:** 2026-12-16
* **Category:** Change
* **Affected Modules:** `auth`, `dashboard`, `projects`, `inquiries`, `contact`, `shared`

## Summary

Completed Phase 1 of the codebase standards cleanup against `AGENTS.md` and `docs/ARCHITECTURE.md`:

1. Extracted non-trivial inline callbacks in `useAuth` into named functions.
2. Replaced direct `supabase.auth` calls in `ProtectedRoute` and `AdminSidebar` with `useAuth`.
3. Extracted the duplicated `getErrorMessage` helper into `src/shared/lib/error.ts` and updated all callers to import it.

## Context / Root Cause

An audit of `src/` against `AGENTS.md` and `docs/ARCHITECTURE.md` identified:

* Non-trivial inline callbacks inside `useAuth`'s `useEffect` (`getSession().then(...)` and `onAuthStateChange(...)`).
* Direct `supabase.auth` calls inside UI components (`ProtectedRoute` and `AdminSidebar`) bypassing the `auth` module's `useAuth` hook.
* Six identical copies of `getErrorMessage` duplicated across hooks and components.

## Implementation Details

* **`useAuth` (`src/modules/auth/hooks/useAuth.ts`):** Extracted `handleInitialSession` and `handleAuthStateChange` as named functions inside `useEffect` for clearer setup/teardown readability.
* **`ProtectedRoute` (`src/modules/auth/components/ProtectedRoute.tsx`):** Replaced local `useState`/`useEffect` and direct `supabase.auth` subscription with `useAuth()`.
* **`AdminSidebar` (`src/modules/dashboard/components/AdminSidebar.tsx`):** Replaced `supabase.auth.signOut()` with `useAuth().signOut()`, which also provides consistent error handling and toast feedback.
* **Shared Error Helper (`src/shared/lib/error.ts`):** Added `getErrorMessage(error: unknown): string` under `src/shared/lib/` and removed the local duplicates across modules.

## Files Changed

* **Created:** `src/shared/lib/error.ts` — Shared `getErrorMessage` utility.
* **Modified:** `src/modules/auth/hooks/useAuth.ts` — Extracted named callbacks and imported shared `getErrorMessage`.
* **Modified:** `src/modules/auth/components/ProtectedRoute.tsx` — Switched to `useAuth()`.
* **Modified:** `src/modules/dashboard/components/AdminSidebar.tsx` — Switched logout to `useAuth().signOut()`.
* **Modified:** `src/modules/projects/hooks/useProjects.ts` — Imported shared `getErrorMessage`.
* **Modified:** `src/modules/inquiries/hooks/useInquiries.ts` — Imported shared `getErrorMessage`.
* **Modified:** `src/modules/contact/hooks/useLocations.ts` — Imported shared `getErrorMessage`.
* **Modified:** `src/modules/dashboard/hooks/useDashboard.ts` — Imported shared `getErrorMessage`.
* **Modified:** `src/modules/projects/components/ProjectForm.tsx` — Imported shared `getErrorMessage`.

## Verification

* Attempted `npm run build` and `npm run lint`; both failed to execute because the terminal sandbox server returned `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`. Run `npm run build && npm run lint` locally to verify types and linting.
