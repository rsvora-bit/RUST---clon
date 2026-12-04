# Project Renaissance — interface and art direction

Status: implementation baseline, not a released redesign. Existing CSS is `src/ui/design-system.css`; preserve the existing `--tide-*` tokens and incrementally consolidate duplicate legacy styles.

## Identity: coastal industrial survival

Weathered steel, salt-stained concrete, cold sea air, warm copper utility markings. Original Tideland visual identity, no copied Rust assets or interface. Barlow Condensed for headings, Barlow for readable body/control text. Restrained square panels, high-contrast hierarchy, functional rather than decorative chrome.

| Role | Token | Color |
| --- | --- | --- |
| Background | --tide-ink | #091310 |
| Raised surface | --tide-surface-raised | #172521 |
| Primary text | --tide-text | #e8e7d8 |
| Secondary text | --tide-text-soft | #b7c1b2 |
| Navigation / focus | --tide-sea | #83b9b2 |
| Primary action / selection | --tide-copper | #d18b61 |
| Danger | --tide-danger | #df796c |
| Success | --tide-success | #9ab992 |

Spacing uses 4/8/12/16/24/32 px; minimum interactive target 40 px where practical. Color never solely signals an important gameplay state. Support keyboard focus, readable contrast and reduced motion. Keep Czech and English strings equivalent.

## Screen contracts

- **Main menu:** live island backdrop; clear primary Continue/New World actions, save selection, settings, change log; no extra GPU render pass just for UI. Preserve existing controls.
- **Loading:** actual engine/terrain/world/physics/systems/GPU progress; readable current stage, determinate progress and status, no fake progress or decorative delay. First pass uses existing markup and CSS, not a replacement loading architecture.
- **HUD:** small stable compass, selected hotbar slot, health/food/water/stamina and hazards; avoid covering the aiming area. Retain player-controlled HUD scale and opacity.
- **Inventory:** readable grid, equip slots, item quantities/durability, crafting queue and consistent selection; no changes to item storage, transfer semantics or inventory capacity through styling.
- **Settings/map:** consistent tokens, responsive panels, working keyboard/mouse actions, no hard-coded screen resolution.

## World art track

Audit actual materials and asset provenance before replacing them. Define surface families (soil/grass/sand/rock/wood/metal/concrete), PBR map channels and texel density. Use original/properly licensed sources; record license, author, source URL and derivative notes. Budget texture size/memory by graphics preset, retain instancing and LODs, compare actual matched seed/hardware screenshots and frame timings. Preserve terrain generation identity and collision proxies unless an explicit new revision is introduced.

## Acceptance

Test menu, loading, settings, inventory and real gameplay at 1280×720 and 1920×1080 plus small-window layout; verify reduced motion and keyboard focus. Inspect real screenshots rather than labeling mockups as gameplay. No release without successful typecheck, unit tests, browser QA and explicit save compatibility. Software WebGL CI is a functional check, not a hardware performance benchmark.
