import { eventBus, EVENTS } from './eventBus.js';

export const APP_STATES = {
  INITIALIZING:    'INITIALIZING',
  CAMERA_REQUEST:  'CAMERA_REQUEST',
  LOADING_MODEL:   'LOADING_MODEL',
  READY:           'READY',
  TRACKING:        'TRACKING',
  NO_HAND:         'NO_HAND',
  ERROR:           'ERROR',
};

class StateManager {
  constructor() {
    this._appState    = APP_STATES.INITIALIZING;
    this._ringId      = null;
    this._sizeAdjust  = 1.0;
    this._landmarks   = null;
    this._handedness  = null;
    this._fps         = 0;
  }

  // ── Getters ─────────────────────────────────────────────────────────────────
  get appState()     { return this._appState; }
  get ringId()       { return this._ringId; }
  get sizeAdjust()   { return this._sizeAdjust; }
  get landmarks()    { return this._landmarks; }
  get fps()          { return this._fps; }

  // ── Setters ─────────────────────────────────────────────────────────────────
  setAppState(next) {
    if (this._appState === next) return;
    this._appState = next;
    eventBus.emit(EVENTS.STATE_CHANGED, { state: next });
  }

  setLandmarks(landmarks, handedness) {
    this._landmarks  = landmarks;
    this._handedness = handedness;
    eventBus.emit(EVENTS.LANDMARKS_UPDATE, { landmarks, handedness });
  }

  clearLandmarks() {
    this._landmarks  = null;
    this._handedness = null;
  }

  selectRing(ringId) {
    this._ringId = ringId;
    eventBus.emit(EVENTS.RING_SELECTED, { ringId });
  }

  setSizeAdjust(value) {
    this._sizeAdjust = Math.max(0.5, Math.min(2.0, value));
    eventBus.emit(EVENTS.SIZE_CHANGED, { value: this._sizeAdjust });
  }

  setFPS(fps) {
    this._fps = fps;
    eventBus.emit(EVENTS.PERF_UPDATE, { fps });
  }
}

export const stateManager = new StateManager();
