import React, { useEffect, useRef, useState } from 'react';
import { TryonManager } from './core/tryonManager';
import { RingSelector } from './ui/ringSelector';
import { SizeControl } from './ui/sizeControl';
import { AdjustmentControls } from './ui/adjustmentControls';
import { eventBus, EVENTS } from './core/eventBus';

export function App() {
  const containerRef = useRef(null);
  const videoWrapperRef = useRef(null);
  const videoRef = useRef(null);
  const webglCanvasRef = useRef(null);
  const overlayCanvasRef = useRef(null);

  const [tryonInstance, setTryonInstance] = useState(null);
  const [appState, setAppState] = useState('INITIALIZING');
  const [fps, setFps] = useState(0);

  useEffect(() => {
    const manager = new TryonManager();
    setTryonInstance(manager);

    if (
      containerRef.current &&
      videoWrapperRef.current &&
      videoRef.current &&
      webglCanvasRef.current &&
      overlayCanvasRef.current
    ) {
      manager.initialize({
        container: containerRef.current,
        videoWrapper: videoWrapperRef.current,
        videoElement: videoRef.current,
        webglCanvas: webglCanvasRef.current,
        overlayCanvas: overlayCanvasRef.current,
      });
    }

    const unsubState = eventBus.on(EVENTS.STATE_CHANGED, ({ state }) => setAppState(state));
    const unsubPerf = eventBus.on(EVENTS.PERF_UPDATE, ({ fps }) => setFps(fps));

    return () => {
      unsubState();
      unsubPerf();
      manager.dispose();
    };
  }, []);

  const handleToggleSkeleton = (enabled) => {
    if (tryonInstance) {
      tryonInstance.toggleDebugOverlay(enabled);
    }
  };

  return (
    <div className="app-container">
      {/* Camera & 3D WebGL Canvas Area */}
      <div className="viewport-container" ref={containerRef}>
        <div className="top-bar">
          <span className="brand-title">VYOM 3D RING TRY-ON</span>
          <span className={`status-badge ${appState === 'TRACKING' ? 'tracking' : ''}`}>
            {appState} ({fps} FPS)
          </span>
        </div>

        <div className="video-wrapper" ref={videoWrapperRef}>
          <video ref={videoRef} className="camera-feed" playsInline muted></video>
          <canvas ref={webglCanvasRef} className="webgl-canvas"></canvas>
          <canvas ref={overlayCanvasRef} className="overlay-canvas"></canvas>
        </div>
      </div>

      {/* Control Panel Sidebar */}
      <div className="sidebar-panel">
        <RingSelector />
        <SizeControl />
        <AdjustmentControls onToggleSkeleton={handleToggleSkeleton} />
      </div>
    </div>
  );
}
