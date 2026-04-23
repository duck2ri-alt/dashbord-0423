# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server at http://localhost:5173
npm run build     # Production build
npm run preview   # Preview production build
```

## Architecture

Single-page React (Vite) app that manages embargo requests against a Supabase Postgres backend. No routing — one page, modals for detail interactions.

**Data flow:** All CRUD goes through `src/lib/supabase.js` (thin wrapper over `@supabase/supabase-js`). State lives entirely in `App.jsx`; child components receive data and callbacks as props. Filtering is client-side — the app fetches all rows once on mount and filters in `useMemo`.

**State shape in `App.jsx`:**
- `requests` — full unfiltered array, sorted by `embargo_at` asc
- `dateFilter / statusFilter / tagFilter` — drive `filteredRequests` (memoized)
- `modalOpen + editingRequest` — null editingRequest = create mode, populated = edit mode
- Optimistic updates for status and pdf_sent changes; rolls back with a refetch on error

**Supabase table:** `embargo_requests` — single table, RLS disabled. `status` is constrained to `requested | in_progress | completed`. `updated_at` is auto-updated via a Postgres trigger.

**Environment:** Supabase credentials are in `.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

**Styling:** Tailwind CSS with a dark theme (`bg-gray-950` page, `bg-gray-900` cards, `border-gray-800` borders, `indigo-600` primary accent). Status color mapping: slate = requested, blue = in_progress, emerald = completed.
