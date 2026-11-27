# Tiffit

Protein-packed tiffin for campus life. An installable web app (PWA) where students living
away from home can:

- **Order** high-protein meals in advance and collect them on campus with a code / QR
- **Plan** a 7-day eating schedule built from their weight, goal, diet, budget and cooking setup
- **Cook** simple no-cook, kettle and one-pan recipes with cost and protein per serving

Plus a **Kitchen** screen (prep counts, pack and hand over) and an **Admin** panel
(dashboard, orders + CSV export, menu prices, daily capacity, hygiene details).

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173 . To open it on your phone, connect the phone to the same
Wi-Fi and use the "Network" address the terminal prints.

To try the **installable, offline-ready** version (this is what gets deployed):

```bash
npm start
```

Open http://localhost:4173 and use the browser's "Install app" / "Add to Home screen".

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload |
| `npm start` | Production build + local preview (PWA and offline work here) |
| `npm run build` | Type-check and build into `dist/` |
| `npm test` | Unit tests for protein target, cut-off, diet rules and the planner |

## Demo accounts

On the sign-in screen tap **Student**, **Kitchen** or **Admin**. Or enter any name and
email to go through the profile wizard as a new student.

## Put it online

**Vercel** — import the folder or repository at vercel.com. It detects Vite on its own
(build `npm run build`, output `dist`). `vercel.json` makes page refreshes work.

**Netlify** — import at netlify.com, or drag the `dist/` folder onto the dashboard after
`npm run build`. `netlify.toml` already holds the settings.

No environment variables are needed.

## Important: what this version is and is not

All data (accounts, orders, plans, menu edits) is saved **in the browser on each device**.
That makes it run anywhere with zero setup and work fully offline, but it also means:

- An order placed on one phone does **not** appear on the kitchen's device. Kitchen and
  admin screens only show orders made in the same browser.
- Sign-in is by email only, with no password. Anyone can use the demo admin account.
- Payment is "pay at pickup". There is no online payment.

So this is a complete, working product demo, not yet a live multi-user service. To go
live you need a shared backend (see "Going multi-user" below).

## Before you show it to real students

- **Nutrition figures and prices are placeholders.** Replace them in `src/data/seed.ts`
  (or in Admin → Meals) with your kitchen's real values.
- **Hygiene page.** The checklist and the statements on `src/pages/Hygiene.tsx` are
  promises to students. Edit them to match what your kitchen really does. The licence
  number and audit date stay hidden until you enter real ones in Admin → Kitchen.
- A food business in India needs an FSSAI licence or registration. Confirm the
  requirements with your consultant before selling.

## Look and motion

The home page and the menu carry a looping curved reel of dishes
(`src/components/CurveReel.tsx`): it drifts by itself, slows when you point at a card,
lifts that card forward, and can be dragged or swiped. With the device's "reduce motion"
setting on, it becomes a plain swipeable row.

The homepage begins with a scroll-driven, rotating photographic bowl that changes
between berry oats, chickpea salad and pesto pasta. Use the three buttons to select
a scene, or skip straight to the campus menu. Reduced-motion mode keeps it static.

The menu is fully vegetarian, with 11 distinct dish photographs bundled in
`public/food`. `src/lib/photos.ts` explicitly maps every dish to its image; no random
fallback images are used. Italian, oat/fruit bowl and plant-protein filters are included.
All 14 hostel recipes include real food photographs. Photographs are serving suggestions; garnishes and sides can differ from the listed recipe.
See `PHOTO-CREDITS.txt` for sources. All nutrition figures are demo estimates.

Existing version-1 browser data migrates automatically: the old catalogue, carts,
plans and favourites are replaced; accounts and historical orders remain.

## Where things are

```
src/config.ts          Brand name, cut-off hour, default capacity, protein multipliers
src/data/seed.ts       Meals, recipes, pickup points, pickup windows, hygiene checklist
src/store/store.ts     THE DATA LAYER — every read and write goes through here
src/lib/               Pure logic with unit tests: protein, dates/cut-off, diet, planner, money
src/pages/             One file per screen
src/components/        Shared UI, navigation shell, profile form
public/                Icons and hosting redirects
```

To rename the app, change `name` in `src/config.ts`, the `manifest` block in
`vite.config.ts`, and the `<title>` in `index.html`.

## How the rules work

- **Cut-off:** a meal for a date can be ordered or cancelled until 9 PM India time the
  day before, whatever time zone the device is in.
- **Capacity:** 40 portions per meal per slot per day by default; change per date in
  Admin → Capacity. Stock is checked again when the order is placed.
- **Prices:** an order stores the price at the moment it was placed; totals are computed
  from the menu, never from the cart.
- **One order = one pickup:** a cart covering several dates or slots becomes one order
  (with its own code) per date and slot.
- **Protein target:** weight × 1.2 g/kg (stay healthy) or 1.6 g/kg (build muscle / lose
  fat), +0.2 if training most days, capped at 2.2, rounded to 5 g.
- **Planner:** rule-based and deterministic. Diet, allergen and equipment rules are
  strict; it aims for ±10% of the target inside the daily budget and flags any day it
  cannot reach instead of breaking the budget.

## Going multi-user

`src/store/store.ts` is the only file that knows where data lives. Replace the bodies of
its actions (`signIn`, `placeOrders`, `cancelOrder`, `setOrderStatus`, `savePlan`,
`updateMeal`, `setCapacity`, …) with calls to a backend such as Supabase, moving the
capacity check and price lookup in `placeOrders` into a database transaction. The screens
do not need to change. `AGENTS.md` describes this for an AI coding agent.
