<div align="center">

<img src="docs/banner.svg" alt="Inaka (田舎) — An endless drive through Japan" width="100%" />

# Inaka · 田舎

*An endless drive through Japan*

[![Three.js r170](https://img.shields.io/badge/Three.js-r170-0ea5e9?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![WebGL2](https://img.shields.io/badge/WebGL2-GLSL%20Shaders-1d4ed8?style=for-the-badge&logo=webgl&logoColor=white)](#rendering-pipeline)
[![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-Zero--Build%20ES%20Modules-eab308?style=for-the-badge&logo=javascript&logoColor=111827)](index.html)
[![Web Workers](https://img.shields.io/badge/Web%20Workers-Transferable%20Arrays-10b981?style=for-the-badge)](#world--chunk-generation)
[![Draco + WebP](https://img.shields.io/badge/GLB-Draco%201.5.7%20%2B%201K%20WebP-f97316?style=for-the-badge)](#features)
[![Web Audio API](https://img.shields.io/badge/Audio-Web%20Audio%20API-a855f7?style=for-the-badge)](#features)
[![Vite](https://img.shields.io/badge/Wrapper-Vite-646cff?style=for-the-badge&logo=vite&logoColor=white)](vite.config.ts)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-111827?style=for-the-badge&logo=vercel&logoColor=white)](vercel.json)

**A browser-based, endless, goal-less 3D driving experience through a procedurally generated Japanese countryside** — curving mountain roads, vermilion torii shrines, bamboo and cedar groves, misty jungle gravel tracks, lakeside piers, coastal lighthouses, sleepy villages, and long horseshoe-arch stone tunnels — scored by your own local music mixed with synthesized ambient nature and engine audio.

[Features](#features) · [Biomes & Atmosphere](#biomes-seasons--time-of-day) · [Controls](#controls) · [Architecture Diagrams](#architecture--systems) · [Run & Deploy](#how-to-run--deploy) · [Performance](#performance-optimisations) · [Folder Structure](#folder-structure)

</div>

---

## Tech Stack

<div align="center">
  <img src="docs/tech-stack.svg" alt="Inaka Technology Stack" width="100%" />
</div>

The entire simulation lives inside one self-contained [`index.html`](index.html) using native ES modules and a pinned `<script type="importmap">` pointing to `https://unpkg.com/three@0.170.0/`. There are zero runtime npm dependencies for the game itself; [`vite.config.ts`](vite.config.ts) simply acts as a thin dev/build passthrough wrapper that serves `index.html` verbatim and copies it alongside `public/` into `dist/`.

---

## Features

- **Curvy, endless procedural road (`RoadSystem`)** — Seeded (`WORLD_SEED = 4219`) continuous spline staying bounded near north (`-Z`) for fast lookup: flowing S-bends, long sweepers, tight mountain hairpins, crests, dips, gentle inward banking (`ROAD_BANK_MAX = 0.085` rad), minimum curve radius `60 m`, maximum grade `10%`, and a 5 m spine step (`ROAD_HALF_WIDTH = 4.6` m two-lane road). Curve warning signs, chevrons, and corrugated Japanese W-beam guardrails mark tight bends and drops.
- **10 smoothly blended procedural biomes (`REGION_DEFS`)** — `1–3 km` arc-length slots with `260 m` smooth transitions and no consecutive repeats: **Shrine Forest**, **Jungle Forest**, **Mountain Pass**, **Bamboo Grove**, **River Valley**, **Lake Shore**, **Rice Farmland**, **Village**, **Cedar Forest**, and **Coast**. Slot `0` always begins in **Shrine Forest** with the hero spawn shrine at `s = 54`.
- **Bridges, stone tunnels & solid barrier collision** — Box-girder bridges with piers over Mountain Pass ravines and River Valley crossings; continuous `320–760 m` horseshoe-arch Mountain Pass tunnels extruded along the spline with stone portals, voussoirs, engraved Japanese name plaques (`白雲トンネル` / `霧嶺トンネル` / `青葉山隧道` / `翠渓トンネル`), amber sodium ceiling lights, wet glossy asphalt, dust motes, exit god rays, and smooth eye-adaptation exposure lift. Solid lateral sliding collision (`getLateralBoundsAtS`) keeps the SUV inside guardrails, bridge rails, overlooks, and tunnel walls.
- **Imported Land Rover Defender 130 Outbound (`VehicleSystem`)** — Self-contained [`public/assets/aistudio/defender.glb`](public/assets/aistudio/defender.glb) compressed with `KHR_draco_mesh_compression` + 1K `EXT_texture_webp` textures (`4.02 MiB` / `4.21 MB`, 119 nodes, 89 meshes, 81 materials, 62 textures). Matte-black finish, independent `FL`/`FR`/`RL`/`RR` axles with non-spinning calipers, built-in fallback SUV if unavailable, white LED DRL rings, twin aligned headlight `SpotLight`s + volumetric cones, and pure `#ff0000` reactive tail/brake lights tuned inside the ACESFilmic pure-red range.
- **Weighted SUV physics & 4-wheel suspension** — Fixed-timestep substeps (`PHYSICS_FIXED_DT = 1/120 s`, max `8` substeps) up to `180 km/h` (`TOP_SPEED = 50.0 m/s`), exponential input smoothing, speed-sensitive steering lock, bicycle-model yaw, independent spring-damper wheel suspension (`SPRING_STIFFNESS = 58.0`, `DAMPING = 10.6`), biome-scaled seeded road bumps (`BUMP_HEIGHT = 0.085 m`), brief crest lift at high speed, subtle speed-scaled camera shake (`CAMERA_SHAKE = 0.042 m`), and `R` reset-to-road.
- **Fuel & `MORI SEKIYU` (森石油) petrol stations** — `90 L` tank (`11.7 L/100 km` base, `1.5 L/hr` idle), selectable fuel mode (`game` 20×, `realistic` 1×, `off`), low-fuel amber (`15 L`) and red (`7 L`) warnings with audio chimes, persistent state (`inaka_fuel_v1`), and roadside rescue (`+10 L`) if stranded. Full-featured pull-off stations spawn starting at `s = 5000 m` (every `12–18 km`) with dedicated entry/exit lanes, canopy apron, glowing sign, and automatic refuelling (`6.0 L/s`).
- **2 Seasons & 4 Times of Day** — Toggle independently between **Spring (Sakura)** and **Autumn (Koyo)** foliage/particles/grading (`Q`), and blend smoothly (~`1.6 s`) across **Dawn**, **Day**, **Dusk**, and **Night** (`T`) with a custom GLSL sky dome, drifting 4-octave fBM clouds, stars/moonlight, and retroreflective road studs & delineator collars active at Dusk and Night.
- **Cameras, Pointer Lock & Settings** — Switch between **Chase**, **Scenic Far**, and **Hood** (first-person windshield view hiding SUV meshes via `THREE.Layers`) cameras (`C`), toggle **Pointer Lock** mouse look (`M`), and adjust **Render Distance (1–4)**, **FOV (50–100)**, **Mouse Sensitivity (0.2–2.0)**, and **Quality (Low / Medium / High)** persisted to `localStorage` (`inaka_settings_v1`).
- **Translucent instrument cluster & HUD** — SVG speedometer, tachometer, gear readout, fuel bar, distance-to-station readout, and active biome label (`H` toggles instrument cluster visibility).
- **Web Audio API soundscape & local music player** — Unlocked strictly on the Start Driving user gesture. Load your own local audio files into a playlist while mixing synthesized wind, speed-scaled leaf rustle, Dawn/Day birds, Dusk/Night crickets, low-fuel/refuel chimes, and a dedicated Engine gain bus.
- **Device auto-detection, dynamic resolution & F3 overlay** — `detectDeviceQuality()` picks an initial tier (`low` / `medium` / `high`). `DynamicResController` gradually adjusts render scale (`0.70–1.00`) and then `LOAD_RADIUS` (`1..4`) when FPS drifts. Press `F3` to open `PerfMonitor` showing FPS, frame time, draw calls, triangles, textures, load timings, and estimated GPU memory.

---

## Biomes, Seasons & Time of Day

<div align="center">
  <img src="docs/biomes-seasons.svg" alt="Inaka 10 Biomes, 2 Seasons and 4 Times of Day" width="100%" />
</div>

---

## Controls

| Key / Control | Action |
| :--- | :--- |
| **`W` / `↑`** | Accelerate / Drive forward |
| **`S` / `↓`** | Brake / Reverse |
| **`A` / `←`** · **`D` / `→`** | Steer left / right |
| **`Space`** | Handbrake / Brake |
| **`C`** | Cycle camera mode (Chase · Scenic Far · Hood) |
| **`M`** | Toggle Pointer Lock mouse look (`Esc` releases lock first) |
| **`T`** | Cycle Time of Day (Dawn · Day · Dusk · Night) |
| **`Q`** | Toggle Season (Spring Sakura · Autumn Koyo) |
| **`H`** | Toggle translucent SVG instrument cluster |
| **`V`** | Mute / unmute audio |
| **`R`** | Reset SUV to nearest road centerline |
| **`P` / `Esc`** | Pause / resume menu |
| **`F3`** | Toggle `PerfMonitor` overlay (FPS, frame ms, draw calls, triangles, GPU MB) |
| **`G`** | Jump to `50 m` before the next tunnel (inspection helper) |
| **`N`** | Jump to next biome (inspection helper) |
| **`Shift + N`** | Cycle Mountain Pass tunnel entrance / interior / near exit |
| **`Enter` / `Space`** (Title screen) | Start driving |
| **URL `?autostart=1`** | Skip intro sequence and enter gameplay immediately |

> **Tip:** Open the collapsible settings drawer in the bottom-right corner to adjust **Render Distance**, **FOV**, **Mouse Sensitivity**, **Quality**, **Fuel Mode**, **Engine volume**, or pick local music files.

---

## Architecture & Systems

All diagrams below use explicit high-contrast `classDef` fills, strokes, and text colors so they render cleanly in both **GitHub Light** and **GitHub Dark** themes.

### 1. Overall Architecture

```mermaid
flowchart TD
    subgraph Entry["Entry & Hosting Wrapper"]
        HTML["index.html<br/>(ES modules + importmap)"]:::entry
        VITE["vite.config.ts<br/>(Dev/Build passthrough)"]:::entry
        SW["public/sw.js<br/>(Cache-first SW)"]:::cache
        GLB["defender.glb<br/>(Draco + 1K WebP)"]:::asset
    end

    subgraph Core["Single-File Game Engine (index.html)"]
        LOOP["tick() Main Loop<br/>+ IntroController"]:::loop
        WORKERS["WorldGenWorkerPool<br/>(Blob Workers + BufferPool)"]:::worker
        WORLD["TerrainSystem · RoadSystem<br/>ScatterSystem · StationData"]:::world
        VEH["VehicleSystem<br/>(120 Hz Physics + GLB)"]:::physics
        FUEL["FuelSystem<br/>+ StationSystem"]:::fuel
        CAM["CameraController<br/>(Chase / Scenic / Hood)"]:::render
        REND["renderFrame()<br/>(Three.js r170 + Composer)"]:::render
        AUDIO["AudioSystem<br/>(Web Audio + Local Music)"]:::audio
        UI["HUD · InstrumentCluster<br/>Settings · PerfMonitor (F3)"]:::ui
    end

    subgraph Storage["Browser Storage"]
        IDB["IndexedDB<br/>(9 PBR Texture Sets)"]:::cache
        CAPI["Cache API<br/>(GLB + CDN Assets)"]:::cache
        LS["localStorage<br/>(inaka_settings_v1 / inaka_fuel_v1)"]:::cache
    end

    VITE --> HTML
    SW --> CAPI
    GLB --> CAPI
    HTML --> LOOP
    CAPI --> VEH
    IDB --> REND
    LS <--> UI
    LS <--> FUEL

    LOOP --> VEH
    LOOP --> WORLD
    LOOP --> FUEL
    LOOP --> CAM
    LOOP --> REND
    LOOP --> AUDIO
    LOOP --> UI
    WORLD <--> WORKERS
    VEH --> FUEL
    VEH --> CAM
    WORLD --> REND
    VEH --> REND

    classDef entry fill:#1e293b,stroke:#64748b,stroke-width:2px,color:#f8fafc
    classDef loop fill:#0f3d3e,stroke:#2dd4bf,stroke-width:2px,color:#f0fdfa
    classDef worker fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5
    classDef world fill:#14532d,stroke:#4ade80,stroke-width:2px,color:#f0fdf4
    classDef physics fill:#431407,stroke:#fb923c,stroke-width:2px,color:#fff7ed
    classDef fuel fill:#713f12,stroke:#facc15,stroke-width:2px,color:#fefce8
    classDef render fill:#172554,stroke:#60a5fa,stroke-width:2px,color:#eff6ff
    classDef audio fill:#3b0764,stroke:#c084fc,stroke-width:2px,color:#faf5ff
    classDef ui fill:#500724,stroke:#f472b6,stroke-width:2px,color:#fdf2f8
    classDef cache fill:#312e81,stroke:#818cf8,stroke-width:2px,color:#eef2ff
    classDef asset fill:#7c2d12,stroke:#fdba74,stroke-width:2px,color:#fff7ed
```

### 2. Game Loop (`tick()`)

```mermaid
flowchart LR
    START(["Frame Start<br/>performance.now()"]):::start
    DT["Clamp rawDt<br/>dt &le; 0.05 s · todDt &le; 1.0 s"]:::step
    PHASE{"phase === 'paused'?"}:::decision

    TITLE["Title Orbit<br/>CameraController.updateTitleTour(dt)"]:::title
    DRIVE["VehicleSystem.update(dt)<br/>+ rebaseWorldIfNeeded()"]:::physics
    STREAM["Road / Terrain / Station<br/>.update() &amp; FuelSystem.update()"]:::world
    HUD["CameraController.updateChase()<br/>InstrumentCluster + HUD"]:::ui

    ATMO["Tunnel Eye-Adaptation<br/>+ TOD / Climate Blend (~12 Hz)"]:::atmo
    FX["Tunnel Lights · Warm Lights<br/>Headlights · Wind · Particles · LOD"]:::atmo
    ROT["Windmill Rotors<br/>+ AudioSystem.update()"]:::audio

    MOUNT["PendingChunkMountQueue<br/>.flush(1 mesh, 3.8 ms budget)"]:::worker
    DYNRES["DynamicResController<br/>.update(rawDt)"]:::render
    RENDER["renderFrame()<br/>+ PerfMonitor.recordFrame()"]:::render
    SCHED{"isSoftwareGl?"}:::decision
    SWGL["afterDraw(tick)<br/>(setTimeout pacing)"]:::sched
    RAF["requestAnimationFrame(tick)"]:::sched

    START --> DT --> PHASE
    PHASE -- "No (title)" --> TITLE --> ATMO
    PHASE -- "No (playing)" --> DRIVE --> STREAM --> HUD --> ATMO
    PHASE -- "Yes (paused)" --> MOUNT
    ATMO --> FX --> ROT --> MOUNT
    MOUNT --> DYNRES --> RENDER --> SCHED
    SCHED -- "Yes" --> SWGL --> START
    SCHED -- "No" --> RAF --> START

    classDef start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    classDef step fill:#1e293b,stroke:#94a3b8,stroke-width:1.5px,color:#f1f5f9
    classDef decision fill:#451a03,stroke:#fbbf24,stroke-width:2px,color:#fef3c7
    classDef title fill:#312e81,stroke:#818cf8,stroke-width:1.5px,color:#eef2ff
    classDef physics fill:#431407,stroke:#fb923c,stroke-width:1.5px,color:#fff7ed
    classDef world fill:#14532d,stroke:#4ade80,stroke-width:1.5px,color:#f0fdf4
    classDef ui fill:#500724,stroke:#f472b6,stroke-width:1.5px,color:#fdf2f8
    classDef atmo fill:#0c4a6e,stroke:#38bdf8,stroke-width:1.5px,color:#e0f2fe
    classDef audio fill:#3b0764,stroke:#c084fc,stroke-width:1.5px,color:#faf5ff
    classDef worker fill:#064e3b,stroke:#34d399,stroke-width:1.5px,color:#ecfdf5
    classDef render fill:#172554,stroke:#60a5fa,stroke-width:2px,color:#eff6ff
    classDef sched fill:#1f2937,stroke:#6b7280,stroke-width:1.5px,color:#f3f4f6
```

### 3. World & Chunk Generation

```mermaid
flowchart TD
    CAR["Car Position (worldOrigin + localX/Z)<br/>LOAD_RADIUS (1..4) · DISPOSE_RADIUS = R + 1"]:::input
    REBASE["Origin Re-basing<br/>(worldOrigin keeps float precision)"]:::step
    BIOME["Region Slots (1–3 km)<br/>260 m blend · no repeat"]:::biome
    ROAD["RoadSystem.extendForward()<br/>(5 m spline · curves · bridges · tunnels)"]:::road
    REQ["Missing (cx, cz) Chunk<br/>(CHUNK_SIZE = 100 m · 36 segs)"]:::step

    POOL["ChunkBufferPool<br/>(Reuse Float32 / Uint16 buffers)"]:::worker
    WW["WorldGenWorkerPool<br/>(Inline Blob Workers)"]:::worker
    BUILD["Compute Heights, Normals,<br/>Vertex Colors, Road Mask &amp; Scatter"]:::worker
    XFER["Transferable ArrayBuffers<br/>(Zero-copy back to main thread)"]:::worker

    QUEUE["PendingChunkMountQueue<br/>(Max 1 mesh / 3.8 ms per frame)"]:::queue
    MOUNT["Mount Terrain + Road +<br/>ScatterSystem InstancedMesh"]:::world
    LOD["ScatterSystem.updateLOD()<br/>(Every 6 frames: Hi ↔ 4-tri Billboard)"]:::lod
    DISP["Dispose Old Chunks (&gt; DISPOSE_RADIUS)<br/>+ Return Buffers to Pool"]:::dispose

    CAR --> REBASE --> BIOME --> ROAD --> REQ
    REQ --> POOL --> WW --> BUILD --> XFER --> QUEUE --> MOUNT --> LOD
    REQ --> DISP
    DISP -. "Recycle" .-> POOL

    classDef input fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    classDef step fill:#1e293b,stroke:#94a3b8,stroke-width:1.5px,color:#f1f5f9
    classDef biome fill:#14532d,stroke:#4ade80,stroke-width:1.5px,color:#f0fdf4
    classDef road fill:#3f3f46,stroke:#f59e0b,stroke-width:1.5px,color:#fef3c7
    classDef worker fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5
    classDef queue fill:#4c1d95,stroke:#a78bfa,stroke-width:2px,color:#f5f3ff
    classDef world fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#eff6ff
    classDef lod fill:#0c4a6e,stroke:#22d3ee,stroke-width:1.5px,color:#ecfeff
    classDef dispose fill:#7f1d1d,stroke:#f87171,stroke-width:1.5px,color:#fef2f2
```

### 4. Rendering Pipeline (`renderFrame()`)

```mermaid
flowchart TD
    FRUST["THREE.Frustum Visibility Culling<br/>(Outer Terrain &amp; Distant Road Chunks)"]:::cull
    TIER{"isSoftwareGl OR<br/>quality === 'low'?"}:::decision
    DIRECT["Direct Forward Render<br/>renderer.render(scene, camera)<br/>(Shadows 512px ±22 m · no composer)"]:::low

    CHECK{"Water, Paddies or<br/>Wet Tunnel Nearby?"}:::decision
    SKIP["planarReflUniforms.uPlanarEnabled = 0<br/>(Skip mirror pass when dry or scale &lt; 0.85)"]:::skip
    MIRROR["Half-Res planarRT Mirror Pass<br/>(Every 2 frames High / 4 frames Med)"]:::refl

    COMP["EffectComposer (Half/Scaled RT)"]:::comp
    P1["1. RenderPass<br/>(Scene + GLSL Sky + Clouds + Shadows)"]:::pass
    P2["2. UnrealBloomPass<br/>(Half-res restrained emissive glow)"]:::pass
    P3["3. ColorGradingShader<br/>(TOD + Season grade · locks pure red)"]:::pass
    P4["4. OutputPass<br/>(ACESFilmic Tone Mapping)"]:::pass
    P5["5. FXAAShader / SMAAPass<br/>(Edge anti-aliasing)"]:::pass
    OUT(["Screen Output"]):::out

    FRUST --> TIER
    TIER -- "Yes" --> DIRECT --> OUT
    TIER -- "No (Medium / High)" --> CHECK
    CHECK -- "No" --> SKIP --> COMP
    CHECK -- "Yes" --> MIRROR --> COMP
    COMP --> P1 --> P2 --> P3 --> P4 --> P5 --> OUT

    classDef cull fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    classDef decision fill:#451a03,stroke:#fbbf24,stroke-width:2px,color:#fef3c7
    classDef low fill:#14532d,stroke:#4ade80,stroke-width:2px,color:#f0fdf4
    classDef skip fill:#334155,stroke:#94a3b8,stroke-width:1.5px,color:#f1f5f9
    classDef refl fill:#0c4a6e,stroke:#22d3ee,stroke-width:2px,color:#ecfeff
    classDef comp fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#eef2ff
    classDef pass fill:#172554,stroke:#60a5fa,stroke-width:1.5px,color:#eff6ff
    classDef out fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5
```

### 5. Vehicle Physics (`VehicleSystem`)

```mermaid
flowchart LR
    IN["Raw Keyboard Input<br/>(W/S/A/D · Arrows · Space)"]:::input
    SMOOTH["Exponential Smoothing<br/>(Turn-in · Return · Throttle/Brake)"]:::smooth
    ACCUM["Fixed-Timestep Accumulator<br/>(1/120 s · max 8 substeps)"]:::step

    STEER["Speed-Sensitive Lock<br/>+ Bicycle-Model Yaw Rate"]:::phys
    DRIVE["Accel / Brake / Engine Brake<br/>(TOP_SPEED = 50 m/s · 180 km/h)"]:::phys
    FUELCHK{"Fuel &gt; 0 L?"}:::decision
    COAST["Cut Throttle<br/>(Coast to stop)"]:::warn

    ROADQ["Sample Road &amp; Terrain Height<br/>+ Biome Bump (BUMP_HEIGHT = 0.085 m)"]:::road
    SUSP["4-Wheel Spring-Damper<br/>(k = 58.0 · c = 10.6 · ζ ≈ 0.70)<br/>Crest lift &amp; soft landing"]:::susp
    COLL["Solid Sliding Collision<br/>(getLateralBoundsAtS:<br/>Guardrails · Bridges · Tunnels)"]:::coll
    SYNC["Sync Defender Chassis, Wheels,<br/>Calipers, Lights &amp; Camera Shake"]:::sync

    IN --> SMOOTH --> ACCUM --> STEER --> FUELCHK
    FUELCHK -- "Yes" --> DRIVE --> ROADQ
    FUELCHK -- "No" --> COAST --> ROADQ
    ROADQ --> SUSP --> COLL --> SYNC
    SYNC -. "Next substep" .-> ACCUM

    classDef input fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    classDef smooth fill:#312e81,stroke:#818cf8,stroke-width:1.5px,color:#eef2ff
    classDef step fill:#1e293b,stroke:#94a3b8,stroke-width:1.5px,color:#f1f5f9
    classDef phys fill:#431407,stroke:#fb923c,stroke-width:2px,color:#fff7ed
    classDef decision fill:#451a03,stroke:#fbbf24,stroke-width:2px,color:#fef3c7
    classDef warn fill:#7f1d1d,stroke:#f87171,stroke-width:1.5px,color:#fef2f2
    classDef road fill:#14532d,stroke:#4ade80,stroke-width:1.5px,color:#f0fdf4
    classDef susp fill:#0c4a6e,stroke:#22d3ee,stroke-width:2px,color:#ecfeff
    classDef coll fill:#500724,stroke:#f472b6,stroke-width:2px,color:#fdf2f8
    classDef sync fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5
```

### 6. Fuel & Petrol Station System

```mermaid
flowchart TD
    TANK["Tank State (inaka_fuel_v1)<br/>90 L capacity · 11.7 L/100 km base<br/>1.5 L/hr idle"]:::fuel
    MODE["Fuel Mode Multiplier<br/>game (20×) · realistic (1×) · off (0×)"]:::step
    BURN["Per-Frame Fuel Consumption<br/>(Throttle load + speed + idle)"]:::fuel

    WARN{"Fuel Level Check"}:::decision
    AMBER["&le; 15 L: Amber Warning<br/>+ Low-fuel chime"]:::warn
    RED["&le; 7 L: Critical Red Alert<br/>+ Urgent chime"]:::crit
    EMPTY["0 L: Engine Cut<br/>Show Roadside Rescue Modal (+10 L)"]:::crit

    SPAWN["StationData Procedural Spacing<br/>First at s = 5,000 m<br/>Every 12–18 km thereafter"]:::station
    LAYOUT["MORI SEKIYU (森石油) Pull-Off<br/>±128 m access lane · 4.4 m wide<br/>38 m gap · canopy &amp; lit bays"]:::station
    PARK{"Stopped Inside<br/>Pump Apron Bay?"}:::decision
    REFUEL["Auto-Refuel at 6.0 L/s<br/>+ Refuel Audio Chime"]:::ok
    FULL["Cap at 90.0 L &amp; Persist<br/>to localStorage"]:::ok

    TANK --> MODE --> BURN --> WARN
    WARN -- "15 L" --> AMBER
    WARN -- "7 L" --> RED
    WARN -- "0 L" --> EMPTY
    EMPTY -. "Rescue button" .-> TANK

    SPAWN --> LAYOUT --> PARK
    PARK -- "Yes" --> REFUEL --> FULL -. "Update tank" .-> TANK
    PARK -- "No" --> BURN

    classDef fuel fill:#713f12,stroke:#facc15,stroke-width:2px,color:#fefce8
    classDef step fill:#1e293b,stroke:#94a3b8,stroke-width:1.5px,color:#f1f5f9
    classDef decision fill:#451a03,stroke:#fbbf24,stroke-width:2px,color:#fef3c7
    classDef warn fill:#7c2d12,stroke:#fb923c,stroke-width:2px,color:#fff7ed
    classDef crit fill:#7f1d1d,stroke:#f87171,stroke-width:2px,color:#fef2f2
    classDef station fill:#1e3a8a,stroke:#60a5fa,stroke-width:2px,color:#eff6ff
    classDef ok fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5
```

### 7. Loading Sequence (`boot()`)

```mermaid
flowchart TD
    T0(["t = 0: Page Load &amp; boot()"]):::start
    INTRO["IntroController.start()<br/>(~1.55 s logo + 0.75 s title;<br/>skipped if ?autostart=1)"]:::intro

    subgraph Parallel["Parallel Startup Work"]
        P1["prefetchModelPromise<br/>Cache API / Network fetch<br/>defender.glb (4.02 MiB)"]:::asset
        P2["DRACOLoader.preload()<br/>(gstatic decoder 1.5.7)"]:::asset
        P3["initRendering()<br/>WebGL2 + Composer / Low Tier"]:::render
        P4["preloadPBRTexturesAsync()<br/>9 × 256/512px PBR sets via<br/>IndexedDB or Web Workers"]:::worker
    end

    INIT["VehicleSystem.init(deferGltfLoad)<br/>+ RoadSystem.ensureCoverageForZ(-120, 120)"]:::step
    PRE["Pre-Play 3×3 World Build<br/>(LOAD_RADIUS = 1 around spawn shrine)"]:::world
    JOIN["Await Hero GLB Parse<br/>(Fallback SUV if GLB fails)"]:::asset
    PLAY(["Enter Title / Gameplay<br/>(totalToPlayMs recorded)"]):::ok

    subgraph Lazy["Lazy Post-Start Streaming"]
        L1["TerrainSystem.stepStream()<br/>Expand to targetRenderDist (1–4)"]:::world
        L2["Lazy Tunnels, Jungle Gravel,<br/>MORI SEKIYU Station Props"]:::world
        L3["AudioSystem.init()<br/>(Strictly after Start Driving gesture)"]:::audio
    end

    T0 --> INTRO
    T0 --> P1
    T0 --> P2
    T0 --> P3
    P3 --> INIT
    P3 --> P4
    P1 --> JOIN
    P2 --> JOIN
    INIT --> PRE
    P4 --> PRE
    PRE --> JOIN
    INTRO --> PLAY
    JOIN --> PLAY
    PLAY --> L1
    PLAY --> L2
    PLAY --> L3

    classDef start fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    classDef intro fill:#500724,stroke:#f472b6,stroke-width:2px,color:#fdf2f8
    classDef asset fill:#7c2d12,stroke:#fdba74,stroke-width:2px,color:#fff7ed
    classDef render fill:#172554,stroke:#60a5fa,stroke-width:2px,color:#eff6ff
    classDef worker fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5
    classDef step fill:#1e293b,stroke:#94a3b8,stroke-width:1.5px,color:#f1f5f9
    classDef world fill:#14532d,stroke:#4ade80,stroke-width:2px,color:#f0fdf4
    classDef audio fill:#3b0764,stroke:#c084fc,stroke-width:2px,color:#faf5ff
    classDef ok fill:#065f46,stroke:#34d399,stroke-width:2px,color:#ecfdf5
```

---

## Performance Optimisations

<div align="center">
  <img src="docs/performance-optimizations.svg" alt="Inaka Performance Optimisations and Measured Benchmarks" width="100%" />
</div>

### Measured Diagnostics (Exact Captured Values)

> **Environment note:** Measurements below were captured in headless Chromium at `1440×900` using **CPU-emulated SwiftShader software WebGL** (`~0.4 FPS`), auto-detected `low` preset, and Render Distance `R1`. Hardware GPUs execute dramatically faster than SwiftShader.

| Metric | Before | After (Cold) | Warm Reload (Cached) |
| :--- | :---: | :---: | :---: |
| **Total load to play** | `6,089 ms` | `4,836–5,218 ms` | **`3,689 ms`** |
| **Procedural PBR textures** | `4,752 ms` | `3,105–3,581 ms` | **`98 ms`** *(IndexedDB)* |
| **Scenery build** | `713 ms` | `357 ms` | **`102 ms`** |
| **Renderer init** | `316 ms` | `213–294 ms` | — |
| **Pre-play terrain** | `477 ms` | `392–455 ms` | — |
| **Draw calls** (`R1 · Low`) | `228` | **`220`** *(233 at tunnel)* | — |
| **Triangles** (`R1 · Low`) | `226,281` | **`212,753`** *(209,634 at tunnel)* | — |
| **Estimated GPU memory** | `403.9 MB` | **`387.0 MB`** *(391.9 MB at tunnel)* | — |
| **Memory breakdown** | `350.4 / 12.4 / 41.1 MB` | `335.3 tex / 12.2 buf / 39.5 rt MB` | — |
| **Shadows / Bloom / Planar RT** | — | `512px ±22 m` · `720×450` · `off` (Low) | — |

---

## How to Run & Deploy

### Local Development (Vite Wrapper)

```bash
npm install
npm run dev
```

Open **`http://localhost:3000`** in a WebGL2-capable browser. Append `?autostart=1` to skip the intro sequence.

### Production Build

```bash
npm run build
npm run preview
```

[`vite.config.ts`](vite.config.ts) copies `index.html` and `public/` untouched into `dist/` so the Three.js CDN importmap stays intact without bundling.

### Zero-Build Static Serving

Because the game has no build step inside `index.html`, you can also serve the repository root directly from any local HTTP server (for example `npx serve .` or `python3 -m http.server 3000`) with `public/assets/` mapped under `/assets/`.

### Deploy to Vercel

[`vercel.json`](vercel.json) is preconfigured for Vercel static deployment with:
- Immutable caching headers for `/assets/*`
- `no-cache` headers for `/sw.js` so Service Worker updates propagate immediately
- SPA fallback rewrites to `index.html`

Push the repository to GitHub and import it into Vercel — no custom environment variables or backend services are required.

---

## Folder Structure

```text
inaka/
├── index.html                   # Complete single-file zero-build game (9 subsystems, ~20k lines)
├── vite.config.ts               # Thin Vite dev/build passthrough serving raw index.html + /public
├── vercel.json                  # Vercel caching headers (/assets/*, /sw.js) & SPA rewrites
├── package.json                 # Project metadata ("inaka") & dev/build/preview/lint scripts
├── tsconfig.json                # TypeScript config for the lightweight Vite/template wrapper
├── metadata.json                # App name & description metadata
├── AGENTS.md                    # Detailed technical reference & engineering status log
├── CREDITS.md                   # Asset & third-party library attributions
├── README.md                    # Project documentation (this file)
├── docs/                        # Visual README assets (light & dark mode compatible SVGs)
│   ├── banner.svg               # Title hero banner
│   ├── tech-stack.svg           # Technology stack infographic
│   ├── biomes-seasons.svg       # 10 biomes, 2 seasons & 4 times-of-day infographic
│   └── performance-optimizations.svg  # Benchmarks & optimisation pillars infographic
├── public/
│   ├── sw.js                    # Cache-first Service Worker (inaka-static-v1)
│   └── assets/
│       ├── inaka-logo.svg       # Minimalist Torii gate & vermilion sun emblem / favicon
│       └── aistudio/
│           ├── defender.glb     # Draco + 1K WebP Land Rover Defender 130 (4.02 MiB)
│           └── *.png / *.pdf    # Reference images and design assets
└── src/                         # Unused starter Vite/React template scaffolding
    ├── main.tsx                 # (Not loaded by the standalone index.html game)
    ├── App.tsx
    └── index.css
```

---

## Credits & Attribution

See [`CREDITS.md`](CREDITS.md) for full details.

- **Hero Vehicle Model:** *Land Rover Range Rover Defender* by **ROH3D**, via Sketchfab (compressed locally with Draco + 1K WebP).
- **3D Renderer:** [Three.js](https://threejs.org/) `r170` loaded via unpkg CDN import map, with Google `gstatic.com` Draco `1.5.7` decoder.
- **Textures & Audio:** All 9 tileable PBR texture sets (`asphalt`, `shoulder`, `grass`, `soil`, `rock`, `bark`, `wood`, `roofTiles`, `plaster`), foliage cutouts, sky shaders, and ambient/engine/chime sounds are synthesized procedurally in the browser — no external stock textures or audio files are bundled.
