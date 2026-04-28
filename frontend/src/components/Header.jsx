import React from 'react';

export default function Header({ isHealthy }) {
  return (
    <header className="header" id="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1>✈️ AirFoil <span>Optimizer</span></h1>
      <div className="health-status" style={{ fontSize: '0.9rem', color: isHealthy ? '#10b981' : '#ef4444' }}>
        Backend: {isHealthy ? 'Connected ✅' : 'Disconnected ❌'}
      </div>
    </header>
  );
}
