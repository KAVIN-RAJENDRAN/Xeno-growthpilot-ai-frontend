import React, { useEffect, useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar, 
  Users, 
  Percent, 
  DollarSign, 
  Megaphone,
  ChevronRight,
  RefreshCw,
  Plus
} from 'lucide-react';
import api from '../services/api';
import CampaignDetailsModal from '../components/CampaignDetailsModal';

export default function Campaigns() {
  const [loading, setLoading] = useState(true);
  const [campaigns, setCampaigns] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedCampaignId, setSelectedCampaignId] = useState(null);

  const fetchCampaignsList = async () => {
    setLoading(true);
    try {
      const res = await api.getCampaigns();
      setCampaigns(res);
    } catch (e) {
      console.error('Failed to load campaigns list', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaignsList();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30';
      case 'Running': return 'bg-indigo-50 text-indigo-700 border-indigo-100 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900/30 animate-pulse';
      case 'Scheduled': return 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
      case 'Failed': return 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30';
      default: return 'bg-slate-50 text-slate-500 border-slate-100 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-800';
    }
  };

  const filteredCampaigns = campaigns.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.channel.toLowerCase().includes(search.toLowerCase()) ||
                          c.goal.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === '' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center flex-shrink-0">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-850 dark:text-white">
            Campaign Hub
          </h2>
          <p className="text-xs text-slate-450 mt-1">
            Track performance metrics, review messages, and audit delivery funnels
          </p>
        </div>
        <button 
          onClick={fetchCampaignsList}
          className="p-2 border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-slate-650 transition"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 flex-shrink-0">
        {/* Search */}
        <div className="flex-1 flex items-center bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200/50 dark:border-slate-800 px-3 py-1.5 focus-within:border-indigo-500 transition">
          <Search size={16} className="text-slate-400 mr-2 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search campaigns by name, channel, or objective..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none text-xs text-slate-800 dark:text-white focus:outline-none w-full"
          />
        </div>

        {/* Status Filter */}
        <div className="flex space-x-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white dark:bg-slate-900 text-xs font-semibold text-slate-650 dark:text-slate-400 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Running">Running</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Draft">Draft</option>
            <option value="Failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Campaigns Table Grid */}
      <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-premium flex flex-col">
        <div className="flex-1 overflow-auto custom-scrollbar">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <RefreshCw size={36} className="text-indigo-600 animate-spin" />
              <p className="text-xs text-slate-500">Syncing campaigns performance stats...</p>
            </div>
          ) : filteredCampaigns.length > 0 ? (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-450 dark:text-slate-500 border-b border-slate-100 dark:border-slate-850 font-bold uppercase tracking-wider">
                  <th className="p-4">Campaign Name & Objective</th>
                  <th className="p-4">Channel</th>
                  <th className="p-4">Size</th>
                  <th className="p-4">Delivery</th>
                  <th className="p-4">Open Rate</th>
                  <th className="p-4">Click CTR</th>
                  <th className="p-4">Revenue</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-center">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium text-slate-700 dark:text-slate-350">
                {filteredCampaigns.map((camp) => (
                  <tr 
                    key={camp.id}
                    onClick={() => setSelectedCampaignId(camp.id)}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 cursor-pointer"
                  >
                    <td className="p-4 max-w-xs">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white leading-tight">
                          {camp.name}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1 truncate max-w-[280px]">
                          {camp.goal}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        {camp.channel}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500 dark:text-slate-400">{camp.audience_size}</td>
                    <td className="p-4 text-slate-550 dark:text-slate-400">{camp.delivery_rate}%</td>
                    <td className="p-4 text-slate-550 dark:text-slate-400">{camp.open_rate}%</td>
                    <td className="p-4 text-slate-550 dark:text-slate-400">{camp.click_rate}%</td>
                    <td className="p-4 font-bold text-emerald-600 dark:text-emerald-450">
                      ₹{new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(camp.revenue_generated)}
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded border text-[10px] font-bold ${getStatusBadge(camp.status)}`}>
                        {camp.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button className="p-1 rounded bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-400 hover:text-indigo-600 transition">
                        <ChevronRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-20 text-slate-400 dark:text-slate-500">
              No matching campaigns found in history logs.
            </div>
          )}
        </div>
      </div>

      {/* Campaign Details audit modal */}
      {selectedCampaignId && (
        <CampaignDetailsModal
          isOpen={!!selectedCampaignId}
          campaignId={selectedCampaignId}
          onClose={() => { setSelectedCampaignId(null); fetchCampaignsList(); }}
        />
      )}
    </div>
  );
}
