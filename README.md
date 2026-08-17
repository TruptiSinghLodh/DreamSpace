# DreamSpace — Skeleton (Part 0)

## Setup

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## What's here

- `src/App.jsx` — routes for all six screens
- `src/pages/*.jsx` — one placeholder page per screen, each with a comment
  noting which build "Part" fills it in
- `src/pages/Editor3D.jsx` — has a minimal *working* Three.js scene (an
  orange cube + grid you can orbit around) so you can confirm the 3D stack
  is wired up correctly before building anything real
- `src/firebase.js` — drop in your own Firebase project config here
  (create a free project at https://console.firebase.google.com, enable
  Authentication + Firestore)

## Build order

1. Auth & dashboard (Login.jsx, Dashboard.jsx) — wire up Firebase Auth
2. Room planner form (RoomPlanner.jsx) — save answers to Firestore as JSON
3. Furniture catalog (FurniturePicker.jsx)
4. Real 3D scene renderer in Editor3D.jsx, replacing the placeholder cube
   with a room built from the saved JSON
5. Drag-to-place with TransformControls in Editor3D.jsx
6. Walkthrough.jsx — swap in PointerLockControls
7. Parametric object builder
8. Export (screenshot/video)
9. AI suggestions (optional, last)

Click between all six routes once `npm run dev` is running — if they all
load (even blank), Part 0 is done.