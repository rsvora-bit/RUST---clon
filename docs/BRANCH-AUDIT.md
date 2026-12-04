# Branch audit — 2026-12-04

Production main is pinned to 52a2bbcb49cd0a8bfdf1785637f525fd1b583e22 (v0.14.1). At audit start there were 26 branches. No branch or release tag was deleted. An ancestry check is not evidence that a branch has no external references, open PRs, or unpushed local work.

## Fully incorporated: candidates for cleanup after checking references

All of these were 0 commits ahead of main at the audit.

| Branch | Behind main |
| --- | ---: |
| codex/combat-endgame-next | 418 |
| codex/environment-assets-v0.12 | 87 |
| codex/graphics-overhaul-v080 | 611 |
| codex/maintenance-version-browser-qa | 613 |
| codex/ui-icons-v0.11 | 145 |
| codex/v0.13-gameplay-polish | 72 |
| codex/v0.14-fidelity-followup | 1 |
| codex/v0.14-visual-fidelity | 14 |
| codex/world-revision-6 | 153 |
| feature/environment-overhaul-v060 | 619 |
| feature/gathering-overhaul-v050 | 626 |
| feature/movement-viewmodel-v040 | 631 |

## Incorporated in development only

`codex/v0.14.2-water-weather` (tip f9b863610b967952599102fd14c56c2774a7853b) had 109 commits not in main. PR #19 merged it into dev/v0.15.0-foundation with merge commit 8bb9d8132f51e3e2723cdec24f88c18335ff98e0. Post-merge comparison confirmed zero commits ahead of development. Retain the source branch until the integrated release is validated and published. Preserve all tags and binary assets.

## Diverged: do not delete

| Branch | Ahead of main | Behind main |
| --- | ---: | ---: |
| archive/pre-tideland | 2 | 658 |
| feature/hud-overhaul-v024 | 8 | 650 |
| feature/loading-tree-v023 | 3 | 652 |
| feature/menu-saves-settings-v070 | 4 | 618 |
| feature/menu-settings-i18n-v030 | 8 | 649 |
| feature/v074-world-variety | 6 | 607 |
| feature/v075-world-shape-ui | 4 | 604 |
| fix/v071-ui-settings-vegetation | 4 | 616 |
| fix/v072-settings-telemetry | 4 | 615 |
| fix/v073-small-polish | 10 | 610 |
| fix/v076-loot-tree-interactions | 5 | 603 |

The archive is intentional. Old feature/fix versions may have been squash-merged or superseded; unique ancestry alone does not establish missing functionality. Inspect their patches, matching release tags and current implementations before considering archival. Never merge outdated branches wholesale into the new baseline.

## Active branches

- main: production and published builds only.
- dev/v0.15.0-foundation: integration and development, Draft PR #18.
- Future feature/fix branches: short-lived, scoped, reviewed and tested.
- No branch deletion capability was used; no cleanup mutation performed.
