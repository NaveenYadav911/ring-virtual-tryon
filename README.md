# 💍 VYOM — 3D Virtual Ring Try-On

An ultra-responsive, high-performance web application for real-time 3D Virtual Ring Try-On. Built with **React**, **Three.js**, and **Google MediaPipe Hand Landmarker**, featuring 1-Euro Filter landmark smoothing, PBR studio lighting, and zero-crop camera aspect ratio calibration.

---

## ✨ Key Features

- **Real-Time Hand Tracking**: Uses `@mediapipe/tasks-vision` to detect 21 3D hand landmarks directly in the browser via WebRTC webcam stream.
- **Jitter-Free Landmark Smoothing**: Implements a **1-Euro Filter** on ring finger joints (MCP #13 & PIP #14) for smooth 60fps tracking without lag or jitter.
- **Orthonormal Basis Ring Alignment**: Automatically transforms ring position (midpoint between MCP & PIP) and quaternion orientation (aligning local Y-axis with finger forward vector).
- **Blender Z-up GLB Support**: Out-of-the-box support for Blender GLB exports with automatic bounding box auto-centering and real-world metric scaling (`innerDiameterMm`).
- **Uncropped Camera Aspect Ratio Fit**: Dynamically resizes the viewport wrapper to match the native camera aspect ratio (letterboxed/pillarboxed) with 1:1 landmark skeleton alignment.
- **PBR Metallic & Gem Rendering**: Three.js WebGL renderer with ACESFilmic tone mapping, PCF soft shadow maps, and environment map reflection intensity (`envMapIntensity = 1.5`).
- **Luxury Dark & Gold UI**: Glassmorphic control panel with 10-ring collection selector, real-time FPS monitor, ring scale adjustment slider, and skeleton debug toggle.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18 + Vite | Modular UI component architecture & fast HMR |
| **3D Rendering** | Three.js | WebGL scene, PBR materials, GLTFLoader, camera rig |
| **Hand Tracking** | MediaPipe Hand Landmarker | Real-time 21 3D hand landmark detection |
| **Smoothing Filter** | 1-Euro Filter | Adaptive low-pass filtering for joint positions |
| **Styling** | Vanilla CSS | Dark & Gold glassmorphism & responsive layout |

---

## 📁 Project Structure

```text
ring-virtual-tryon/
├── public/
│   ├── data/
│   │   └── rings.json             # Ring collection metadata (ID, price, diameter, GLB path)
│   └── models/
│       └── rings/
│           └── ring_001.glb       # Reference 3D GLB model
├── src/
│   ├── camera/
│   │   ├── cameraService.js       # WebRTC getUserMedia manager
│   │   └── cameraCalibration.js   # FOV & aspect ratio calibration
│   ├── config/
│   │   ├── rendering.js           # Three.js FOV, pixel ratio & shadow settings
│   │   ├── ring.js                # Hole axis, position blend & lerp settings
│   │   └── tracking.js            # MediaPipe model paths & landmark indices
│   ├── core/
│   │   ├── eventBus.js            # Typed global pub/sub event system
│   │   ├── stateManager.js        # Central application state manager
│   │   └── tryonManager.js        # Core lifecycle orchestrator
│   ├── rendering/
│   │   ├── cameraRig.js           # PerspectiveCamera rig
│   │   ├── lighting.js            # PBR directional & ambient lights
│   │   ├── rendererManager.js     # WebGLRenderer configuration
│   │   ├── sceneManager.js        # Three.js scene container
│   │   └── viewportManager.js     # Aspect ratio video-wrapper fitting
│   ├── ring/
│   │   ├── ringLoader.js          # GLTFLoader with LRU cache & auto-centering
│   │   ├── ringManager.js         # Ring mesh placement & visibility update
│   │   ├── ringMeasurements.js    # Metric scaling based on inner diameter
│   │   └── ringTransform.js       # Midpoint position & quaternion basis
│   ├── tracking/
│   │   ├── coordinateMapper.js    # Normalized landmark to Three.js unprojection
│   │   ├── fingerDetection.js     # Ring finger joint extraction (13 & 14)
│   │   ├── handLandmarker.js      # MediaPipe HandLandmarker wrapper
│   │   ├── handSmoothing.js       # 1-Euro Filter implementation
│   │   └── landmarkUtils.js       # Palm normal calculation & debug skeleton
│   ├── ui/
│   │   ├── adjustmentControls.jsx # Landmark skeleton toggle
│   │   ├── ringSelector.jsx       # Ring collection cards grid
│   │   └── sizeControl.jsx        # Ring scale slider
│   ├── app.jsx                    # Main React layout component
│   ├── index.css                  # Glassmorphic CSS design system
│   └── main.jsx                   # React DOM root entry
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/NaveenYadav911/ring-virtual-tryon.git
   cd ring-virtual-tryon
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173/`. Allow camera permissions when prompted.

---

## 💍 3D Model Guidelines

When adding custom ring models (`.glb` / `.gltf`):
1. Export from Blender with **Z-up** orientation (hole axis aligned to local Y in Three.js).
2. Measure the exact **inner diameter in millimetres** (e.g. `17.96mm`).
3. Add an entry to `public/data/rings.json`:
   ```json
   {
     "id": "ring_001",
     "name": "Solitaire Diamond Gold",
     "category": "Engagement",
     "price": 1250,
     "modelPath": "/models/rings/ring_001.glb",
     "thumbnail": "/textures/thumbnails/ring_001.png",
     "innerDiameterMm": 17.96,
     "material": "18K Yellow Gold"
   }
   ```

---

## 📄 License

MIT License © 2026 Naveen Yadav
