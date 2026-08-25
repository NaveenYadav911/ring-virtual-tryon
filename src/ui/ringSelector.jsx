import React, { useEffect, useState } from 'react';
import { stateManager } from '../core/stateManager';

export function RingSelector() {
  const [rings, setRings] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetch('/data/rings.json')
      .then((res) => res.json())
      .then((data) => {
        setRings(data);
        if (data.length > 0) {
          setSelectedId(data[0].id);
          stateManager.selectRing(data[0].id);
        }
      })
      .catch((err) => console.error('Failed to fetch rings:', err));
  }, []);

  const handleSelect = (ring) => {
    setSelectedId(ring.id);
    stateManager.selectRing(ring.id);
  };

  return (
    <div className="ring-selector-container">
      <div className="panel-section-title">Collection (10 Rings)</div>
      <div className="ring-grid">
        {rings.map((ring) => (
          <div
            key={ring.id}
            className={`ring-card ${selectedId === ring.id ? 'selected' : ''}`}
            onClick={() => handleSelect(ring)}
          >
            <div className="ring-card-name">{ring.name}</div>
            <div className="ring-card-price">${ring.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
