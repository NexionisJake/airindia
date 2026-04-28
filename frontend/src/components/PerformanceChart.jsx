import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceChart = ({ results }) => {
  if (!results || results.length === 0) return null;

  const data = results.map((item) => ({
    name: item.name,
    Cl: item.predicted_cl,
    Cd: item.predicted_cd * 10, // Scaled for visibility alongside Cl
    'L/D': item.efficiency_ld / 10 // Scaled down to fit
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel" style={{ padding: '10px', fontSize: '0.9rem', backgroundColor: 'rgba(16, 22, 58, 0.95)' }}>
          <p style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}>{label}</p>
          <p style={{ color: payload[0].color, margin: 0 }}>Predicted Cl: {payload[0].value.toFixed(3)}</p>
          <p style={{ color: payload[1].color, margin: 0 }}>Predicted Cd: {(payload[1].value / 10).toFixed(4)}</p>
          <p style={{ color: payload[2].color, margin: 0 }}>L/D Efficiency: {(payload[2].value * 10).toFixed(1)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container glass-panel" style={{ marginTop: '2rem', height: '350px', animation: 'slideIn 0.8s ease forwards' }}>
      <h3 style={{ marginTop: 0, marginBottom: '1rem', color: 'var(--accent-cyan)' }}>Performance Comparison</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="name" stroke="var(--text-secondary)" />
          <YAxis stroke="var(--text-secondary)" />
          <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
          <Legend />
          <Bar dataKey="Cl" name="Lift (Cl)" fill="#00d4ff" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Cd" name="Drag (Cd x10)" fill="#ef4444" radius={[4, 4, 0, 0]} />
          <Bar dataKey="L/D" name="Efficiency (L/D ÷10)" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default React.memo(PerformanceChart);
