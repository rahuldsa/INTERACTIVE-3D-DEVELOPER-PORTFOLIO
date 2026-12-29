# Rahul Gupta — Interactive Developer Workspace

An interactive portfolio built with React, Vite, React Three Fiber and Drei. The office is composed of procedural Three.js geometry; it does not depend on unavailable GLB/GLTF assets. A traditional, accessible portfolio view is available from the welcome screen and is used automatically when WebGL 2 is unavailable.

## Run locally

Requirements: Node.js 20+ and npm.

```powershell
npm install
npm run dev
```

The client runs at `http://localhost:5181` to avoid colliding with the existing portfolio preview on port 5173. If 5181 is in use, Vite selects the next available port. Use `npm run dev:client` to start the client directly.

## Workspace controls

- Drag to orbit; scroll or pinch to zoom.
- Select an office object or use the on-screen navigation to open a portfolio panel.
- `Escape` closes the active panel; `R` resets the camera; `1`–`5` open About, Projects, Skills, Experience, and Contact.
- The toolbar includes fullscreen, optional interface sounds (off by default), reset view, and the traditional portfolio.
- Reduced-motion preferences shorten camera transitions. On narrow screens the scene uses a lower pixel ratio and touch-friendly navigation.

## Update portfolio content

The portfolio content is kept separate from UI and scene code:

- `client/src/data/profile.js` — introduction and external profile/contact links.
- `client/src/data/projects.js` — project descriptions, technologies, GitHub repositories, and live URLs.
- `client/src/data/skills.js` — skill groups and descriptions.
- `client/src/data/experience.js` — work timeline and education.
- `client/src/data/personal.js` — descriptions for the desk objects.

The contact form validates with Zod and opens a prefilled message in the visitor's email application (`mailto:`); it does not send or store messages on a server.

## Architecture

```text
client/src/
  data/                 Editable portfolio content
  portfolio/
    components/         Loading, welcome, panels, HUD, contact form, 2D view
    three/
      objects/          Desk, monitor, shelf, career board, personal objects
      CameraController.jsx
      Lighting.jsx
      OfficeEnvironment.jsx
      WorkspaceScene.jsx
```

The existing `server/` workspace is retained from the prior Nexora scaffold and is not required by this portfolio. `npm run dev` starts only the portfolio client; `npm run server:start` starts that legacy health API. No portfolio content or contact submissions are sent to it.

## Scene and fallback

Desk furniture, computer, bookshelf, career board, plants, lighting and room geometry are generated in code with Three.js meshes and materials. Object selection uses accessible HUD controls as an equivalent input path, and the 2D view exposes the same profile sections without WebGL. Project preview images were not present in the workspace, so cards use original typographic/abstract previews rather than presenting unrelated stock imagery as screenshots.

## Build

```powershell
npm run build
```
