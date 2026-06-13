import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function MetricCard({ title, value, icon: Icon, description, trend, trendType = 'positive', isCurrency = false }) {
  const formattedValue = isCurrency 
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
    : new Intl.NumberFormat('en-IN').format(value);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-premium hover:shadow-premium-hover hover:border-indigo-500/20 dark:hover:border-indigo-500/30 transition-all duration-300">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          {title}
        </span>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          <Icon size={20} />
        </div>
      </div>
      
      <div className="mt-4">
        <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {formattedValue}
        </h3>
        
        {(trend || description) && (
          <div className="flex items-center mt-2 space-x-1.5">
            {trend && (
              <span className={`flex items-center text-xs font-semibold px-1.5 py-0.5 rounded ${
                trendType === 'positive' 
                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400' 
                  : 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400'
              }`}>
                {trendType === 'positive' ? <TrendingUp size={10} className="mr-0.5" /> : <TrendingDown size={10} className="mr-0.5" />}
                {trend}
              </span>
            )}
            {description && (
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {description}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
