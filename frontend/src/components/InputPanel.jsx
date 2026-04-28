import React from 'react';
import Slider from './Slider';
import { Info } from 'lucide-react';
import './InputPanel.css';

const InputPanel = ({ 
  missionType, setMissionType, 
  targetCl, setTargetCl, 
  reynolds, setReynolds, 
  alpha, setAlpha, 
  onOptimize,
  isLoading,
  categories
}) => {
  const formatRe = (val) => {
    if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
    if (val >= 1000) return (val / 1000).toFixed(0) + 'K';
    return val;
  };

  const isUnrealistic = targetCl > 1.2 && reynolds < 200000;

  return (
    <div className="glass-panel input-panel" id="input-panel">
      <div className="form-group tooltip-container">
        <label htmlFor="mission-type">
          Mission Type <Info size={14} className="info-icon" title="Select the primary flight profile to prioritize the appropriate metric (e.g. Endurance prioritizes L/D)" />
        </label>
        <select 
          id="mission-type" 
          className="custom-select"
          value={missionType}
          onChange={(e) => setMissionType(e.target.value)}
        >
          {categories && categories.length > 0 ? (
            categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))
          ) : (
            <option value="Endurance (UAV)">Endurance (UAV)</option>
          )}
        </select>
      </div>

      <Slider 
        id="target-cl"
        label={<span>Target Cl <Info size={14} className="info-icon" title="Lift Coefficient: Amount of lift required. High Cl means more lift needed." /></span>}
        value={targetCl}
        min={0.0}
        max={2.0}
        step={0.01}
        onChange={setTargetCl}
        formatValue={(v) => v.toFixed(2)}
      />

      <Slider 
        id="reynolds"
        label={<span>Reynolds Number <Info size={14} className="info-icon" title="Indicates fluid flow dynamics. Higher values typically mean faster speeds or larger aircraft." /></span>}
        value={reynolds}
        min={50000}
        max={10000000}
        step={50000}
        onChange={setReynolds}
        formatValue={formatRe}
      />

      <Slider 
        id="alpha"
        label={<span>Angle of Attack <Info size={14} className="info-icon" title="The angle between the airfoil chord line and the oncoming air. High alpha can lead to stall." /></span>}
        value={alpha}
        min={-5}
        max={20}
        step={0.5}
        onChange={setAlpha}
        formatValue={(v) => v.toFixed(1) + '°'}
      />

      {isUnrealistic && (
        <div className="validation-warning">
          ⚠️ High Cl at low Reynolds Number may yield unreliable predictions (stall conditions).
        </div>
      )}

      <button 
        id="optimize-btn" 
        className={`optimize-btn ${isLoading ? 'loading' : ''}`}
        onClick={onOptimize}
        disabled={isLoading}
      >
        {isLoading ? 'OPTIMIZING...' : 'OPTIMIZE'}
      </button>
    </div>
  );
};

export default React.memo(InputPanel);
