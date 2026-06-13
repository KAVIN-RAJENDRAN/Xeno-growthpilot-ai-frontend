import React, { useEffect, useState } from 'react';
import { X, Calendar, Users, Percent, DollarSign, Sparkles, MessageSquare, ArrowRight, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../services/api';

export default function CampaignDetailsModal({ isOpen, campaignId, onClose }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [logPage, setLogPage] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen || !campaignId) return;
    
    const fetchDetail = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.getCampaignDetail(campaignId, logPage);
        setData(res);
      } catch (err) {
        setError('Failed to fetch campaign details.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchDetail();
  }, [isOpen, campaignId, logPage]);

  // Reset page when modal opens or campaign changes
  useEffect(() => {
    setLogPage(1);
  }, [campaignId]);

  if (!isOpen) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/30';
      case 'Running': return 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/30 dark:text-indigo-400 dark:border-indigo-900/30 animate-pulse';
      case 'Scheduled': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/30';
      case 'Failed': return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/30';
      default: return 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-800';
    }
  };

  const getLogStatusColor = (status) => {
    switch (status) {
      case 'Clicked': return 'text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/40';
      case 'Read':
      case 'Opened': return 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/40';
      case 'Delivered': return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/40';
      case 'Failed': return 'text-rose-600 bg-rose-50 dark:text-rose-400 dark:bg-rose-950/40';
      default: return 'text-slate-500 bg-slate-50 dark:text-slate-400 dark:bg-slate-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-4xl h-[85vh] shadow-2xl flex flex-col overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50 flex-shrink-0">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400">
                {data?.campaign?.channel}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate max-w-md">
                {loading ? 'Loading Campaign details...' : data?.campaign?.name}
              </h3>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Campaign ID: #{campaignId} &bull; Objective: {data?.campaign?.goal}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 space-y-3">
              <RefreshCw size={36} className="text-indigo-600 animate-spin" />
              <p className="text-sm text-slate-500">Syncing real-time event logs...</p>
            </div>
          ) : error ? (
            <div className="text-center p-6 text-rose-600">{error}</div>
          ) : (
            <>
              {/* Top Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center text-slate-400 dark:text-slate-500 mb-1 text-xs font-medium uppercase tracking-wider">
                    <Users size={12} className="mr-1" />
                    <span>Audience Size</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 dark:text-white">{data.campaign.audience_size}</h4>
                  <span className={`inline-block mt-2 text-[10px] font-bold border px-2 py-0.5 rounded-full ${getStatusColor(data.campaign.status)}`}>
                    {data.campaign.status}
                  </span>
                </div>
                
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center text-slate-400 dark:text-slate-500 mb-1 text-xs font-medium uppercase tracking-wider">
                    <Percent size={12} className="mr-1" />
                    <span>Engagement</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 dark:text-white">
                    {data.campaign.open_rate}% <span className="text-slate-400 dark:text-slate-500 text-xs font-medium">Open</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 font-medium">
                    Delivery rate: {data.campaign.delivery_rate}%
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center text-slate-400 dark:text-slate-500 mb-1 text-xs font-medium uppercase tracking-wider">
                    <Percent size={12} className="mr-1" />
                    <span>Click-Through</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 dark:text-white">
                    {data.campaign.click_rate}% <span className="text-slate-400 dark:text-slate-500 text-xs font-medium">CTR</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 font-medium">
                    Opened to Clicked ratio
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center text-slate-400 dark:text-slate-500 mb-1 text-xs font-medium uppercase tracking-wider">
                    <DollarSign size={12} className="mr-1" />
                    <span>Revenue</span>
                  </div>
                  <h4 className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(data.campaign.revenue_generated)}
                  </h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 font-medium">
                    Influenced Sales conversions
                  </p>
                </div>
              </div>

              {/* Message Template + AI Recommendation */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Template Content */}
                <div className="md:col-span-5 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 flex flex-col">
                  <div className="flex items-center text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider mb-3">
                    <MessageSquare size={14} className="mr-1.5 text-indigo-500" />
                    <span>Message Body</span>
                  </div>
                  <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 text-sm font-medium text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed shadow-sm">
                    {data.campaign.message_template || 'No template saved.'}
                  </div>
                </div>

                {/* AI Performance Insights */}
                <div className="md:col-span-7 bg-gradient-to-br from-indigo-50/20 via-white to-emerald-50/10 dark:from-indigo-950/10 dark:via-slate-900 dark:to-emerald-950/5 border border-indigo-100/50 dark:border-indigo-900/30 rounded-2xl p-5 shadow-sm relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 bg-indigo-500/10 dark:bg-indigo-500/20 px-3 py-1 text-[10px] font-bold text-indigo-600 dark:text-indigo-300 rounded-bl-xl uppercase tracking-wider flex items-center">
                    <Sparkles size={10} className="mr-1" />
                    <span>AI Insights</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider">
                      <Sparkles size={14} className="mr-1.5 text-indigo-500" />
                      <span>Campaign Summary</span>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Best Performing Segment</span>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          {data.ai_insights.best_segment || 'Premium Customer Segment'}
                        </p>
                      </div>
                      
                      <div>
                        <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">AI Recommendation</span>
                        <p className="text-xs text-slate-600 dark:text-slate-400 bg-white/70 dark:bg-slate-900/70 p-3 rounded-xl border border-slate-100 dark:border-slate-800/80 leading-relaxed font-medium">
                          {data.ai_insights.recommendation}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    <span>Follow-up actions generated</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>

              {/* Communication Logs Table */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center space-x-1.5">
                    <span>Delivery Lifecycle Log</span>
                    <span className="px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full font-medium">
                      {data.total_communications} total
                    </span>
                  </h4>
                </div>
                
                {data.communications && data.communications.length > 0 ? (
                  <div className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800">
                            <th className="p-3.5 font-bold uppercase tracking-wider">Recipient Name</th>
                            <th className="p-3.5 font-bold uppercase tracking-wider">Email Address</th>
                            <th className="p-3.5 font-bold uppercase tracking-wider">Status</th>
                            <th className="p-3.5 font-bold uppercase tracking-wider">Sent Time</th>
                            <th className="p-3.5 font-bold uppercase tracking-wider">Delivered Time</th>
                            <th className="p-3.5 font-bold uppercase tracking-wider">Clicked Time</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium">
                          {data.communications.map((comm) => (
                            <tr key={comm.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-800/10 text-slate-700 dark:text-slate-300">
                              <td className="p-3.5 font-semibold text-slate-900 dark:text-white">{comm.customer_name}</td>
                              <td className="p-3.5 text-slate-400 dark:text-slate-500">{comm.customer_email}</td>
                              <td className="p-3.5">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getLogStatusColor(comm.status)}`}>
                                  {comm.status}
                                </span>
                                {comm.error_message && (
                                  <span className="block text-[9px] text-rose-500 font-normal mt-0.5">{comm.error_message}</span>
                                )}
                              </td>
                              <td className="p-3.5 text-slate-400 dark:text-slate-500">
                                {comm.sent_at ? new Date(comm.sent_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}
                              </td>
                              <td className="p-3.5 text-slate-400 dark:text-slate-500">
                                {comm.delivered_at ? new Date(comm.delivered_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}
                              </td>
                              <td className="p-3.5 text-slate-400 dark:text-slate-500">
                                {comm.clicked_at ? new Date(comm.clicked_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    
                    {/* Pagination Controls */}
                    {data.pages > 1 && (
                      <div className="flex items-center justify-between p-3.5 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 text-xs">
                        <span className="text-slate-400 dark:text-slate-500">
                          Page {data.current_page} of {data.pages}
                        </span>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => setLogPage((p) => Math.max(p - 1, 1))}
                            disabled={logPage === 1}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            onClick={() => setLogPage((p) => Math.min(p + 1, data.pages))}
                            disabled={logPage === data.pages}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-6 text-slate-400 dark:text-slate-500">
                    No individual logs generated yet.
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
