import React, { useState } from 'react';
import { stateManager } from '../core/stateManager';

export function SizeControl() {
  const [scale, setScale] = useState(1.0);

  const handleChange = (e) => {
    const val = parseFloat(e.target.value);
    setScale(val);
    stateManager.setSizeAdjust(val);
  };

  return (
    <div className="control-group">
      <div className="control-label">
        <span>Ring Scale Adjustment</span>
        <span>{Math.round(scale * 100)}%</span>
      </div>
      <input
        type="range"
        min="0.5"
        max="1.5"
        step="0.05"
        value={scale}
        onChange={handleChange}
      />
    </div>
  );
}
