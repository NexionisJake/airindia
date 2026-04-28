import React from 'react';
import './Slider.css';

export default function Slider({ id, label, value, min, max, step, onChange, formatValue }) {
  return (
    <div className="slider-container">
      <div className="slider-header">
        <label htmlFor={id}>{label}</label>
        <span className="slider-value">{formatValue ? formatValue(value) : value}</span>
      </div>
      <input
        type="range"
        id={id}
        className="custom-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}
