STAY ON TRACK
- Work through the phases in order, one at a time. Don't start a phase until the current one works.
- Re-read PLAN.md and AGENTS.md before each phase.
- Build only what the plan says. Put other ideas in IDEAS.md and don't act on them.
- Don't rewrite the project, switch framework or physics engine, or refactor unrelated code.
- Keep every working feature working.
- If something fails twice, stop, explain the problem and ask me.
- After each phase: run it, check the console, take screenshots, check FPS, commit, push, tick the phase in PLAN.md and update AGENTS.md.

VISION
A calm, endless, cozy drive through rural Japan in an SUV, like slowroads.io. Semi-realistic, not toy-like. It plays my own music. Web first, app later. Free tools and assets only.

TECH
Three.js, seeded procedural generation, chunk loading and disposal, InstancedMesh. Work on a branch called upgrade, never directly on main.

KEEP AS IS
Imported Defender with matte black paint, pure red tail and brake lights, current handling, chase and hood cameras, seasons, time of day, music player and nature sounds.

PHASE 0: AUDIT [x]
Read the code, run it, record baseline screenshots and FPS, and list what works and what is broken.

PHASE 1: FIX BUGS
- Guardrails and bridge rails are solid; the car slides along them.
- Tunnels stop glitching: no terrain poking through, flickering, gaps or camera clipping.
- Petals and leaves appear only near matching trees and stay low when the car passes.

PHASE 2: WORLD AND ROUTE
- Smooth endless road with straights, bends, climbs, switchbacks and tunnels.
- Ridged mountains with domain warping and no seams.
- Regions of 1-2 km that blend together: mountain pass, river valley, farmland, village, shrine forest, rural outskirts, dense forest, bamboo grove.
- Rivers, canals, bridges, shrine complexes, visible Japanese houses, farms, windmills, warehouses, overlooks.

PHASE 3: INSTANCING AND DETAIL
- Instanced grass, flowers, bushes, rocks, trees, poles and fences with random variation, LOD and culling.
- At least 4 shapes per tree species, alpha-cutout foliage, wind sway, irregular groves.
- Remove the oversized grass spikes, plain grey slab and white blob rocks.

PHASE 4: PBR TEXTURES
CC0 textures from ambientCG or Poly Haven (color, normal, roughness, max 2K) for road, ground, rock, bark, wood, roofs and walls. Triplanar on slopes. Sources go in CREDITS.md.

PHASE 5: LIGHTING AND RENDERING
- Sky-based ambient light, soft sun and moon shadows, ambient occlusion, anti-aliasing.
- Planar reflections on water, paddies and wet road only, at half resolution.
- Emissive windows, lanterns and lights with restrained bloom.
- Volumetric light shafts, headlight beams in mist.
- Color grading per season and time of day. Day not washed out, night readable.

PHASE 6: CONTROLS AND SETTINGS
- Button and M key to lock or unlock mouse look; Esc unlocks. Camera returns behind the car when unlocked.
- In the sound panel: render distance, FOV 50-100, mouse sensitivity, quality Low/Medium/High, Reset. Save these settings.

PHASE 7: LIFE AND POLISH
Birds, chimney smoke, flowing water, fireflies on summer nights, an occasional distant train. Then a 15-minute test drive for stutter and memory leaks.

LATER, ONLY WHEN I ASK
Engine and gear sounds (I don't have the files yet), then packaging as an installable app.

TARGET
60fps on a mid-range laptop. Lighten costly effects on Low and Medium.
