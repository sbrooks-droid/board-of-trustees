# Board of Trustees — Flint Hill Design System Project

Recreation of **https://www.flinthill.org/board-of-trustees/** built on the shared
Apply & Engage design system (same `design.css` + site header as the other 2026 pages).
All copy and photos are from the live page; all styling is from the shared system.

## Run it

```bash
npm install
npm run dev        # → http://localhost:3105  (Vite auto-bumps if 3103/3104 are taken)
npm run build      # → dist/  (asset URLs prefixed with /home/board-of-trustees/)
```

## Where the design lives

- `src/design.css` — **the** stylesheet: shared tokens + `.fh-*` classes, site header /
  full-page menu CSS, and the page-specific `.bot-*` block appended at the bottom.
  Copied from `E:\financial-aid\src\design.css` (2026-11-17) — keep in sync with siblings.
- `src/components/Header.tsx` — full-page menu overlay, ported 1:1 from financial-aid.
- `src/App.tsx` — page content + data arrays (trustees, committees, emeriti, chairs).

## Page sections (top → bottom)

1. **Hero** — `.us-hero` Visit Campus treatment (navy field, 48%/52% split, circular
   left-edge clip on the photo right). Photo: `FH-26-MARKETING-D2-241.jpg`.
2. **The Board Chair** — Eric Hemmer statement + circular headshot (white field).
3. **Meet the Board of Trustees** — 22 trustee cards (mist field): circular photo,
   name, committees, parent class(es), employer. NAIS note under the title.
4. **Chairman Emeritus + Trustees Emeriti** (gray field).
5. **Board Chairs** — timeline row since 1990; current chair highlighted green.
6. **Board Committees** — navy-field accordion reusing the `.us-belong__*` machinery
   from design.css (first item open on load, same as financial-aid's accordion).

## Conventions (same as siblings)

- Reference remote images by URL (`https://www.flinthill.org/wp-content/uploads/...`);
  never download assets into the project. No third-party CDNs/proxies.
- Fonts: Typekit `pqv5hua` (brandon-grotesque) + Google Caveat fallback; cursive accent =
  Aurelly Signature Alt woff2 (loaded in design.css). The FONT LOCK at the bottom of
  design.css forces brandon-grotesque everywhere — don't remove it.
- Buttons are square-cornered, never rounded. Desktop breakpoint: **900px**.
- Verify visual changes with headless Chrome CDP screenshots before claiming success
  (scratchpad `ywm/fullshot.js` does full-page + lazy-image-wait captures;
  run with `NODE_PATH="C:/Users/JVC13/.lmstudio/scratchpads/7z/node_modules"`).

## Publish workflow (SFTP → MyWPEngine staging)

- **Live URL:** https://flinthillstg.wpenginepowered.com/home/board-of-trustees/
- **"publish" = build + SFTP upload** via `C:\Users\JVC13\.lmstudio\scratchpads\1be\sftp-upload-board-of-trustees.js`:
  - LOCAL: `E:/Flint Hill Website/Board-of-Trustees/dist` → REMOTE: `/home/board-of-trustees` (inside the home dir on the FTP)
  - Run with: `NODE_PATH="C:/Users/JVC13/.lmstudio/scratchpads/7z/node_modules" node "C:\Users\JVC13\.lmstudio\scratchpads\1be\sftp-upload-board-of-trustees.js"`
  - The script connects on `flinthillstg.sftp.wpengine.com:2222` (creds DPAPI-encrypted at
    `C:/Users/JVC13/.fh-sftp/cred`, decrypted at runtime), creates the remote folders, uploads
    every file in `dist/`, and prints a remote listing.
- **Production asset paths:** `vite.config.ts` sets `base: '/home/board-of-trustees/'` for
  production builds (dev uses relative). If the built `index.html` ever references `/assets/...`
  without the folder, that's the bug — check this first.
- **NEVER publish to SFTP unless the user explicitly says to** (e.g. "publish", "let's publish").
  Default: dev server only; wait for the go-ahead.
- After any SFTP publish, **Purge Cache in MyWPEngine** (user does this manually) or logged-out
  visitors see stale HTML pointing at old asset hashes.


## RULE — Unified hero height (cross-project, 2026-11-30)
**Standing rule (user-mandated): every project in this folder uses exactly ONE shared hero-section height at any given viewport.** Do not let a page's hero drift to its own height.

| Band | Height | Reference values |
|---|---|---|
| ≥1180px wide | `calc(clamp(3rem,7vh,5.5rem) + 40px + 1.12*clamp(2rem,3.8vw,3.4rem) + clamp(2rem,5vh,4rem) + 620px * min(calc((100vw - 112px)/1408px), max(calc(100vw/2400px), calc(100vh/1500px))) + 64px)` | **672px @1440×950 · 585px @1280×800** |
| 900–1179px wide | `clamp(460px, 62vh, 720px)` | **496px @1100×800 · 558px @1179×900** |
| <900px (mobile) | content-driven | — |

- The ≥1180 formula is the "FA treatment" full-bleed height (Apply & Engage composition + former header band). Find this project's block by searching `UNIFIED HERO HEIGHT (2026-11-30 rule)` in `src/design.css`.
- Projects with tall hero copy stacks (Lower/Middle/Upper School, Fine Arts schedule heroes) additionally tighten vertical rhythm inside the same 900–1179px media block so content always fits — keep both rules together when editing.
- Exceptions: `newfhhome` (the Homepage — excluded from cross-project rules by the user), `VirtualEvents-old` (legacy archive). financial-aid & student-success intentionally let the hero video overhang into the section below (`--us-overhang`) — that is design, not a height violation.
