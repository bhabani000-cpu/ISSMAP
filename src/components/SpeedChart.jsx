// src/components/SpeedChart.jsx
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function SpeedChart({ data }) {
  // If we don't have enough data points, we can still render what we have
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-500">
        Waiting for speed data...
      </div>
    );
  }

  // Calculate min and max for dynamic Y-axis bounds to make the chart look active
  const speeds = data.map(d => d.speed);
  const minSpeed = Math.floor(Math.min(...speeds) - 100);
  const maxSpeed = Math.ceil(Math.max(...speeds) + 100);

  return (
    <div className="w-full h-full min-h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 12, fill: '#64748b' }} 
            angle={-45} 
            textAnchor="end"
            height={60}
          />
          <YAxis 
            domain={[minSpeed, maxSpeed]} 
            tick={{ fontSize: 12, fill: '#64748b' }}
            tickFormatter={(val) => val.toLocaleString()}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            labelStyle={{ fontWeight: 'bold', color: '#0f172a' }}
            formatter={(value) => [`${value.toFixed(2)} km/h`, 'Speed']}
          />
          <Line 
            type="monotone" 
            dataKey="speed" 
            stroke="#ef4444" 
            strokeWidth={2}
            dot={{ r: 3, fill: '#ef4444' }}
            activeDot={{ r: 6 }} 
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
