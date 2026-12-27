# Inaka

**An endless drive through Japan.**

Inaka is a calm, browser-based endless 3D driving game set in rural Japan—curving mountain passes, cedar and cherry/maple groves, bamboo corridors, farmland rice paddies, sleepy village streets, bridges, tunnels, and roadside vermilion torii shrines—scored by your own local music mixed with synthesized nature and engine audio.

## Controls
- **W / A / S / D** or **Arrow Keys**: Drive & steer
- **Space**: Handbrake / brake
- **C**: Cycle camera (Chase / Scenic / Hood)
- **M** (or Mouse Look button): Lock / unlock mouse look (Pointer Lock)
- **T**: Cycle time of day (Dawn / Day / Dusk / Night)
- **Q**: Switch season (Spring Sakura / Autumn Koyo)
- **V** (or Mute button): Mute / unmute audio
- **R**: Reset vehicle to road
- **P / Esc**: Pause / unlock pointer
- **N / Shift+N**: Inspection jump to next region / Mountain Pass tunnel

## Features
- Seeded, endless, seam-free chunked terrain with domain-warped ridged mountains and world-space origin rebasing
- 8 smoothly blended procedural regions: Shrine Forest, Mountain Pass, River Valley, Farmland, Village, Rural Outskirts, Dense Forest, and Bamboo Grove
- World-space triplanar PBR terrain blending (grass, soil, rock) plus procedural PBR materials for asphalt, bark, wood, roof tiles, plaster, and weathered stone
- 4-variant branching cedar and broadleaf trees with alpha-cutout foliage cards and wind sway
- Dynamic sky-derived PMREM IBL, soft car-following sun/moon shadows, selective emissive bloom, volumetric dawn/dusk light shafts, night headlight mist cones, half-resolution planar reflections on water/paddies/wet road patches (High/Medium quality), and FXAA/SMAA anti-aliasing
- Persistent settings (Render Distance, FOV 50–100, Mouse Sensitivity, Quality Low/Medium/High) saved in `localStorage`
- Built-in matte-black Defender-inspired SUV fallback with automatic `GLTFLoader` + `DRACOLoader` import of `/public/assets/aistudio/defender.glb` when present

## Running Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.
