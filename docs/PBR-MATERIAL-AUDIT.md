# Renaissance — material audit and PBR migration plan

## Current implementation (checkpoint 05)

The current game already has procedural PBR components; a blanket replacement is not justified.

| Surface | Existing implementation | Next experiment |
| --- | --- | --- |
| Grass, dry soil, sand, rock, dirt, mud, snow | 512px procedural CanvasTexture albedo, terrain shader blend, shared 256px detail normal, shader roughness and wetness | One deterministic tileable rock/soil material study; compare in actual terrain |
| Rock objects | 128px normal/roughness maps, 512px procedural color, wetness and world-space details | Evaluate authored normal/roughness maps without changing collision or generation |
| Bark and wood | 512px bark color, 128px wood normal/roughness | Preserve grain direction and weather response; compare wood building material |
| Metal | 128px procedural color/normal/roughness, surface-family materials | Separate oxidized, painted and exposed metal; preserve source metalness |
| Fabric | 128px procedural color/normal/roughness | Retain until first-person character and equipment art pass |
| Foliage | 256px procedural alpha/color textures, instanced wind/wetness | Improve leaf silhouettes and mip behavior before raising resolution |

Sources: src/world/materials.ts and src/rendering/materials.ts. Existing GLB assets and LODs are preserved. No new texture assets or shader changes are introduced by this checkpoint.

## Texture contracts

- Color/albedo maps use sRGB; roughness, metallic, AO and tangent-space normals use linear data (NoColorSpace). Normal convention is OpenGL +Y.
- Original procedural generation or properly licensed assets only. Record author, license, source and modifications per set. No extracted Rust assets.
- Start at 512 or 1024 px for shared tiling material sets; validate seams, mipmaps, repetition and believable material scale. Do not assign unique 2K textures to each object.
- A 1024² RGBA8 map with full mip chain takes about 5.33 MiB uncompressed on GPU; three such maps take about 16 MiB. Measure actual texture formats, counts, residency and disposal. Consider compressed KTX2 only after compatibility and loader testing.
- Preserve old world/save layouts, collision proxies, instance counts, LODs and weather uniforms. Opt-in new generation only for layout changes.
- Prototype behind an isolated reversible material path. Compare identical seed/camera/time/weather/preset on hardware, inspect real screenshots and capture frame times, draw calls, triangles and texture memory. Software WebGL CI is functional QA, not performance evidence.

## Order
1. Establish matched baseline and screenshots.
2. Rock and soil pilot, with tests for color space, wrapping, determinism and disposal.
3. Grass/sand terrain blending; wood, metal and concrete for buildings and landmarks.
4. Lighting/shadows/color grading and wet-weather integration.
5. Review performance budgets on the user's actual Windows and macOS hardware before release.

## Checkpoint 06 pilot — implemented, not yet visually validated

- Original deterministic periodic mineral/soil generator in src/world/mineralMaps.ts. No external images or assets; procedural project-authored material data.
- Revision 6 terrain replaces existing 512px rock, dirt and mud albedo maps; world-space stones replace existing 512px rock albedo and 128px roughness. Legacy surfaces retain their existing code path.
- Generated normals are tested but are not yet bound to the terrain shader; existing terrain detail normal and stone derivative-based world-space relief remain. The rock roughness uses existing UV sampling, not a new triplanar roughness pass.
- Existing texture count, dimensions, geometry, LODs, collider proxies, wetness uniforms and save format are unchanged. Mipmaps are enabled for the new textures. CPU startup cost, GPU residency and actual FPS need measurement.
- Five unit regression cases cover periodicity, determinism, map encoding, texture metadata/disposal and invalid dimensions.
- Browser screenshot review of checkpoint 04 showed simplistic materials and short-window footer clipping; the compact menu now has a short-height layout. The storm HUD test retains the >20% threshold and uses a longer wall-clock timeout for SwiftShader. This is a hypothesis, not proof of a fixed gameplay bug.
- Before approving the pilot: validate build/browser QA, capture matching rock/soil views and compare hardware frame timings. Revert the pilot independently if visual quality or measured costs regress.
