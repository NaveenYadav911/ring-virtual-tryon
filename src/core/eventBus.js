// ─── EventBus ─────────────────────────────────────────────────────────────────

class EventBus {
  constructor() { this._map = new Map(); }

  on(event, cb) {
    if (!this._map.has(event)) this._map.set(event, new Set());
    this._map.get(event).add(cb);
    return () => this._map.get(event)?.delete(cb); // returns unsubscribe fn
  }

  off(event, cb) { this._map.get(event)?.delete(cb); }

  emit(event, data) { this._map.get(event)?.forEach(cb => cb(data)); }
}

export const eventBus = new EventBus();

export const EVENTS = {
  // Camera
  CAMERA_READY: 'camera:ready',
  CAMERA_ERROR: 'camera:error',
  // Tracking
  HAND_DETECTED: 'hand:detected',
  HAND_LOST:     'hand:lost',
  LANDMARKS_UPDATE: 'landmarks:update',
  // Ring
  RING_SELECTED: 'ring:selected',
  RING_LOADED:   'ring:loaded',
  RING_LOAD_ERROR: 'ring:loadError',
  // UI
  SIZE_CHANGED:  'size:changed',
  STATE_CHANGED: 'state:changed',
  // Performance
  PERF_UPDATE:   'perf:update',
  // Errors
  APP_ERROR:     'app:error',
};
