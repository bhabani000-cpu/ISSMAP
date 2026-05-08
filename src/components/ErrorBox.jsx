// src/components/ErrorBox.jsx
import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorBox({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
      <AlertCircle className="w-10 h-10 text-red-500 mb-3" />
      <h3 className="text-lg font-semibold text-red-700 dark:text-red-400">Oops! Something went wrong</h3>
      <p className="text-red-600 dark:text-red-300 text-center mt-2 max-w-md">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 bg-red-100 hover:bg-red-200 dark:bg-red-900/40 dark:hover:bg-red-800/60 text-red-700 dark:text-red-300 rounded-lg flex items-center gap-2 transition-colors"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      )}
    </div>
  );
}
