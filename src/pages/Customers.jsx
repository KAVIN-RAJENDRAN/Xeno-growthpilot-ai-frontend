import React, { useEffect, useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Upload, 
  ChevronLeft, 
  ChevronRight, 
  Info, 
  RefreshCw, 
  User, 
  SlidersHorizontal,
  X,
  TrendingUp,
  MapPin,
  Calendar,
  AlertOctagon
} from 'lucide-react';
import api from '../services/api';
import CustomerUploadModal from '../components/CustomerUploadModal';

const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Chennai", "Hyderabad", "Pune", "Kolkata", "Ahmedabad"];

export default function Customers() {
  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Search & Filters state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  
  // Sorting state
  const [sortBy, setSortBy] = useState('lifetime_spend');
  const [sortOrder, setSortOrder] = useState('desc');

  // Modal & Detail Drawer state
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const fetchCustomersList = async () => {
    setLoading(true);
    try {
      const res = await api.getCustomers({
        page: currentPage,
        search,
        status: statusFilter,
        city: cityFilter,
        gender: genderFilter,
        sort_by: sortBy,
        sort_order: sortOrder
      });
      setCustomers(res.customers);
      setTotal(res.total);
      setPages(res.pages);
    } catch (e) {
      console.error('Failed to load customers', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomersList();
  }, [currentPage, statusFilter, cityFilter, genderFilter, sortBy, sortOrder]);

  // Reset page to 1 on search or filter change
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchCustomersList();
  };

  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setCityFilter('');
    setGenderFilter('');
    setCurrentPage(1);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc'); // Default to descending
    }
    setCurrentPage(1);
  };

  // Client-side CSV Exporter
  const handleExportCSV = () => {
    if (customers.length === 0) return;
    
    // Define headers
    const headers = ['ID', 'Name', 'Email', 'Phone', 'City', 'Gender', 'Age', 'Lifetime Spend', 'Total Orders', 'CLV', 'Risk Score', 'Status', 'Last Purchase Date'];
    
    // Generate CSV content
    const csvRows = [
      headers.join(','),
      ...customers.map(c => [
        c.id,
        `"${c.name}"`,
        c.email,
        `"${c.phone}"`,
        c.city,
        c.gender,
        c.age,
        c.lifetime_spend,
        c.total_orders,
        c.clv,
        c.risk_score,
        c.status,
        c.last_purchase_date || ''
      ].join(','))
    ];
    
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `growthpilot_customers_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active': return 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30';
      case 'At Risk': return 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
      case 'Churned': return 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30';
      default: return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  const getRiskColor = (score) => {
    if (score >= 0.75) return 'text-rose-600 dark:text-rose-450';
    if (score >= 0.40) return 'text-amber-500';
    return 'text-emerald-500';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 h-full flex flex-col overflow-hidden">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0 flex-shrink-0">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-850 dark:text-white">
            Customer Directory
          </h2>
          <p className="text-xs text-slate-450 mt-1">
            Browse profiles, analyze CLV metrics, and manage custom segments
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleExportCSV}
            className="py-2 px-3 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold text-xs transition flex items-center space-x-1.5 shadow-sm"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          <button
            onClick={() => setUploadModalOpen(true)}
            className="py-2 px-3.5 bg-indigo-600 hover:bg-indigo-750 text-white rounded-xl font-bold text-xs transition flex items-center space-x-1.5 shadow shadow-indigo-500/20"
          >
            <Upload size={14} />
            <span>Import CSV</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4 flex-shrink-0">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="flex-1 flex items-center bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200/50 dark:border-slate-800 px-3 py-1.5 focus-within:border-indigo-500 transition">
          <Search size={16} className="text-slate-400 mr-2 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search by name, email, city, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none text-xs text-slate-800 dark:text-white focus:outline-none w-full"
          />
          <button type="submit" className="hidden" />
        </form>

        {/* Filters */}
        <div className="flex flex-wrap gap-2.5 items-center">
          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            className="bg-white dark:bg-slate-900 text-xs font-semibold text-slate-650 dark:text-slate-400 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="At Risk">At Risk</option>
            <option value="Churned">Churned</option>
          </select>

          {/* City filter */}
          <select
            value={cityFilter}
            onChange={(e) => { setCityFilter(e.target.value); setCurrentPage(1); }}
            className="bg-white dark:bg-slate-900 text-xs font-semibold text-slate-650 dark:text-slate-400 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="">All Cities</option>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          {/* Gender filter */}
          <select
            value={genderFilter}
            onChange={(e) => { setGenderFilter(e.target.value); setCurrentPage(1); }}
            className="bg-white dark:bg-slate-900 text-xs font-semibold text-slate-650 dark:text-slate-400 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          {/* Clear Filters */}
          {(search || statusFilter || cityFilter || genderFilter) && (
            <button
              onClick={handleClearFilters}
              className="py-2 px-3 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Main Grid: Directory Table + Side Detail Drawer */}
      <div className="flex-1 flex space-x-6 overflow-hidden">
        {/* Table Column */}
        <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-premium flex flex-col">
          <div className="flex-1 overflow-auto custom-scrollbar">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <RefreshCw size={36} className="text-indigo-600 animate-spin" />
                <p className="text-xs text-slate-500">Retrieving customer demographics...</p>
              </div>
            ) : customers.length > 0 ? (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-450 dark:text-slate-500 border-b border-slate-100 dark:border-slate-850 font-bold uppercase tracking-wider">
                    <th className="p-4">Customer Name</th>
                    <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/60" onClick={() => handleSort('city')}>
                      City
                    </th>
                    <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/60" onClick={() => handleSort('lifetime_spend')}>
                      LTV Spend {sortBy === 'lifetime_spend' && (sortOrder === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/60" onClick={() => handleSort('total_orders')}>
                      Orders {sortBy === 'total_orders' && (sortOrder === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/60" onClick={() => handleSort('clv')}>
                      CLV {sortBy === 'clv' && (sortOrder === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/60" onClick={() => handleSort('risk_score')}>
                      Risk Score {sortBy === 'risk_score' && (sortOrder === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium text-slate-700 dark:text-slate-350">
                  {customers.map((c) => (
                    <tr 
                      key={c.id} 
                      onClick={() => setSelectedCustomer(c)}
                      className={`hover:bg-slate-50/50 dark:hover:bg-slate-800/10 cursor-pointer ${
                        selectedCustomer?.id === c.id ? 'bg-indigo-50/30 dark:bg-indigo-950/15' : ''
                      }`}
                    >
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-300 flex items-center justify-center font-bold text-[10px]">
                            {c.name.split(' ').map(n=>n[0]).join('').slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white">{c.name}</p>
                            <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{c.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-500 dark:text-slate-400">{c.city}</td>
                      <td className="p-4 font-semibold text-slate-900 dark:text-white">
                        ₹{new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(c.lifetime_spend)}
                      </td>
                      <td className="p-4 text-slate-500 dark:text-slate-400">{c.total_orders}</td>
                      <td className="p-4 text-slate-550 dark:text-slate-400">
                        ₹{new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(c.clv)}
                      </td>
                      <td className={`p-4 font-bold ${getRiskColor(c.risk_score)}`}>
                        {(c.risk_score * 100).toFixed(0)}%
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${getStatusBadge(c.status)}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-20 text-slate-400 dark:text-slate-500">
                No matching customer profiles found in CRM directory.
              </div>
            )}
          </div>

          {/* Table Pagination footer */}
          {!loading && total > 0 && (
            <div className="flex items-center justify-between p-4 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 text-xs flex-shrink-0">
              <span className="text-slate-450 font-medium">
                Showing <b>{customers.length}</b> of <b>{total}</b> customer profiles
              </span>
              <div className="flex space-x-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-650 hover:bg-slate-50 disabled:opacity-50"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-850 text-slate-650 font-bold bg-white dark:bg-slate-900">
                  {currentPage} / {pages}
                </span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, pages))}
                  disabled={currentPage === pages}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-650 hover:bg-slate-50 disabled:opacity-50"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Side Profile detail panel */}
        {selectedCustomer && (
          <div className="w-80 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl p-6 shadow-premium flex flex-col justify-between overflow-y-auto custom-scrollbar animate-fade-in">
            <div className="space-y-6">
              {/* Header profile banner */}
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-lg">
                  {selectedCustomer.name.split(' ').map(n=>n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <button 
                  onClick={() => setSelectedCustomer(null)}
                  className="p-1 rounded bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 transition"
                >
                  <X size={14} />
                </button>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base leading-tight">
                  {selectedCustomer.name}
                </h3>
                <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">
                  CID: #{selectedCustomer.id}
                </span>
              </div>

              {/* Data list */}
              <div className="space-y-4 text-xs">
                <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Email</span>
                  <p className="text-slate-800 dark:text-slate-300 font-semibold break-all">{selectedCustomer.email}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Phone</span>
                  <p className="text-slate-800 dark:text-slate-300 font-semibold">{selectedCustomer.phone || '-'}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">City</span>
                    <p className="text-slate-850 dark:text-slate-305 font-semibold flex items-center">
                      <MapPin size={10} className="mr-1 text-slate-400" />
                      {selectedCustomer.city || '-'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Gender / Age</span>
                    <p className="text-slate-850 dark:text-slate-305 font-semibold">
                      {selectedCustomer.gender || '-'} &bull; {selectedCustomer.age || '-'} yrs
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-3 grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Lifetime Value</span>
                    <p className="text-slate-900 dark:text-white font-bold">
                      ₹{new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(selectedCustomer.lifetime_spend)}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Total Purchases</span>
                    <p className="text-slate-900 dark:text-white font-semibold">
                      {selectedCustomer.total_orders} orders
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">CLV Estimate</span>
                    <p className="text-indigo-600 dark:text-indigo-400 font-bold">
                      ₹{new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(selectedCustomer.clv)}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Risk of Churn</span>
                    <p className={`font-bold flex items-center ${getRiskColor(selectedCustomer.risk_score)}`}>
                      <AlertOctagon size={10} className="mr-1" />
                      {(selectedCustomer.risk_score * 100).toFixed(0)}%
                    </p>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Last Purchase</span>
                  <p className="text-slate-650 dark:text-slate-350 font-semibold flex items-center">
                    <Calendar size={10} className="mr-1 text-slate-400" />
                    {selectedCustomer.last_purchase_date ? new Date(selectedCustomer.last_purchase_date).toLocaleDateString('en-IN') : 'Never'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Segment pill */}
            <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-4">
              <span className="text-[9px] font-bold text-slate-400 uppercase block mb-2">Assigned Cohort</span>
              <span className={`px-3 py-1.5 rounded-xl border font-bold text-[10px] block text-center ${getStatusBadge(selectedCustomer.status)}`}>
                {selectedCustomer.status === 'Active' ? 'VIP Shopper Portfolio' : selectedCustomer.status === 'At Risk' ? 'Win-Back Audience' : 'Churned Recovery Target'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* CSV upload modal */}
      <CustomerUploadModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        onUploadSuccess={fetchCustomersList}
      />
    </div>
  );
}
