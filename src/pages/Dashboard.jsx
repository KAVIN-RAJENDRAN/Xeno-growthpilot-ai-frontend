import React, { useEffect, useState } from "react";
import {
  Users,
  ShoppingBag,
  Send,
  DollarSign,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Megaphone,
  CheckCircle,
  Eye,
  MousePointerClick,
  RefreshCw,
} from "lucide-react";
import MetricCard from "../components/MetricCard";
import api from "../services/api";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

export default function Dashboard({ setActiveTab, setPreloadedGoal }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");
    try {
      const dbRes = await api.getDashboard();
      setData(dbRes);

      const recRes = await api.getRecommendations();
      // Only keep top 2 recommendations for dashboard space
      setRecommendations(recRes.slice(0, 2));
    } catch (err) {
      setError("Failed to fetch dashboard intelligence.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleApplyRec = (actionText, goalQuery) => {
    // Navigate to AI Agent
    setPreloadedGoal(goalQuery);
    setActiveTab("agent");
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30";
      case "Running":
        return "bg-indigo-50 text-indigo-700 border-indigo-100 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900/30 animate-pulse";
      case "Failed":
        return "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30";
      default:
        return "bg-slate-50 text-slate-500 border-slate-100 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-800";
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4">
        <RefreshCw size={36} className="text-indigo-600 animate-spin" />
        <p className="text-sm text-slate-500">
          Compiling executive marketing insights...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <p className="text-rose-500 mb-4">{error}</p>
        <button
          onClick={fetchDashboardData}
          className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  const { kpi, recent_campaigns } = data;

  // Compute calculated metrics
  const deliveryRate =
    kpi.messages_sent > 0
      ? ((kpi.messages_delivered / kpi.messages_sent) * 100).toFixed(1)
      : "0";
  const openRate =
    kpi.messages_delivered > 0
      ? ((kpi.messages_opened / kpi.messages_delivered) * 100).toFixed(1)
      : "0";
  const clickRate =
    kpi.messages_opened > 0
      ? ((kpi.messages_clicked / kpi.messages_opened) * 100).toFixed(1)
      : "0";

  // Demo chart data (if analytics hasn't seeded trends)
  const chartData = [
    { name: "Jan", revenue: 45000 },
    { name: "Feb", revenue: 78000 },
    { name: "Mar", revenue: 62000 },
    { name: "Apr", revenue: 105000 },
    { name: "May", revenue: kpi.revenue_influenced * 0.7 },
    { name: "Jun", revenue: kpi.revenue_influenced },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 py-6 min-h-screen overflow-y-auto h-full">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gradient-to-r from-indigo-50/50 via-white to-slate-50/30 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 border border-slate-200/50 dark:border-slate-800/40 p-6 rounded-3xl relative overflow-hidden shadow-sm">
        <div className="space-y-1 relative z-10">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome back, growth pilot! 👋
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            GrowthPilot AI has scanned your database. You have{" "}
            <b>{recommendations.length}</b> new growth opportunities.
          </p>
        </div>
        <button
          onClick={() => {
            setPreloadedGoal("");
            setActiveTab("agent");
          }}
          className="mt-4 md:mt-0 py-2.5 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition flex items-center space-x-1.5 shadow shadow-indigo-500/20"
        >
          <Sparkles size={14} />
          <span>Ask Growth Agent</span>
        </button>
      </div>

      {/* Top Level KPIs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard
          title="Revenue Influenced"
          value={kpi.revenue_influenced}
          icon={DollarSign}
          trend="+18.4% MoM"
          trendType="positive"
          isCurrency={true}
        />
        <MetricCard
          title="Potential Revenue Opp."
          value={kpi.potential_revenue_opportunity}
          icon={TrendingUp}
          description="Recoverable churn opportunity"
          trendType="positive"
          isCurrency={true}
        />
        <MetricCard
          title="Total Customers"
          value={kpi.total_customers}
          icon={Users}
          trend="+8.2% vs last month"
          trendType="positive"
        />
        <MetricCard
          title="Total Campaigns"
          value={kpi.total_campaigns}
          icon={Megaphone}
          description="Autonomous & manual runs"
        />
      </div>

      {/* Message Funnel Indicators */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-5 shadow-premium grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Messages Sent
          </span>
          <h4 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
            <Send size={16} className="text-slate-400 mr-2" />
            {new Intl.NumberFormat("en-IN").format(kpi.messages_sent)}
          </h4>
        </div>
        <div className="space-y-1 border-l border-slate-100 dark:border-slate-800/80 pl-6">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Delivery Rate
          </span>
          <h4 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
            <CheckCircle size={16} className="text-blue-500 mr-2" />
            {deliveryRate}%
          </h4>
        </div>
        <div className="space-y-1 border-l border-slate-100 dark:border-slate-800/80 pl-6">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Open Rate
          </span>
          <h4 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
            <Eye size={16} className="text-emerald-500 mr-2" />
            {openRate}%
          </h4>
        </div>
        <div className="space-y-1 border-l border-slate-100 dark:border-slate-800/80 pl-6">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Click Rate
          </span>
          <h4 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
            <MousePointerClick size={16} className="text-indigo-500 mr-2" />
            {clickRate}%
          </h4>
        </div>
      </div>

      {/* Main Grid: Charts & AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Trend Area Chart */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-6 shadow-premium">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold text-slate-850 dark:text-white">
                Revenue Influence Trend
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Monthly influenced orders growth pipeline
              </p>
            </div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              Live updates active
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip contentStyle={{ borderRadius: "12px" }} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations Panel */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-6 shadow-premium flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-50 dark:border-slate-800 pb-3">
              <Sparkles size={16} className="text-indigo-500" />
              <h3 className="text-sm font-bold text-slate-850 dark:text-white">
                AI Growth Opportunities
              </h3>
            </div>

            <div className="space-y-4 max-h-[260px] overflow-y-auto custom-scrollbar pr-1">
              {recommendations.length > 0 ? (
                recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-2xl bg-gradient-to-tr from-slate-50 to-indigo-50/10 dark:from-slate-800/40 dark:to-slate-800/25 border border-slate-100 dark:border-slate-800/60"
                  >
                    <div className="flex justify-between items-start">
                      <span className="px-2 py-0.5 bg-indigo-100/60 dark:bg-indigo-950/60 text-[9px] font-bold text-indigo-600 dark:text-indigo-300 rounded uppercase tracking-wider">
                        {rec.category}
                      </span>
                      {rec.metrics?.recoverable_revenue && (
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          Est. value: ₹
                          {new Intl.NumberFormat("en-IN").format(
                            rec.metrics.recoverable_revenue,
                          )}
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-2">
                      {rec.title}
                    </h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-normal font-medium">
                      {rec.description}
                    </p>
                    <button
                      onClick={() =>
                        handleApplyRec(rec.recommended_action, rec.title)
                      }
                      className="mt-3 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center space-x-1.5 hover:underline"
                    >
                      <span>{rec.recommended_action}</span>
                      <ArrowRight size={10} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-xs text-slate-400">
                  Scanning customer databases for opportunities...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Campaigns Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-6 shadow-premium">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-sm font-bold text-slate-850 dark:text-white">
              Recent Campaigns
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Active status and direct interaction statistics
            </p>
          </div>
          <button
            onClick={() => setActiveTab("campaigns")}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center"
          >
            <span>View All Campaigns</span>
            <ArrowRight size={12} className="ml-1" />
          </button>
        </div>

        <div className="overflow-x-auto border border-slate-100 dark:border-slate-850 rounded-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                <th className="p-4">Campaign Name</th>
                <th className="p-4">Channel</th>
                <th className="p-4">Audience</th>
                <th className="p-4">Delivery</th>
                <th className="p-4">Open Rate</th>
                <th className="p-4">Click Rate</th>
                <th className="p-4">Revenue Generated</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium text-slate-700 dark:text-slate-350">
              {recent_campaigns.map((camp) => (
                <tr
                  key={camp.id}
                  className="hover:bg-slate-50/30 dark:hover:bg-slate-800/10"
                >
                  <td className="p-4 font-semibold text-slate-900 dark:text-white">
                    {camp.name}
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {camp.channel}
                    </span>
                  </td>
                  <td className="p-4 text-slate-500 dark:text-slate-400">
                    {camp.audience_size}
                  </td>
                  <td className="p-4 text-slate-500 dark:text-slate-400">
                    {camp.delivery_rate}%
                  </td>
                  <td className="p-4 text-slate-500 dark:text-slate-400">
                    {camp.open_rate}%
                  </td>
                  <td className="p-4 text-slate-500 dark:text-slate-400">
                    {camp.click_rate}%
                  </td>
                  <td className="p-4 font-semibold text-emerald-600 dark:text-emerald-400">
                    ₹
                    {new Intl.NumberFormat("en-IN", {
                      maximumFractionDigits: 0,
                    }).format(camp.revenue_generated)}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded border text-[10px] font-bold ${getStatusBadgeClass(camp.status)}`}
                    >
                      {camp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
