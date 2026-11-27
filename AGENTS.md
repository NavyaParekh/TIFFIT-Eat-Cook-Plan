# AGENTS.md — Tiffit

Tiffit is a working, installable PWA for campus students: pre-order high-protein meals for
pickup, get a 7-day eating plan, and follow hostel-friendly recipes. It also has kitchen
and admin screens. Read `README.md` first.

## Stack

Vite + React + TypeScript (strict) + Tailwind CSS v4 + React Router + Zustand +
vite-plugin-pwa. No backend: all data is persisted in localStorage through
`src/store/store.ts`.

## Commands

- `npm run dev` — dev server on http://localhost:5173
- `npm run build` — type-check + production build
- `npm test` — Vitest unit tests in `src/lib/lib.test.ts`

Run `npm run build` and `npm test` after every change. Both must pass.

## Rules

- All business settings live in `src/config.ts`. No magic numbers in components.
- Money is integer paise. Format only with `formatPaise`.
- All date logic goes through `src/lib/dates.ts` (Asia/Kolkata). Never use the device's
  local date for cut-off decisions.
- Components never touch localStorage or compute prices/stock themselves; they call
  store actions. Totals, stock checks and status changes are decided inside the store.
- Diet, allergen and equipment rules are strict. Any change to `src/lib/planner.ts` or
  `src/lib/diet.ts` must keep the 300-random-profile test passing.
- Never invent hygiene certificates, licence numbers, reviews, testimonials or nutrition
  facts. Hygiene details come from `kitchen` in the store; empty values stay hidden.
- Show `site.disclaimer` wherever a protein target or meal plan is displayed.
- Mobile first: check every screen at 390px wide; tap targets at least 44px.
- Zustand selectors must return primitives or existing object references (derive lists
  in the component), otherwise React re-renders forever.

## Next big task: shared backend

To make the app multi-user, keep the screens and replace the internals of
`src/store/store.ts` with Supabase (Postgres + Auth + Row Level Security):

1. Tables: profiles, meals, recipes, meal_availability (meal, date, slot, capacity,
   reserved), orders, order_items, weekly_plans, favourites, kitchen.
2. `placeOrders` becomes a database function that, in one transaction, checks the
   cut-off, locks availability rows, checks capacity, reads prices from `meals`, and
   inserts the orders.
3. RLS: students read/write only their own rows; kitchen and admin read all orders;
   only admin writes meals, capacity and kitchen details.
4. Real authentication replaces the email-only demo sign-in; roles come from the
   `profiles` table, never from the email address.
5. Online payment (Razorpay) needs a server function to create and verify payments.
