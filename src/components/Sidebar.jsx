import React from 'react';
import { 
  LayoutDashboard, 
  Sparkles, 
  Users, 
  Megaphone, 
  BarChart3, 
  Network,
  PlaneTakeoff
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'agent', name: 'AI Growth Agent', icon: Sparkles, badge: 'Hero' },
  { id: 'customers', name: 'Customers', icon: Users },
  { id: 'campaigns', name: 'Campaigns', icon: Megaphone },
  { id: 'analytics', name: 'Analytics', icon: BarChart3 },
  { id: 'architecture', name: 'Architecture', icon: Network }
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col h-full z-20">
      {/* Brand Logo */}
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center space-x-3">
        <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-md shadow-indigo-500/20">
          <PlaneTakeoff size={20} className="transform -rotate-12" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight tracking-tight text-slate-800 dark:text-white">
            GrowthPilot<span className="text-indigo-500">.AI</span>
          </h1>
          <span className="text-xs text-slate-400 dark:text-slate-500 font-medium tracking-wider uppercase">
            Marketing Agent
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto custom-scrollbar">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/45 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon size={18} className={`mr-3 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
              <span className="flex-1 text-left">{item.name}</span>
              {item.badge && (
                <span className="ml-2 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-indigo-600 bg-indigo-100 dark:text-indigo-300 dark:bg-indigo-950/80 rounded uppercase">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer / User Profile Profile */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center font-semibold text-sm shadow">
              MK
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
              Marketer Account
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 truncate">
              growthpilot.ai/corp
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
