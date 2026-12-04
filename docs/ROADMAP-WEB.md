# Tideland — Web development roadmap

Decision (2026-12-04): continue the existing browser game on TypeScript, Three.js, Rapier and Vite. No engine migration. Preserve the playable v0.14.1 release, original visual identity and historical world/save compatibility.

## v0.15.0 — Foundation Overhaul
- [x] Establish a dedicated development branch from main.
- [x] Inspect GameApp, GameSimulation, save storage, core state, terrain and CI.
- [x] Protect normal saves from the unload bypass during Testing Mode and world loading.
- [x] Add browser regression coverage using an existing normal save slot.
- [x] Integrate the complete unreleased v0.14.2 branch (109 commits) with a history-preserving merge into the development branch, PR #19; verify both unload fix and browser QA survived.
- [x] Defer save-slot replacement until successful world creation; preserve old data on validation/storage failure; block save writes and slot management during world loading.
- [x] Add atomic replacement unit coverage and safe-overwrite browser scenarios (execution pending).
- [x] Enable CI on `dev/**` pushes without enabling Pages deployment; run syntax check, unit suite and build.
- [x] Audit branch history; no branches deleted. See BRANCH-AUDIT.md.
- [ ] Run npm ci, npm test, npm run build and browser QA against the candidate; record results.
- [ ] Audit failed world transitions, resource disposal and simulation/render boundaries.
- [ ] Extract narrowly scoped lifecycle responsibilities from GameApp only with regression coverage.
- [ ] Record baseline FPS, p95 frame time, draw calls, triangles and startup time for matched seed/quality/hardware.
- [ ] Confirm old save layouts and five slots remain intact before releasing.

Acceptance: manual, autosave and unload paths respect session save locks; normal saves still work; no save schema change; existing unit suite and build pass; browser QA passes; main/Pages remain unchanged until review.

## v0.16.0 — Player & Interaction
Prioritize moment-to-moment feel: input latency, reliable movement/camera, viewmodel wall clearance, item-specific animations, gathering feedback, spatial sound and readable HUD. Keep existing controls and provide configurable effects. Test on Windows and macOS.

## v0.17.0 — Building & Base Progression
Extend snapping and support rules, triangle foundations, stairs and half walls incrementally; preserve old structures. Expand Homestead authorization and upkeep with clear costs. Add tests for collision, sockets, removal, repair and save/reload.

## v0.18.0 — Exploration & Economy
Make the first 30 minutes meaningful: starter shore, useful loot, workbench research, recycler, risk/reward at POIs. Add distinct routes and loot tiers before expanding map size. Tune food, water and resource pacing using playtests.

## v0.19.0 — World & Art
Improve terrain material transitions, forests, industrial landmarks, light, water and weather within measured frame budgets. Use original/licensed assets only. Preserve world generation identities; opt-in new generation for layout changes.

## v0.20.0 — Combat & AI
Improve scavenger behavior, wildlife, animations, damage feedback, base defense and progression. Keep combat data-driven and deterministic where practical.

## Network prototype (parallel architecture track, not a release promise)
Single-player remains fully playable. Establish a transport-independent command/state boundary before networking. Prototype two clients and a server-authoritative simulation; server owns inventories, crafting, damage, structures and persistence. Use interpolation, bounded tick rates, input validation and interest management. Keep server secrets/admin actions separate from browser diagnostics. Expand player counts only after measurement.

## Release policy
Each patch: scoped feature, regression tests, production build, browser smoke, changelog, explicit save compatibility and performance comparison. No unreviewed deployment to main. Do not equate archived benchmark results with new measurements. Prefer one polished gameplay loop over many incomplete systems.
