import React, { useEffect, useState } from 'react';
import { Sun, Moon, RefreshCw, Radio, CheckCircle, AlertTriangle } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Header({ title, isDark, toggleTheme, simulatorActive, simulatorProgress }) {
  const [healthStatus, setHealthStatus] = useState('checking');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch(`${API_BASE}/health`);
        if (res.ok) {
          setHealthStatus('healthy');
        } else {
          setHealthStatus('error');
        }
      } catch (e) {
        setHealthStatus('error');
      }
    };
    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Check every 30s
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 flex items-center justify-between z-10">
      {/* Title */}
      <div className="flex items-center space-x-3">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">
          {title}
        </h2>
        
        {/* Simulator active alert */}
        {simulatorActive && (
          <div className="flex items-center space-x-1 px-2.5 py-1 text-xs font-medium bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 rounded-full border border-emerald-100 dark:border-emerald-900/30 animate-pulse">
            <Radio size={12} className="animate-spin" />
            <span>Campaign Simulator Active ({simulatorProgress.percent}%)</span>
          </div>
        )}
      </div>

      {/* Utility Actions */}
      <div className="flex items-center space-x-4">
        {/* API Health indicator */}
        <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full border border-slate-100 dark:border-slate-800 text-xs">
          {healthStatus === 'healthy' ? (
            <>
              <CheckCircle size={12} className="text-emerald-500" />
              <span className="text-slate-500 dark:text-slate-400">Services Online</span>
            </>
          ) : healthStatus === 'error' ? (
            <>
              <AlertTriangle size={12} className="text-amber-500 animate-bounce" />
              <span className="text-amber-600 dark:text-amber-400 font-semibold">Backend Offline</span>
            </>
          ) : (
            <>
              <RefreshCw size={12} className="text-slate-400 animate-spin" />
              <span className="text-slate-400">Connecting...</span>
            </>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition"
          aria-label="Toggle Theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Date Display */}
        <div className="text-right hidden sm:block">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {new Date().toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}
          </p>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-medium tracking-wider">
            UTC Time
          </p>
        </div>
      </div>
    </header>
  );
}
