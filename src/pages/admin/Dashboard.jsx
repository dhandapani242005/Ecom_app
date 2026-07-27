import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Layers, Activity, Shield, Users, MessageSquare, BadgePercent, CheckCircle, TrendingUp, Bell, Clock, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { bikes, inquiries, updateInquiryStatus } = useApp();

  // Metrics
  const totalBikes = bikes.length;
  const availableBikes = bikes.filter(b => b.status === 'Available').length;
  const soldBikes = bikes.filter(b => b.status === 'Sold').length;
  const reservedBikes = bikes.filter(b => b.status === 'Reserved').length;
  const totalEnquiries = inquiries.length;
  const pendingEnquiries = inquiries.filter(inq => inq.status === 'Pending');

  // Quick Action Triggers
  const handleInquiryStatusChange = (id, status) => {
    updateInquiryStatus(id, status);
  };

  // Mock revenue calculation
  const totalRevenue = bikes.filter(b => b.status === 'Sold').reduce((acc, curr) => acc + curr.price, 0);

  // SVG Chart Dimensions
  const chartHeight = 140;
  const chartWidth = 500;
  const points = [
    { label: "Jan", val: 40 },
    { label: "Feb", val: 65 },
    { label: "Mar", val: 50 },
    { label: "Apr", val: 85 },
    { label: "May", val: 75 },
    { label: "Jun", val: 95 },
    { label: "Jul", val: 60 }
  ];

  // Convert points to SVG coordinates
  const svgPoints = points.map((p, idx) => {
    const x = (idx / (points.length - 1)) * chartWidth;
    const y = chartHeight - (p.val / 100) * chartHeight;
    return { x, y, ...p };
  });

  const linePath = svgPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`;

  return (
    <div className="space-y-8 text-left">
      {/* Top Welcome bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-secondary my-0">Workspace Dashboard</h1>
          <p className="text-xs text-slate-400 font-medium mt-1">Showroom performance overview and live inquiry queue</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-white text-[11px] font-bold uppercase tracking-wider">
            <Shield size={12} /> Admin Mode
          </span>
          <button
            onClick={() => {
              toast.success("Synchronizing dashboard metrics...");
            }}
            className="p-2 bg-white border border-slate-200 text-slate-500 hover:text-primary rounded-xl transition-all"
            title="Refresh Metrics"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
            <Layers size={22} />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Fleet</span>
            <span className="text-2xl font-black text-secondary">{totalBikes}</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">{availableBikes} Available</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
            <CheckCircle size={22} />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Sold listings</span>
            <span className="text-2xl font-black text-secondary">{soldBikes}</span>
            <span className="text-[10px] text-emerald-500 block mt-0.5">+{reservedBikes} Reserved</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center shrink-0">
            <MessageSquare size={22} />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Inquiry Requests</span>
            <span className="text-2xl font-black text-secondary">{totalEnquiries}</span>
            <span className="text-[10px] text-amber-600 block mt-0.5">{pendingEnquiries.length} Pending Actions</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
            <TrendingUp size={22} />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Gross Sales</span>
            <span className="text-2xl font-black text-secondary">₹{totalRevenue.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Updated live</span>
          </div>
        </div>
      </div>

      {/* Analytics Graph & Recent Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sales Chart Container */}
        <div className="lg:col-span-8 bg-white rounded-[2.5rem] p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-black text-secondary my-0">Monthly Sales Trends</h2>
              <p className="text-[11px] text-slate-400 font-medium mt-0.5">Showroom deals performance record over 2026</p>
            </div>
            <span className="text-xs font-bold text-primary bg-primary/5 px-2.5 py-1 rounded">Gross Revenue Matrix</span>
          </div>

          {/* SVG Line Chart */}
          <div className="w-full overflow-hidden">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.00" />
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line x1="0" y1={chartHeight / 2} x2={chartWidth} y2={chartHeight / 2} stroke="#f1f5f9" strokeDasharray="4 4" />
              <line x1="0" y1={chartHeight / 4} x2={chartWidth} y2={chartHeight / 4} stroke="#f1f5f9" strokeDasharray="4 4" />
              <line x1="0" y1={(3 * chartHeight) / 4} x2={chartWidth} y2={(3 * chartHeight) / 4} stroke="#f1f5f9" strokeDasharray="4 4" />

              {/* Area */}
              <path d={areaPath} fill="url(#chartGrad)" />

              {/* Line */}
              <path d={linePath} fill="none" stroke="#2563EB" strokeWidth="2.5" />

              {/* Dots */}
              {svgPoints.map((p, idx) => (
                <circle key={idx} cx={p.x} cy={p.y} r="4.5" className="fill-white stroke-primary stroke-2" />
              ))}
            </svg>
            <div className="flex justify-between text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-4">
              {points.map((p, idx) => (
                <span key={idx}>{p.label}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Notifications panel */}
        <div className="lg:col-span-4 bg-white rounded-[2.5rem] p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-lg font-black text-secondary my-0 flex items-center gap-2 border-b border-slate-50 pb-3">
            <Bell size={18} className="text-primary" /> Activity Log
          </h2>

          <div className="space-y-4">
            <div className="flex gap-3 text-xs">
              <Clock className="text-slate-400 shrink-0 mt-0.5" size={14} />
              <div>
                <p className="font-semibold text-secondary">Ather 450X Status Upgrade</p>
                <p className="text-slate-400 text-[10px] mt-0.5">Gen 3 marked as Reserved (Deposit pending)</p>
              </div>
            </div>
            <div className="flex gap-3 text-xs">
              <Clock className="text-slate-400 shrink-0 mt-0.5" size={14} />
              <div>
                <p className="font-semibold text-secondary">New Test Ride Booking</p>
                <p className="text-slate-400 text-[10px] mt-0.5">David Kim requested callback on Yamaha R15</p>
              </div>
            </div>
            <div className="flex gap-3 text-xs">
              <Clock className="text-slate-400 shrink-0 mt-0.5" size={14} />
              <div>
                <p className="font-semibold text-secondary">Suzuki V-Strom marked Sold</p>
                <p className="text-slate-400 text-[10px] mt-0.5">Full payment received; RC transfer process started</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Enquiry Inbox Requests */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
        <h2 className="text-lg font-black text-secondary my-0 border-b border-slate-50 pb-4">Pending Customer Requests</h2>

        {pendingEnquiries.length === 0 ? (
          <div className="text-center py-10 text-slate-400 text-xs font-semibold">
            ✓ Inbox clear. No pending enquiries to respond.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs text-slate-600 min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-left bg-slate-50/50">
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Vehicle Refer</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Message</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingEnquiries.map(inq => (
                  <tr key={inq.id} className="border-b border-slate-50 hover:bg-slate-50/40 transition-colors">
                    <td className="p-4 font-semibold text-secondary">
                      <div>{inq.customerName}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{inq.customerPhone} | {inq.customerEmail}</div>
                    </td>
                    <td className="p-4 font-semibold text-secondary">{inq.bikeName}</td>
                    <td className="p-4">
                      <span className="bg-primary/10 text-primary px-2 py-0.5 rounded font-bold">{inq.type}</span>
                    </td>
                    <td className="p-4 max-w-xs truncate">{inq.message}</td>
                    <td className="p-4 text-right space-x-2 shrink-0">
                      <button
                        onClick={() => handleInquiryStatusChange(inq.id, 'Confirmed')}
                        className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-bold transition-colors"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => handleInquiryStatusChange(inq.id, 'Responded')}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold transition-colors"
                      >
                        Respond
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
