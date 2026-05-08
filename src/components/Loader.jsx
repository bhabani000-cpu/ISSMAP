// src/components/Loader.jsx
import React from 'react';

export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 w-full h-full min-h-[200px]">
      <div className="w-10 h-10 border-4 border-slate-200 border-t-brand rounded-full animate-spin"></div>
      <p className="mt-4 text-slate-500 font-medium animate-pulse">{text}</p>
    </div>
  );
}
