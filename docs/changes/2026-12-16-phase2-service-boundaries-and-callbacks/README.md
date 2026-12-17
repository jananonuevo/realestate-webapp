# Phase 2 Refactor: Service Boundaries & Inline Callbacks

* **Date:** 2026-12-16
* **Category:** Change
* **Affected Modules:** `auth`, `projects`, `appointments`, `inquiries`, `dashboard`, `App`

## Summary

Completed the `useAuth.ts` destructuring cleanup and Phase 2 of the codebase standards refactor against `AGENTS.md` and `docs/ARCHITECTURE.md`:

1. Flattened nested `onAuthStateChange` destructuring in `useAuth.ts`.
2. Moved Supabase Storage image upload logic out of `ProjectForm.tsx` into `projects.service.ts` and `useProjects.ts`.
3. Moved `queryClient.invalidateQueries` and `toast` notifications out of `AppointmentsPage.tsx` into `useUpdateAppointmentStatus` in `useAppointments.ts`.
4. Extracted non-trivial inline callbacks in `ProjectForm.tsx`, `App.tsx`, `InquiriesPage.tsx`, `AdminDashboard.tsx`, and `AdminSidebar.tsx`.

## Context / Root Cause

Components were directly calling Supabase Storage (`ProjectForm`), managing React Query cache invalidation and toast feedback inline (`AppointmentsPage`), and using multi-line inline callbacks in JSX and hooks.

## Implementation Details

* **`useAuth` (`src/modules/auth/hooks/useAuth.ts`):** Flattened `const { data } = supabase.auth.onAuthStateChange(handleAuthStateChange)` and called `data.subscription.unsubscribe()`.
* **Project Image Uploads (`projects.service.ts`, `useProjects.ts`, `ProjectForm.tsx`):** Added `uploadProjectImages` in `projects.service.ts` and `useUploadProjectImages` in `useProjects.ts` so `ProjectForm.tsx` no longer imports `supabase` directly.
* **Appointment Status Updates (`useAppointments.ts`, `AppointmentsPage.tsx`):** Encapsulated `invalidateQueries` (for both `['admin-appointments']` and `['booked-dates']`) and toast notifications inside `useUpdateAppointmentStatus`.
* **Named Callbacks:** Extracted `handleRemoveImageClick` (`ProjectForm.tsx`), `handleMobileSignOutClick` / `handleMobileSignInClick` (`App.tsx`), `matchesSearch` / `handleUpdateInquiry` (`InquiriesPage.tsx`), `formatProjectAxisLabel` (`AdminDashboard.tsx`), and `getNavLinkClassName` (`AdminSidebar.tsx`).

## Files Changed

* `src/modules/auth/hooks/useAuth.ts`
* `src/modules/projects/services/projects.service.ts`
* `src/modules/projects/hooks/useProjects.ts`
* `src/modules/projects/components/ProjectForm.tsx`
* `src/modules/appointments/hooks/useAppointments.ts`
* `src/modules/appointments/pages/AppointmentsPage.tsx`
* `src/App.tsx`
* `src/modules/inquiries/pages/InquiriesPage.tsx`
* `src/modules/dashboard/pages/AdminDashboard.tsx`
* `src/modules/dashboard/components/AdminSidebar.tsx`

## Verification

* Attempted `npm run build` and `npm run lint`; see latest run results in assistant response.
