import React, { useState } from 'react';
import imageMap from '../assets/imageMap.json';
import './ResultsTable.css';

const ResultsTable = ({ results, isLoading }) => {
  const [selectedAirfoil, setSelectedAirfoil] = useState(null);

  if (isLoading) {
    return (
      <div className="glass-panel results-panel flex-center" id="results-panel">
        <div className="loader"></div>
        <p>Analyzing aerodynamic profiles...</p>
      </div>
    );
  }

  if (!results || results.length === 0) {
    return (
      <div className="glass-panel results-panel flex-center empty-state" id="results-panel">
        <div className="empty-icon">✈️</div>
        <h3>Ready for Takeoff</h3>
        <p>Configure your mission parameters and click Optimize to find your ideal airfoil.</p>
      </div>
    );
  }

  const getMedal = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <div className="glass-panel results-panel" id="results-panel">
      <h2>Top Recommended Airfoils</h2>
      <div className="table-container">
        <table className="results-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Predicted Cl</th>
              <th>Predicted Cd</th>
              <th>L/D Efficiency</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {results.map((item, index) => (
              <React.Fragment key={item.name}>
                <tr 
                  style={{ animationDelay: `${index * 0.1}s`, cursor: 'pointer' }}
                  onClick={() => setSelectedAirfoil(selectedAirfoil === item.name ? null : item.name)}
                  className={selectedAirfoil === item.name ? 'selected-row' : ''}
                  title="Click to view details"
                >
                  <td className="rank-cell">{getMedal(item.rank)}</td>
                  <td className="name-cell">{item.name}</td>
                  <td>{item.predicted_cl.toFixed(3)}</td>
                  <td>{item.predicted_cd.toFixed(4)}</td>
                  <td className="efficiency-cell">{item.efficiency_ld.toFixed(1)}</td>
                  <td>
                    <span className="category-badge">{item.category}</span>
                  </td>
                </tr>
                {selectedAirfoil === item.name && (
                  <tr className="detail-row">
                    <td colSpan="6">
                      <div className="detail-card">
                        <div className="detail-header">
                          <h4>{item.name} Profile Details</h4>
                          <button onClick={() => setSelectedAirfoil(null)}>×</button>
                        </div>
                        <div className="detail-content-wrapper">
                          <div className="detail-body">
                            <p><strong>Primary Use Case:</strong> Ideal for {item.category} operations.</p>
                            <p><strong>Lift-to-Drag Ratio:</strong> Extremely efficient at {item.efficiency_ld.toFixed(1)} under current conditions.</p>
                            <p><strong>Aerodynamic Signature:</strong> Low drag coefficient ({item.predicted_cd.toFixed(5)}) allows for sustained energy retention.</p>
                          </div>
                          {imageMap[item.name] && imageMap[item.name].length > 0 && (
                            <div className="detail-images">
                              {imageMap[item.name].map((imgPath, i) => (
                                <div key={i} className="airfoil-image-container">
                                  <img src={imgPath} alt={`${item.name} visualization ${i+1}`} className="airfoil-image" />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default React.memo(ResultsTable);
