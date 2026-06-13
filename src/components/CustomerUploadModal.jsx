import React, { useState } from 'react';
import { X, Upload, CheckCircle2, AlertCircle, FileText, ChevronDown, RefreshCw } from 'lucide-react';
import api from '../services/api';

export default function CustomerUploadModal({ isOpen, onClose, onUploadSuccess }) {
  const [uploadType, setUploadType] = useState('customers'); // customers or orders
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
      setResult(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a CSV file first.');
      return;
    }
    
    setLoading(true);
    setError('');
    setResult(null);

    try {
      let response;
      if (uploadType === 'customers') {
        response = await api.uploadCustomers(file);
      } else {
        response = await api.uploadOrders(file);
      }
      setResult(response);
      if (onUploadSuccess) onUploadSuccess();
    } catch (err) {
      setError(err.message || 'Failed to upload file. Please verify CSV formatting.');
    } finally {
      setLoading(false);
    }
  };

  const downloadSampleTemplate = () => {
    let headers = '';
    let filename = '';
    if (uploadType === 'customers') {
      headers = 'name,email,phone,city,gender,age,lifetime_spend,total_orders,last_purchase_date,clv,risk_score,status\n' +
                'Ramesh Kumar,ramesh.kumar@gmail.com,+91 9876543210,Mumbai,Male,34,8500,4,2026-05-15,12750,0.25,Active\n' +
                'Priya Sharma,priya.sharma@gmail.com,+91 9543210987,Delhi,Female,28,4200,2,2026-04-10,6300,0.68,At Risk';
      filename = 'customers_template.csv';
    } else {
      headers = 'customer_email,amount,status,order_date\n' +
                'ramesh.kumar@gmail.com,1500,Completed,2026-06-01\n' +
                'priya.sharma@gmail.com,850,Completed,2026-06-02';
      filename = 'orders_template.csv';
    }

    const blob = new Blob([headers], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', filename);
    a.click();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Import Bulk CRM Data
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Add database records instantly using CSV files
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <form onSubmit={handleUpload} className="space-y-6">
            {/* Select Upload Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Database Target
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => { setUploadType('customers'); setFile(null); setResult(null); }}
                  className={`py-3 px-4 rounded-xl border text-sm font-medium transition flex items-center justify-center space-x-2 ${
                    uploadType === 'customers'
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-semibold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <FileText size={16} />
                  <span>Customers CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setUploadType('orders'); setFile(null); setResult(null); }}
                  className={`py-3 px-4 rounded-xl border text-sm font-medium transition flex items-center justify-center space-x-2 ${
                    uploadType === 'orders'
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-semibold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <FileText size={16} />
                  <span>Orders CSV</span>
                </button>
              </div>
            </div>

            {/* Drag & Drop File area */}
            <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 rounded-2xl p-6 text-center transition bg-slate-50/20 dark:bg-slate-950/10">
              <input
                type="file"
                accept=".csv"
                id="csv-file-input"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="csv-file-input" className="cursor-pointer block">
                <Upload size={32} className="mx-auto text-slate-400 dark:text-slate-500 mb-2" />
                <span className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {file ? file.name : 'Select or drop your CSV file'}
                </span>
                <span className="block text-xs text-slate-400 mt-1">
                  {file ? `${(file.size / 1024).toFixed(1)} KB` : 'Only CSV files under 10MB are accepted'}
                </span>
              </label>
            </div>

            {/* Template Download instructions */}
            <div className="flex items-center justify-between text-xs bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                Need template syntax guideline?
              </span>
              <button
                type="button"
                onClick={downloadSampleTemplate}
                className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center space-x-1"
              >
                <span>Download Sample</span>
              </button>
            </div>

            {/* Error alerts */}
            {error && (
              <div className="flex items-start space-x-2.5 p-3.5 bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400 rounded-xl text-xs border border-rose-100 dark:border-rose-900/30">
                <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Uploading results */}
            {result && (
              <div className="p-4 bg-emerald-50/60 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 rounded-2xl border border-emerald-100/50 dark:border-emerald-900/30 space-y-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  <span className="font-bold text-sm">Upload Summary</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold pt-1">
                  <div>Processed Rows: <span className="font-bold text-slate-800 dark:text-white">{result.total_records_processed}</span></div>
                  <div>Successful: <span className="font-bold text-emerald-600 dark:text-emerald-400">{result.total_imported}</span></div>
                  <div>Failed: <span className="font-bold text-rose-600 dark:text-rose-400">{result.failed_records_count}</span></div>
                  <div>Status: <span className="font-bold text-slate-800 dark:text-white">{result.validation_status || 'OK'}</span></div>
                </div>
                {result.failed_records && result.failed_records.length > 0 && (
                  <div className="mt-3 text-[10px] text-slate-500 dark:text-slate-400 border-t border-emerald-100/40 dark:border-slate-800 pt-2 max-h-24 overflow-y-auto custom-scrollbar">
                    <span className="font-bold block mb-1">Errors:</span>
                    {result.failed_records.map((f, i) => (
                      <p key={i}>Row {f.row} ({f.email || f.name}): {f.reasons.join(', ')}</p>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex space-x-3 justify-end border-t border-slate-100 dark:border-slate-800 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-4 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition border border-slate-200 dark:border-slate-800"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={loading}
                className="py-2.5 px-5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 rounded-xl transition flex items-center space-x-1.5 shadow shadow-indigo-500/20 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Importing...</span>
                  </>
                ) : (
                  <>
                    <Upload size={14} />
                    <span>Start Import</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
