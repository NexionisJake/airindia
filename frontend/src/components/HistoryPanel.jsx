import React from 'react';
import './HistoryPanel.css';

const HistoryPanel = ({ history, onLoadHistory }) => {
  if (!history || history.length === 0) return null;

  return (
    <div className="glass-panel history-panel">
      <h3>Recent Optimizations</h3>
      <ul className="history-list">
        {history.map((item, idx) => (
          <li key={idx} className="history-item" onClick={() => onLoadHistory(item.params)}>
            <div className="history-meta">
              <span className="history-time">{new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
              <span className="history-mission">{item.params.mission_type}</span>
            </div>
            <div className="history-result">
              <strong>1st:</strong> {item.topAirfoil}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default React.memo(HistoryPanel);
