# Making an Angular orders table work on phones

Portfolio demo, not a client project. An Angular 22 orders screen that breaks on phones, and the fixed version next to it.

**Live demo:** https://angular-mobile-table-fix-demo.vercel.app

## What was broken and how it was fixed

| # | Bug (Before) | Impact | Fix (After) |
|---|---|---|---|
| 1 | Table fixed at 900px | On a 375px phone the page scrolls 557px sideways | Under 640px each row becomes a card, using the column names as labels (CSS only) |
| 2 | Toolbar with fixed widths | "Export CSV" and "New order" end up off screen | Toolbar wraps; the search box takes the full width on phones |
| 3 | Long emails can't wrap | One long address widens the whole table | `overflow-wrap: anywhere` on the email column |
| 4 | 13px search input | iOS Safari zooms the whole page when you tap it | 16px input |
| 5 | 20×20px action buttons, no label | Hard to tap, announced only as "More" | 44×44px targets, labelled per order ("More actions for order A-1042") |

Also added: an accessible name for the search box, an empty state, and `OnPush` change detection with signals.

## Measured in Chromium

| | 375px wide, Before | 375px wide, After | 1280px wide, After |
|---|---|---|---|
| Sideways overflow | 557px | 0px | 0px |
| Controls off screen | 8 | 0 | 0 |
| Controls under 44px | 8 | 0 | 0 |

## Run it

```bash
npm install
npm start                    # http://localhost:4200
npx ng test --watch=false    # Vitest
npm run build
```

## Stack

Angular 22 (standalone components, signals, zoneless), Vitest. No UI library: the fix is plain CSS.
