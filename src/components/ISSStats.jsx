// src/components/ISSStats.jsx
import React from 'react';
import { formatSpeed } from '../utils/formatters';

export default function ISSStats({ data, historyCount, onRefresh, autoRefresh, setAutoRefresh }) {
  if (!data) return null;

  return (
    <div className="flex flex-col mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold dark:text-white">ISS Live Tracking</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={onRefresh}
            className="px-4 py-2 text-sm font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
          >
            Refresh Now
          </button>
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors border ${
              autoRefresh 
                ? 'bg-brand/10 text-brand border-brand/20 dark:bg-brand/20 dark:text-brand-300'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700'
            }`}
          >
            Auto-Refresh: {autoRefresh ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Latitude / Longitude" value={`${data.latitude.toFixed(3)}, ${data.longitude.toFixed(3)}`} />
        <StatCard title="Speed" value={`${formatSpeed(data.speed)} km/h`} />
        <StatCard title="Nearest Place" value={data.nearestPlace} />
        <StatCard title="Tracked Positions" value={historyCount} />
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="glass-card p-4 rounded-xl flex flex-col justify-center">
      <span className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">{title}</span>
      <span className="text-lg font-bold text-slate-800 dark:text-white truncate">{value}</span>
    </div>
  );
}
