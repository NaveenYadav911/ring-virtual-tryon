import React, { useState } from 'react';

export function AdjustmentControls({ onToggleSkeleton }) {
  const [showSkeleton, setShowSkeleton] = useState(true);

  const handleToggle = (e) => {
    const checked = e.target.checked;
    setShowSkeleton(checked);
    if (onToggleSkeleton) onToggleSkeleton(checked);
  };

  return (
    <div className="control-group">
      <div className="panel-section-title">Debug & Viewport</div>
      <div className="toggle-row">
        <span>Hand Landmark Skeleton</span>
        <input type="checkbox" checked={showSkeleton} onChange={handleToggle} />
      </div>
    </div>
  );
}
