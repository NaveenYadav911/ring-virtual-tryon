import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Only add COOP/COEP if MediaPipe WASM requires SharedArrayBuffer.
    // Leaving commented out until confirmed needed.
    // headers: {
    //   'Cross-Origin-Opener-Policy': 'same-origin',
    //   'Cross-Origin-Embedder-Policy': 'require-corp',
    // },
  },
  optimizeDeps: {
    exclude: ['@mediapipe/tasks-vision'],
  },
  assetsInclude: ['**/*.glb', '**/*.hdr', '**/*.exr', '**/*.task'],
});
