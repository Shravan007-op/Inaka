# Credits & Asset Sources

## Hero Vehicle Model
- **Land Rover Range Rover Defender** by **ROH3D**, via Sketchfab (loaded from `/public/assets/aistudio/defender.glb` when supplied).
- When `/public/assets/aistudio/defender.glb` is absent, Inaka renders a built-in procedural matte-black SUV fallback inspired by the Defender silhouette.

## Textures & PBR Maps
In accordance with zero-404 self-contained browser delivery (no external runtime texture requests required), all PBR texture sets are **procedurally synthesized in code** via HTML5 2D Canvas (`createProceduralPBRTextureSet` and `createFoliageCardTexture` in `/index.html`) with seamless toroidal tiling, Sobel-derived linear normal maps, linear roughness maps, and sRGB albedo maps:
- **Asphalt** (color, normal, roughness): weathered Japanese mountain-road aggregate, tire wear tracks, white edge lines, amber dashed centerline, damp wet-patch roughness variation
- **Grass** (color, normal, roughness): layered organic blades, clover/moss breakup, warm-cool tonal variation
- **Soil / Gravel** (color, normal, roughness): compacted earth, pebbles, subtle dampness patches
- **Rock / Granite** (color, normal, roughness): fractured mineral grain, stratified cracks, crevice darkening
- **Bark** (color, normal, roughness): vertical fibrous cedar/maple ridges and grooves
- **Wood / Timber** (color, normal, roughness): warm rural cedar siding grain and plank seams
- **Roof Tiles (Kawara)** (color, normal, roughness): scalloped dark slate Japanese ceramic roof tiles
- **Plaster (Shikkui)** (color, normal, roughness): fine matte lime-plaster wall micro-relief
- **Foliage Cutout Cards** (sRGB + alpha cutout): cedar needle sprays, broadleaf sakura/maple clusters, bamboo leaf fans, wildflower/grass tufts

## Audio
- Ambient wind, leaf rustle, birdsong, crickets, and engine synthesis are generated procedurally in-browser via the Web Audio API. Local music files chosen by the user play strictly client-side.

## Libraries
- **Three.js `r170`** (`https://unpkg.com/three@0.170.0/`) — MIT License
