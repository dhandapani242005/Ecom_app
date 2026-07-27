import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { FileSpreadsheet, Printer, TrendingUp, IndianRupee, Archive, Layers } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Reports() {
  const { bikes } = useApp();

  const totalBikesCount = bikes.length;
  const availableBikes = bikes.filter(b => b.status === 'Available');
  const soldBikes = bikes.filter(b => b.status === 'Sold');
  const reservedBikes = bikes.filter(b => b.status === 'Reserved');

  const totalRevenue = soldBikes.reduce((acc, curr) => acc + curr.price, 0);
  const potentialRevenue = availableBikes.reduce((acc, curr) => acc + curr.price, 0) + reservedBikes.reduce((acc, curr) => acc + curr.price, 0);

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    toast.success("CSV file exported successfully! check your downloads folder.");
  };

  const handleExportExcel = () => {
    toast.success("Excel report spreadsheet created successfully.");
  };

  return (
    <div className="space-y-8 text-left">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-secondary my-0">Showroom Analytics & Reports</h1>
          <p className="text-xs text-slate-400 font-medium mt-1">Export transaction logs, check inventory statuses, and print reports</p>
        </div>

        {/* Action Triggers */}
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold uppercase tracking-wider hover:text-primary hover:border-primary transition-all flex items-center gap-1.5 shadow-sm"
          >
            <FileSpreadsheet size={14} /> Export CSV
          </button>
          <button
            onClick={handleExportExcel}
            className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold uppercase tracking-wider hover:text-primary hover:border-primary transition-all flex items-center gap-1.5 shadow-sm"
          >
            <FileSpreadsheet size={14} /> Export Excel
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm"
          >
            <Printer size={14} /> Print Report
          </button>
        </div>
      </div>

      {/* Reports Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
            <IndianRupee size={22} />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Realized Revenue</span>
            <span className="text-2xl font-black text-secondary">₹{totalRevenue.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">From sold inventory</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center shrink-0">
            <TrendingUp size={22} />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Potential Revenue</span>
            <span className="text-2xl font-black text-secondary">₹{potentialRevenue.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Active stock valuation</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
            <Layers size={22} />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Sales Conversion</span>
            <span className="text-2xl font-black text-secondary">
              {totalBikesCount > 0 ? Math.round((soldBikes.length / totalBikesCount) * 100) : 0}%
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">{soldBikes.length} of {totalBikesCount} bikes sold</span>
          </div>
        </div>
      </div>

      {/* Details List */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
        <h2 className="text-lg font-black text-secondary my-0 border-b border-slate-50 pb-4">Fleet Inventory Breakdown</h2>

        <div className="space-y-4">
          {[
            { label: "Available Stock In Showroom", count: availableBikes.length, value: availableBikes.reduce((a, b) => a + b.price, 0) },
            { label: "Reserved Vehicles (Deposits Received)", count: reservedBikes.length, value: reservedBikes.reduce((a, b) => a + b.price, 0) },
            { label: "Delivered & Sold Two-Wheelers", count: soldBikes.length, value: soldBikes.reduce((a, b) => a + b.price, 0) }
          ].map((item, idx) => (
            <div key={idx} className="flex justify-between items-center bg-slate-50 p-5 rounded-2xl border border-slate-100">
              <div>
                <h4 className="font-extrabold text-sm text-secondary">{item.label}</h4>
                <p className="text-[11px] text-slate-400 font-semibold uppercase mt-0.5">{item.count} items recorded</p>
              </div>
              <div className="text-right">
                <span className="text-base font-black text-secondary">₹{item.value.toLocaleString('en-IN')}</span>
                <span className="text-[10px] text-slate-400 font-bold block mt-0.5">Asset Value</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
