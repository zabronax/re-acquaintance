# Local Lighthouse (lab performance)

Headless **lab** runs only — not runtime analytics. Reports are written to `.lighthouseci/` (gitignored).

## Prerequisites

- Run inside the repo Nix shell: `nix develop --command …`
- Chrome/Chromium available on the host (Lighthouse uses a local install)

## Commands

| Script                             | Behavior                                                                                                   |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `pnpm run perf:lighthouse`         | `svelte-kit sync`, start `build && preview`, collect performance audits, write reports to `.lighthouseci/` |
| `pnpm run perf:lighthouse:preview` | Same, against an **already running** preview on port 4173 (`LHCI_SKIP_SERVER_START=1`)                     |
| `pnpm run perf:lighthouse:assert`  | Run LHCI assertions on the last collect (placeholder warn-only floor until budgets exist)                  |

URLs come from `visitablePagePaths` (static routes plus expanded catalogue slugs; same list as WCAG).

**404 / error fallback** is intentionally omitted: Lighthouse treats non-2xx document responses as a failed navigation (`ERRORED_DOCUMENT_REQUEST`). Use Playwright compliance tests or a future DIY perf snapshot for `+error` surfaces.

## Output

After a run, open the HTML reports under `.lighthouseci/` (paths are printed in the CLI summary).

## Next steps (not wired yet)

- Budget / histogram assertions on selected audits (e.g. total byte weight, server response time)
- Optional sitespeed.io collector for complementary byte/request snapshots
