import React from 'react';
import { 
  Network, 
  Workflow, 
  Database, 
  Cpu, 
  Compass, 
  PhoneCall, 
  TrendingUp, 
  ArrowRight,
  Sparkles,
  Server
} from 'lucide-react';

export default function Architecture() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-8 h-full overflow-y-auto custom-scrollbar">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-850 dark:text-white">
          System Architecture
        </h2>
        <p className="text-xs text-slate-450 mt-1">
          Detailed overview of GrowthPilot's event-driven campaign execution pipeline
        </p>
      </div>

      {/* Visual Animated Diagram */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-6 shadow-premium relative overflow-hidden">
        {/* Background Grid Accent */}
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center justify-center p-8 space-y-12 min-h-[500px]">
          
          {/* Row 1: Frontend Client */}
          <div className="w-64 bg-white/80 dark:bg-slate-950/45 border-2 border-indigo-500/30 dark:border-indigo-500/40 p-4 rounded-2xl shadow-lg hover:shadow-indigo-500/10 transition text-center relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Client UI
            </div>
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl text-indigo-600 dark:text-indigo-400 w-fit mx-auto mb-2">
              <Compass size={20} />
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">React Frontend App</h4>
            <p className="text-[10px] text-slate-450 mt-1">Vite + Tailwind CSS + Recharts Dashboard</p>
          </div>

          {/* SVG Connector Lines Overlay */}
          <div className="absolute inset-0 pointer-events-none hidden md:block">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              {/* Lines from Frontend (around x=50% y=20%) to Backend (around x=50% y=50%) */}
              <line x1="50%" y1="140" x2="50%" y2="240" stroke="#6366f1" strokeWidth="2" className="flow-animate" strokeDasharray="8" />

              {/* Lines from Backend (x=50% y=50%) to Database (x=20% y=50%) */}
              <line x1="50%" y1="290" x2="28%" y2="290" stroke="#94a3b8" strokeWidth="2" />
              
              {/* Lines from Backend (x=50% y=50%) to Gemini AI (x=80% y=50%) */}
              <line x1="50%" y1="290" x2="72%" y2="290" stroke="#8b5cf6" strokeWidth="2" className="flow-animate" strokeDasharray="8" />

              {/* Lines from Backend (x=50% y=50%) to Simulator (x=50% y=80%) */}
              <line x1="50%" y1="340" x2="50%" y2="440" stroke="#3b82f6" strokeWidth="2" className="flow-animate" strokeDasharray="8" />

              {/* Curve line for Callback receipt (from Simulator x=50% y=80% back up to Backend x=50% y=50%) */}
              <path d="M 52% 470 A 120 120 0 0 0 52% 310" fill="none" stroke="#10b981" strokeWidth="2" className="flow-animate" strokeDasharray="8" />
            </svg>
          </div>

          {/* Row 2: Core services & Database side-by-side */}
          <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-4xl relative">
            
            {/* Database Node */}
            <div className="w-56 bg-white/80 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow shadow-slate-100 dark:shadow-none text-center mb-6 md:mb-0">
              <div className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-500 rounded-xl w-fit mx-auto mb-2">
                <Database size={18} />
              </div>
              <h4 className="text-xs font-bold text-slate-850 dark:text-white">Database Engine</h4>
              <p className="text-[10px] text-slate-400 mt-1">SQLite local setup &bull; MySQL transition layer</p>
            </div>

            {/* CRM Backend Node */}
            <div className="w-64 bg-white/80 dark:bg-slate-950/45 border-2 border-indigo-500/30 dark:border-indigo-500/40 p-4 rounded-2xl shadow-lg hover:shadow-indigo-500/10 transition text-center relative z-25">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                API Gateway
              </div>
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl text-indigo-600 dark:text-indigo-400 w-fit mx-auto mb-2">
                <Server size={20} />
              </div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">CRM Backend Service</h4>
              <p className="text-[10px] text-slate-450 mt-1">Flask Rest APIs &bull; SQLAlchemy Models</p>
            </div>

            {/* Gemini AI Node */}
            <div className="w-56 bg-white/80 dark:bg-slate-950/45 border border-purple-500/20 dark:border-purple-500/30 p-4 rounded-2xl shadow shadow-purple-500/5 text-center mt-6 md:mt-0">
              <div className="p-2 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 w-fit mx-auto mb-2">
                <Cpu size={18} />
              </div>
              <h4 className="text-xs font-bold text-slate-850 dark:text-white">Gemini AI Model</h4>
              <p className="text-[10px] text-slate-400 mt-1">Audience segmentation & message copy generation</p>
            </div>

          </div>

          {/* Row 3: Channel Simulator */}
          <div className="w-64 bg-white/80 dark:bg-slate-950/45 border-2 border-blue-500/30 dark:border-blue-500/40 p-4 rounded-2xl shadow-lg hover:shadow-blue-500/10 transition text-center relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Simulation Service
            </div>
            <div className="p-2 bg-blue-50 dark:bg-blue-950/40 rounded-xl text-blue-600 dark:text-blue-400 w-fit mx-auto mb-2">
              <PhoneCall size={20} />
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Channel Simulator</h4>
            <p className="text-[10px] text-slate-450 mt-1">Port 5001 &bull; Async delivery thread simulation</p>
          </div>

        </div>
      </div>

      {/* Description Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-medium text-slate-700 dark:text-slate-350 text-xs">
        {/* Core details */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl p-6 space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
            <Workflow size={16} className="text-indigo-500 mr-2" />
            <span>Campaign Launch Loop</span>
          </h3>
          <p className="leading-relaxed">
            When you launch an autonomous campaign, GrowthPilot AI packages the target customer records and submits them to the separate **Channel Simulator service** on port 5001. This keeps the core CRM database responsive during bulk sends.
          </p>
          <div className="space-y-2 pt-2 text-[11px]">
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>Frontend posts to CRM Backend (`/api/campaign/send`)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>CRM Backend fires async post request to Simulator (`/channel/send`)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>Simulator returns 200 immediately, queueing dispatches in threads</span>
            </div>
          </div>
        </div>

        {/* Callback receipt details */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl p-6 space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
            <TrendingUp size={16} className="text-emerald-500 mr-2" />
            <span>Asynchronous Receipt Callback Loop</span>
          </h3>
          <p className="leading-relaxed">
            The Channel Simulator tracks each message's lifecycle events: **Sent &rarr; Delivered &rarr; Opened &rarr; Read &rarr; Clicked**. Status changes trigger real-time callback receipts back to the CRM API.
          </p>
          <div className="space-y-2 pt-2 text-[11px]">
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Simulator triggers CRM webhook callback `/api/receipt`</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>CRM updates `communication_events` and computes rates</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>On Click, CRM simulates a 25% chance of purchase, adding Order data!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
