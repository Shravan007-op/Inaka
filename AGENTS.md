# AGENTS.md — Endless Japan Drive

## Project Summary
**Endless Japan Drive** is a browser-based, endless, goal-less 3D driving prototype through a procedurally generated Japanese countryside—curving mountain roads, cedar and cherry/maple groves, sleepy village houses, stone lanterns, and vermilion torii shrines—scored by the player's own local music files mixed with synthesized ambient nature and engine audio. It runs as a single self-contained `index.html` using vanilla JavaScript and Three.js via CDN import map (zero build step required to open directly in a browser), designed so its banner-delimited sections can be split cleanly into a multi-file Vite project later.

## Tech Stack
- **3D Renderer:** Three.js `r170` loaded as ES modules via `<script type="importmap">` pointing at `https://unpkg.com/three@0.170.0/` (`three` + `three/addons/`).
- **Add-ons in use:** `GLTFLoader`, `DRACOLoader` (ready on demand; decoder path set to Google `gstatic.com` Draco `1.5.7`), `EffectComposer`, `RenderPass`, `UnrealBloomPass`, `ShaderPass`, `OutputPass`, `Sky`, `RoomEnvironment`, `BufferGeometryUtils` (`mergeGeometries`).
- **Language / Runtime:** Plain vanilla JavaScript inside one `<script type="module">` in `/index.html` (no React, no TypeScript in the game itself, zero runtime npm dependencies).
- **Dev / Hosting wrapper:** Minimal Vite dev/build config (`vite.config.ts`) that serves `/index.html` verbatim in dev and copies it + `/public/` untouched to `dist/` on build.
- **Audio:** Native Web Audio API (no external audio files or backend required).
- **Hero Vehicle Asset:** `/public/assets/aistudio/defender.glb` (self-contained GLB, `20.85 MB` after texture optimization, embedded PBR textures with `KHR_materials_clearcoat` and `KHR_texture_transform`). Credit: *"Land Rover Range Rover Defender by ROH3D, via Sketchfab"*.

## Implemented & Working Features
- [x] **Single-file zero-build architecture** in `/index.html` with pinned Three.js `r170` import map and Vite passthrough.
- [x] **Endless procedural road & chunked terrain** (`// ===== TERRAIN =====`, `// ===== ROAD =====`): seeded 2D value noise/fBM heightfield, continuous noise-perturbed curving spline staying bounded near north (`-Z`) for O(log N) nearest-point lookup, road-shelf terrain flattening (zero clipping/floating), 5×5 chunk grid (`CHUNK_SIZE = 100`), disposal behind the car, and origin re-basing (`worldOrigin`) keeping logical coordinates near `(0, 0, 0)`.
- [x] **Imported Land Rover Defender 130 Outbound 2024 SUV** (`// ===== VEHICLE =====`): loaded via `GLTFLoader` (with `DRACOLoader` configured on demand and `.catch()` fallback to the built-in composite placeholder SUV), scaled to `targetLength = 6.45` (verified `2.71m × 2.31m × 6.45m`, wheel radius `0.47m`), rotated `180°` so headlights face `-Z`, baked `Shadow` plane hidden, merged `20-inch Style 5095` wheel assembly split into independent `FL`/`FR`/`RL`/`RR` axles (calipers mounted non-spinning on `steerPivot`, tires/rims/bolts/badges rolling on `spinGroup`, spare wheel retained on tailgate), matte black finish applied to `bodypaint_A | tinted` (`#1a1a1a`, `roughness: 0.56`, `metalness: 0.14`, `envMapIntensity: 0.35`, `clearcoat: 0`), other PBR materials preserved, and full scene-hierarchy + polygon/FPS logging.
- [x] **Weighted, smoothed SUV driving controller**: time-based exponential input smoothing (`lerp` with `1 - exp(-rate * dt)`), slower steering turn-in, moderate return-to-center, faster throttle/brake, speed-sensitive max steering lock reduction, eased accel/brake/engine-brake curves, bicycle-model yaw rate, terrain slope pitch/roll, dynamic squat/dive/cornering roll, per-wheel suspension height tracking, soft hillside valley boundary, and `R` reset-to-road.
- [x] **Reactive SUV brake lights** (`// ===== VEHICLE =====`): wires both the Defender's real rear light materials (`Red_Part | tinted`, `Inner_Light_tex`, and high-mount `Break_Light`) and the placeholder `taillightMat`. Off (`0.0`) during Day, dim glow at Dawn/Dusk/Night (`0.35`/`0.58`/`0.85`), snapping in ~`0.1s` (`brakeGlow` rate `32/s`) to vivid ruby red (`0xe60016`, `2.75` tail / `3.15` CHMSL) to trigger bloom whenever actively braking (`Space`, `S`/`ArrowDown` moving forward, or `W`/`ArrowUp` reversing). Driven by raw active pedal flags so lights release immediately instead of lingering while smoothed pedal values decay (verified on/off cycle in Chromium).
- [x] **Retroreflective road reflectors & delineator collars** (`// ===== ROAD =====`): wrap-around amber delineator post collars (`CylinderGeometry` wrapping outside `postGeo`) plus embedded amber centerline and white edge cat's-eye road studs spaced every `15m` (`InstancedMesh` per chunk). Uses a shared `onBeforeCompile` shader hook on metallic `MeshStandardMaterial` (`metalness: 0.92`, `roughness: 0.12`) with tight headlight-cone (`pow(dot, 22)`) and distance falloff (`~95m`). Active strictly at **Dusk** (`0.55`) and **Night** (`1.0`); plain metallic un-glowing studs during **Day** and **Dawn** (`0.0`).
- [x] **Camera system (3 modes, `C` key / button)**: Chase (default, spring-lagged with speed-based FOV widening), Scenic Far, and **Hood / first-person** (parented to `hoodMount` at windshield base looking forward on `THREE.Layers` layer `0` only, hiding all SUV meshes placed on layer `1` with instant transition). Title screen includes gentle orbiting vista tour.
- [x] **Seasonal climates (2 zones, `Q` key / dropdown)**: `Spring (Sakura)` (pink cherry blossoms, pale blue sky, gentle haze) and `Autumn (Koyo)` (red/orange/gold maple canopy, warm low sun, deeper grade), independent of Time of Day.
- [x] **Time of Day system (4 states, `T` key / button)**: `Dawn`, `Day`, `Dusk`, and `Night` with smooth ~`1.6s` blend affecting sun direction/color/intensity, `Sky.js` alpha fade (`uSkyAlpha`), fog color/density, `scene.environmentIntensity`, exposure, dynamic button icon, house window & shrine lantern emissives, SUV headlight/taillight emissives + forward `SpotLight`, retroreflector strength (`reflStrength`), starfield (`THREE.Points`), and framed moon sphere + radial halo.
- [x] **Instanced world scatter**: `InstancedMesh` pine forests, seasonal sakura/maple trees, village house clusters (with eaves trim, front doors, emissive windows), stone lanterns, vermilion torii gates, rare shrine landmarks + hero spawn shrine (`s = 54`), and boulders, with per-instance scale/hue jitter.
- [x] **Drifting seasonal particles**: 140-quad `InstancedMesh` wrapping seamlessly around the SUV (cherry-blossom petals in Spring, falling maple leaves in Autumn).
- [x] **Roadside kicked-up leaves particle effect**: fixed 56-particle `InstancedMesh` pool (`0.50m × 0.44m` quads with procedural leaf-shaped alpha `CanvasTexture`), scattered along both road gutter/shoulders (`±3.7m` to `±5.9m` from centerline) and recycled endlessly ahead along the road spline; tinted to the active season's canopy palette (skipped completely when `climate.id === 'winter'`); passing car wake checks distance to each leaf's rest position (`ROADSIDE_LEAF_TRIGGER_RADIUS = 5.4`) and imparts a low, knee-to-waist hop (`LEAF_LIFT_FORCE = 3.8`) dominated by outward/sideways drift, with heavier `LEAF_GRAVITY = 12.5` and `LEAF_DRAG = 3.2` so leaves settle quickly (`0.85s` cooldown) back to `idle`. Verified steady post-load performance (`4.5–4.8 FPS` on CPU software WebGL).
- [x] **Rendering pipeline** (`// ===== RENDERING =====`): WebGL2 PBR renderer with `ACESFilmicToneMapping`, `RoomEnvironment` PMREM IBL, `FogExp2`, procedural asphalt/terrain/shadow `CanvasTexture`s, `isSoftwareGl` software-WebGL guard (`afterDraw` frame pacing, skipping multi-pass composer/shadows/AA on CPU SwiftShader), and GPU `EffectComposer` (`RenderPass` → `UnrealBloomPass` with raised threshold `1.12` / strength `0.26` / radius `0.34` → custom `ColorGradingShader` → `OutputPass`).
- [x] **Audio mixer** (`// ===== AUDIO =====`): Web Audio graph initialized strictly on Start Driving gesture, featuring local `<input type="file">` music playlist (play/pause, skip, track name), synthesized ambient nature bed (wind + speed-scaled leaf rustle + Dawn/Day birds + Dusk/Night crickets crossfading under `Nature` slider), and dedicated `Engine` gain bus + slider with idle rumble rising with speed, plus mute toggle (`M`).
- [x] **Minimal UI & HUD** (`// ===== UI =====`): start screen (title, season picker, music picker, key hints, Defender model credit), `?autostart=1` query support, pause overlay (`P`/`Esc`), top-right icon buttons, bottom-left speed/distance/season/time readout, and bottom-right dashboard audio/time/season panel. No CSS `backdrop-filter` over WebGL.

## Planned / Not Yet Implemented
- [ ] **Layered engine + gear-shift audio (deferred for now)** — multi-band engine harmonics, RPM-linked pitch curve, and gear-shift transitions.
- [ ] **Additional climates:** `Summer (humid green)` (dense green forest, rain, puddles, cicadas) and `Winter (snow)` (snowfall, snow-accumulation shader, chimney smoke, snow puffs replacing roadside leaves).
- [ ] **Real CC0 field recordings** replacing synthesized birds/wind/crickets/engine beds.
- [ ] **Full physics upgrade:** Rapier WASM (`@dimforge/rapier3d-compat`) raycast-vehicle controller replacing kinematic driving model.
- [ ] **Rendering upgrades:** planar wet-road/water reflections, volumetric sun god-ray shafts, GTAO/SMAA/subtle bokeh DOF, triplanar terrain splatting, instanced wind-animated grass blades, and multi-level `THREE.LOD`.
- [ ] **Low-poly SUV variant:** decimated Defender GLB (~20k–40k triangles, fewer materials/textures) for faster initial download and mobile 60 FPS (current model is 144,679 tris / 81 materials / 20.85 MB).
- [ ] **Input & UX extras:** Gamepad API support, mobile touch controls, system/tab audio capture (`getDisplayMedia`), shareable URL seeds, and splitting `/index.html` into the multi-file `src/` architecture.

## Key Tuning Constants (Location in `/index.html`)
- **Handling & speed feel** (`// ===== HANDLING TUNING CONSTANTS =====`, top of `<script type="module">`):
  - `STEER_SMOOTHING` (`3.2`), `STEER_RETURN_SMOOTHING` (`4.4`), `THROTTLE_SMOOTHING` (`6.0`)
  - `MAX_STEER_ANGLE` (`0.46` rad), `STEER_SPEED_FALLOFF` (`0.70`)
  - `ACCELERATION` (`9.2`), `DECELERATION` (`16.5`), `TOP_SPEED` (`40.5` m/s)
- **Terrain & endless origin re-basing** (`// ===== TERRAIN =====`): `WORLD_SEED`, `CHUNK_SIZE` (`100`), `CHUNK_SEGMENTS` (`28`), `LOAD_RADIUS` (`2`), `DISPOSE_RADIUS` (`3`).
- **Road geometry & reflectors** (`// ===== ROAD =====`): `ROAD_STEP` (`5`), `ROAD_CHUNK_STEPS` (`20`), `ROAD_HALF_WIDTH` (`4.6`), `ROAD_MAX_HEADING` (`0.92`), plus `RoadSystem.reflUniforms` / `createRetroReflectorMaterial` (cone exponent `22`, max range `95m`).
- **Vehicle specs & GLTF loader** (`// ===== VEHICLE =====`): `SUV_SPECS`, `SUV_GLTF_CONFIG` (`url`, `autoLoad`, `targetLength: 6.45`, `rotationY: Math.PI`, `wheelNames`, `dracoDecoderPath`), brake-light emissive (`0xe60016`, `2.75` tail / `3.15` CHMSL, `brakeGlow` snap rate `32/s`).
- **Climates & roadside leaves** (`// ===== SCATTER =====`): `CLIMATES`, `ROADSIDE_LEAF_COUNT` (`56`), `ROADSIDE_LEAF_TRIGGER_RADIUS` (`5.4`), `LEAF_LIFT_FORCE` (`3.8`), `LEAF_GRAVITY` (`12.5`), `LEAF_DRAG` (`3.2`).
- **Time of Day** (`// ===== RENDERING =====`): `TIME_ORDER`, `TIME_LABELS`, `TOD_BLEND_DURATION` (`1.6` s), `todPresets` (`dawn`, `dusk`, `night`; `day` derives from active Season climate; includes `taillightBase` and `reflStrength`).

## Known Simplifications & Shortcuts
- Kinematic driving controller instead of rigid-body Rapier raycast suspension (no tire-slip curves, rollovers, or collision physics beyond soft valley corridor push-back).
- Defender GLB's merged `20-inch Style 5095` wheel geometry is split client-side by triangle centroids at load time; exporting pre-separated wheel nodes in a lower-poly GLB later would eliminate that load-time work.
- Synthesized Web Audio beds stand in for real field recordings.
- No true `THREE.LOD`, planar reflections, or volumetric light-shaft passes yet; software WebGL bypasses `EffectComposer` and shadows via `isSoftwareGl` while keeping scene geometry and lights identical.
- Only Spring and Autumn climates are wired up (Winter hook exists in `createRoadsideLeafSystem` via `climate.id === 'winter'`, ready for when Winter is added).
- Defender model `defender.glb` is 20.85 MB (144,679 tris, 81 materials, 62 embedded textures) after resizing/compressing textures to stay well below Cloud Run's 32 MB HTTP response limit.

## Conventions
- **Banner section order inside `/index.html` `<script type="module">`:**
  1. `// ===== HANDLING TUNING CONSTANTS =====`
  2. `// ===== TERRAIN =====`
  3. `// ===== ROAD =====`
  4. `// ===== VEHICLE =====`
  5. `// ===== SCATTER =====`
  6. `// ===== RENDERING =====`
  7. `// ===== AUDIO =====`
  8. `// ===== UI =====`
  9. `// ===== INIT & MAIN LOOP =====`
- **Naming:** PascalCase singleton module objects (`TerrainSystem`, `RoadSystem`, `VehicleSystem`, `CameraController`, `ScatterSystem`, `AudioSystem`), UPPER_SNAKE_CASE tuning constants, camelCase functions/state, reusable module-scope scratch math helpers (`_v1`, `_q1`, `_e1`, `_dummy`, etc.) to prevent per-frame GC.
- **Coordinate system:** Right-handed Y-up; `heading = 0` faces north (`-Z`), positive `heading` turns clockwise toward east (`+X`). SUV meshes live on `THREE.Layers` layer `1`; world lives on layer `0`.
- **Single-file zero-build constraint:** All game code stays in `/index.html` with CDN import map until explicitly refactored into multi-file modules; avoid CSS `backdrop-filter` over WebGL.
- **Model attribution:** Keep credit for *"Land Rover Range Rover Defender by ROH3D, via Sketchfab"* visible/documented.

IMPORTANT FOR ANY AI AGENT EDITING THIS PROJECT: After completing any requested change, update this AGENTS.md file's relevant sections (especially the implemented/not-yet-implemented checklists) to reflect the new state, before ending your response.
