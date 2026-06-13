import React, { useEffect, useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Sparkles, 
  DollarSign, 
  Percent, 
  Send, 
  CheckCircle2, 
  Eye, 
  MousePointerClick, 
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import api from '../services/api';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';

const COLORS = ['#10b981', '#f59e0b', '#ef4444']; // Emerald, Amber, Rose for risk
const CHANNEL_COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#ec4899']; // Indigo, Blue, Emerald, Pink

export default function Analytics() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const fetchAnalyticsData = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getAnalytics();
      setData(res);
    } catch (e) {
      setError('Failed to fetch CRM analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4">
        <RefreshCw size={36} className="text-indigo-600 animate-spin" />
        <p className="text-xs text-slate-500">Compiling analytical intelligence reports...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <p className="text-rose-500 mb-4">{error}</p>
        <button 
          onClick={fetchAnalyticsData}
          className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
        >
          Retry Load
        </button>
      </div>
    );
  }

  const { rates, funnel, channel_performance, campaign_trend, city_distribution, risk_distribution } = data;

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 py-6 overflow-y-auto h-full custom-scrollbar">
      {/* Header */}
      <div className="flex justify-between items-center flex-shrink-0">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-850 dark:text-white">
            Performance Intelligence
          </h2>
          <p className="text-xs text-slate-450 mt-1">
            Deep-dive audit charts, cross-channel engagement ratios, and demographic spreads
          </p>
        </div>
        <button 
          onClick={fetchAnalyticsData}
          className="p-2 border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 rounded-xl hover:bg-slate-50 text-slate-450 transition"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Analytics KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm flex items-center space-x-3.5">
          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-500">
            <Send size={18} />
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Delivered Rate</span>
            <span className="text-lg font-bold text-slate-850 dark:text-white">{rates.delivery_rate}%</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm flex items-center space-x-3.5">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500">
            <Eye size={18} />
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Avg. Open Rate</span>
            <span className="text-lg font-bold text-slate-850 dark:text-white">{rates.open_rate}%</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm flex items-center space-x-3.5">
          <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500">
            <MousePointerClick size={18} />
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Avg. Click Rate</span>
            <span className="text-lg font-bold text-slate-850 dark:text-white">{rates.click_rate}%</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm flex items-center space-x-3.5">
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-550">
            <AlertTriangle size={18} />
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Failed Dispatches</span>
            <span className="text-lg font-bold text-slate-850 dark:text-white">{rates.failed_count}</span>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Trend line chart */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-5 shadow-premium">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-850 dark:text-white flex items-center">
              <TrendingUp size={16} className="text-indigo-500 mr-1.5" />
              <span>Campaign Performance Trend</span>
            </h3>
            <span className="text-[10px] text-slate-400 font-medium">Conversion metrics grouped chronologically for last 8 completed campaigns</span>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={campaign_trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px' }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="open_rate" stroke="#10b981" name="Open Rate (%)" strokeWidth={2.5} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="click_rate" stroke="#6366f1" name="Click Rate (%)" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-5 shadow-premium flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-850 dark:text-white mb-1">
              Campaign Funnel
            </h3>
            <span className="text-[10px] text-slate-400 font-medium block mb-4">Total aggregate communication funnel progression</span>
            
            <div className="space-y-4">
              {funnel.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-650 dark:text-slate-350">
                    <span>{item.stage}</span>
                    <span>
                      {new Intl.NumberFormat('en-IN').format(item.count)}{' '}
                      <span className="text-slate-400">({item.percentage}%)</span>
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-50 dark:bg-slate-850 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 rounded-full" 
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-450 leading-relaxed font-medium">
            * Indicates final conversion ratios calculated relative to total target send payloads.
          </div>
        </div>
      </div>

      {/* Row 3: Channels comparison & Risk pie chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Channel comparison bar chart */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-5 shadow-premium">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-850 dark:text-white">
              Channel Influence Analysis
            </h3>
            <span className="text-[10px] text-slate-400 font-medium">Revenue generated breakdown by communication channel</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channel_performance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="channel" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px' }} />
                <Bar dataKey="revenue" fill="#6366f1" name="Revenue Influenced (₹)" radius={[8, 8, 0, 0]}>
                  {channel_performance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHANNEL_COLORS[index % CHANNEL_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Churn Risk breakdown pie chart */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-5 shadow-premium flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-850 dark:text-white mb-1">
              Customer Portfolio Risk
            </h3>
            <span className="text-[10px] text-slate-400 font-medium block mb-4">Proportion of customer database by churn risk scoring</span>
            
            <div className="h-48 flex justify-center items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={risk_distribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {risk_distribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 relative overflow-hidden flex items-start space-x-2.5">
            <Sparkles size={14} className="text-indigo-500 mt-0.5 flex-shrink-0" />
            <div className="text-[10px] font-medium leading-relaxed text-slate-650 dark:text-slate-400">
              <span className="font-bold text-slate-900 dark:text-white">AI Engine Insight:</span> High-risk Churn has reduced by 3.2% since launching win-back WhatsApp prompts. Follow up on remaining SMS retention strategies.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
