# New-Game — Three.js

A fresh, modular Three.js browser-game starter. Existing project files are not replaced by this starter.

## Run
Open this repository with a local development server (for example VS Code Live Server). ES modules and GLB loading should be tested over HTTP, not by opening the HTML file directly.

## Controls
- W / A / S / D or arrow keys: move the placeholder player
- H: hide/show the status label

## Structure
- `index.html`: browser entry page and import map
- `src/main.js`: app bootstrap and render loop
- `src/world/`: terrain, roads, sky and lighting
- `src/player/`: player and keyboard controls
- `src/camera/`: game camera
- `src/buildings/`: GLB shop loader
- `src/systems/`: reusable game systems
- `src/ui/`: interface logic
- `assets/`: add Blender-exported GLB models and textures here

Three.js is loaded from jsDelivr using an import map. Keep each feature in its own module as the game grows.
