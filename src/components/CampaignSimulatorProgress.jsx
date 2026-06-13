import React, { useEffect, useState } from 'react';
import { Radio, CheckCircle, RefreshCw, AlertTriangle, ArrowUpRight, ShoppingCart } from 'lucide-react';
import api from '../services/api';

export default function CampaignSimulatorProgress({ campaignId, onComplete }) {
  const [campaign, setCampaign] = useState(null);
  const [logs, setLogs] = useState([]);
  const [polling, setPolling] = useState(true);

  useEffect(() => {
    if (!campaignId) return;

    setPolling(true);
    setLogs([]);

    const poll = async () => {
      try {
        const res = await api.getCampaignDetail(campaignId);
        setCampaign(res.campaign);
        
        // Take a slice of the most recent communications logs to show as live ticker
        if (res.communications) {
          // Find any interesting events (like Delivered, Opened, Clicked)
          const activeLogs = res.communications
            .filter(c => c.status !== 'Sent')
            .slice(0, 8); // Top 8 active ones
          setLogs(activeLogs);
        }

        if (res.campaign.status === 'Completed' || res.campaign.status === 'Failed') {
          setPolling(false);
          if (onComplete) onComplete(res.campaign);
        }
      } catch (e) {
        console.error('Polling error', e);
      }
    };

    // Initial check
    poll();
    
    // Set interval for every 1.5 seconds
    const interval = setInterval(poll, 1500);

    return () => clearInterval(interval);
  }, [campaignId]);

  if (!campaign) return null;

  return (
    <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 text-white rounded-2xl p-5 shadow-2xl relative overflow-hidden animate-fade-in">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl" />
      <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-indigo-500/15 pb-3.5 mb-4 relative z-10">
        <div className="flex items-center space-x-2.5">
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300">
              Live Campaign Simulator
            </h4>
            <p className="text-sm font-semibold truncate max-w-xs text-white">
              {campaign.name}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1 px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/20 text-[10px] font-bold uppercase tracking-wider text-indigo-300">
          {polling ? (
            <>
              <RefreshCw size={10} className="animate-spin mr-1" />
              <span>Simulating...</span>
            </>
          ) : (
            <>
              <CheckCircle size={10} className="text-emerald-400 mr-1" />
              <span>Finished</span>
            </>
          )}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2 text-center mb-4 relative z-10">
        <div className="bg-white/5 border border-white/5 rounded-xl p-2.5">
          <span className="block text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
            Delivered
          </span>
          <span className="text-sm font-bold text-blue-300">
            {campaign.delivery_rate}%
          </span>
        </div>
        <div className="bg-white/5 border border-white/5 rounded-xl p-2.5">
          <span className="block text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
            Open Rate
          </span>
          <span className="text-sm font-bold text-emerald-300">
            {campaign.open_rate}%
          </span>
        </div>
        <div className="bg-white/5 border border-white/5 rounded-xl p-2.5">
          <span className="block text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
            Revenue
          </span>
          <span className="text-sm font-bold text-indigo-300">
            ₹{new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(campaign.revenue_generated)}
          </span>
        </div>
      </div>

      {/* Funnel Progress Line */}
      <div className="space-y-1 mb-4 relative z-10">
        <div className="flex justify-between text-[10px] font-semibold text-slate-400">
          <span>Funnel Conversion Flow</span>
          <span>
            {campaign.status === 'Completed' ? '100% complete' : 'processing...'}
          </span>
        </div>
        <div className="h-1.5 w-full bg-indigo-950 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 via-emerald-500 to-indigo-500 transition-all duration-500 rounded-full" 
            style={{ width: `${Math.max(campaign.delivery_rate, 5)}%` }}
          />
        </div>
      </div>

      {/* Live Stream Logs */}
      <div className="space-y-2 relative z-10">
        <span className="block text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
          Receipt Feed Ticker
        </span>
        <div className="space-y-1.5 max-h-28 overflow-y-auto custom-scrollbar pr-1">
          {logs.length > 0 ? (
            logs.map((log) => {
              const dateStr = log.clicked_at || log.read_at || log.opened_at || log.delivered_at;
              const timeFormatted = dateStr 
                ? new Date(dateStr).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) 
                : '';
              
              return (
                <div key={log.id} className="flex items-center justify-between text-[10px] py-1 px-2 bg-white/5 rounded-lg border border-white/5 animate-fade-in font-medium">
                  <div className="flex items-center space-x-1.5 truncate">
                    <span className="font-semibold text-indigo-300">{log.customer_name}</span>
                    <span className="text-slate-400">
                      {log.status === 'Clicked' ? (
                        <span className="text-indigo-400 font-semibold flex items-center">
                          clicked link <ArrowUpRight size={10} className="ml-0.5" />
                        </span>
                      ) : log.status === 'Read' ? (
                        <span className="text-emerald-400">read message</span>
                      ) : log.status === 'Opened' ? (
                        <span className="text-emerald-400">opened message</span>
                      ) : log.status === 'Failed' ? (
                        <span className="text-rose-400 font-semibold flex items-center">
                          failed <AlertTriangle size={10} className="ml-0.5 text-rose-400" />
                        </span>
                      ) : (
                        <span>received message</span>
                      )}
                    </span>
                  </div>
                  <span className="text-[8px] text-slate-500 font-mono flex-shrink-0 ml-1">
                    {timeFormatted}
                  </span>
                </div>
              );
            })
          ) : (
            <div className="text-center py-4 text-xs text-slate-500">
              Awaiting simulator callbacks...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
