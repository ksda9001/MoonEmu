# MoonEmu

English · [简体中文](README.md)

A static Three.js interactive Moon experience with an orbitable, zoomable lunar model, directional lighting, cinematic tone mapping and a slowly drifting star field.

## Interactions

- Drag to orbit and scroll to zoom; touch gestures are handled by OrbitControls.
- The Moon and star field rotate slowly. The scene adapts to window resizing.

## Local preview

Use a WebGL-capable browser and a network that can load external resources. Run any static server from the repository root, for example:

```bash
python -m http.server 8000
``

Open http://127.0.0.1:8000/. No npm install or build step is required.

## Source and assets

- [index.html](index.html): entry point, resources and loading indicator.
- [app.js](app.js): Three.js scene, lighting, Moon, star field and interactions.
- [style.css](style.css): full-screen layout.

Three.js r128 and OrbitControls are loaded from CDNs; the lunar texture comes from the [Three.js example assets](https://github.com/mrdoob/three.js/tree/master/examples/textures/planets). Offline or unavailable third-party resources may prevent rendering. This is an artistic visualization, not an accurate astronomical simulator.

## License

No standalone repository LICENSE was found. Check the code and external texture/dependency licenses separately before redistribution.
