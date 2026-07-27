import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { MOCK_CUSTOMERS } from '../../data/mockData';
import { Users, MessageSquare, Phone, Mail, CheckCircle2, ChevronRight, User } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CustomerManagement() {
  const { inquiries, updateInquiryStatus } = useApp();

  const [activeTab, setActiveTab] = useState('inquiries'); // 'inquiries' or 'customers'

  const handleStatusChange = (id, status) => {
    updateInquiryStatus(id, status);
  };

  return (
    <div className="space-y-8 text-left">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-black text-secondary my-0">Customer & Inquiry Relations</h1>
        <p className="text-xs text-slate-400 font-medium mt-1">Manage showroom visitors, callback requests, and booking statuses</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-white rounded-2xl p-1 border border-slate-100 shadow-sm w-fit">
        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'inquiries' ? 'bg-primary text-white' : 'text-slate-500 hover:text-primary'
          }`}
        >
          Appointment Enquiries ({inquiries.length})
        </button>
        <button
          onClick={() => setActiveTab('customers')}
          className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'customers' ? 'bg-primary text-white' : 'text-slate-500 hover:text-primary'
          }`}
        >
          Customer Profiles ({MOCK_CUSTOMERS.length})
        </button>
      </div>

      {activeTab === 'inquiries' ? (
        /* Inquiries Database Table */
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-x-auto">
          <table className="w-full border-collapse text-xs text-slate-600 min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 text-slate-400 font-bold uppercase tracking-wider text-left">
                <th className="p-5">Inquiry Reference</th>
                <th className="p-5">Customer Name & Contact</th>
                <th className="p-5">Vehicle Name</th>
                <th className="p-5">Type / Reason</th>
                <th className="p-5">Notes / Message</th>
                <th className="p-5">Status</th>
                <th className="p-5 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400 font-semibold">
                    No inquiries recorded in the history logs.
                  </td>
                </tr>
              ) : (
                inquiries.map(inq => (
                  <tr key={inq.id} className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                    <td className="p-5 font-semibold text-secondary">
                      {inq.id.toUpperCase()} <br />
                      <span className="text-[10px] text-slate-400 font-medium">{inq.date}</span>
                    </td>
                    <td className="p-5 font-semibold text-secondary">
                      <div>{inq.customerName}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{inq.customerPhone}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{inq.customerEmail}</div>
                    </td>
                    <td className="p-5 font-semibold text-secondary">
                      {inq.bikeName}
                    </td>
                    <td className="p-5">
                      <span className="bg-primary/10 text-primary px-2 py-0.5 rounded font-bold uppercase tracking-wide text-[10px]">
                        {inq.type}
                      </span>
                    </td>
                    <td className="p-5 max-w-xs truncate" title={inq.message}>
                      {inq.message}
                    </td>
                    <td className="p-5">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wide ${
                        inq.status === 'Confirmed' || inq.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-700'
                          : inq.status === 'Responded'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {inq.status}
                      </span>
                    </td>
                    <td className="p-5 text-right space-x-2 shrink-0">
                      <button
                        onClick={() => handleStatusChange(inq.id, 'Confirmed')}
                        className="px-2 py-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded font-bold text-[10px]"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => handleStatusChange(inq.id, 'Responded')}
                        className="px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded font-bold text-[10px]"
                      >
                        Respond
                      </button>
                      <button
                        onClick={() => handleStatusChange(inq.id, 'Pending')}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded font-bold text-[10px]"
                      >
                        Reset
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : (
        /* Customer List Profile Views */
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {MOCK_CUSTOMERS.map(cust => (
            <div key={cust.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center gap-4 border-b border-slate-50 pb-4">
                <div className="w-12 h-12 bg-primary/10 text-primary font-bold rounded-2xl flex items-center justify-center text-lg uppercase">
                  {cust.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-secondary">{cust.name}</h4>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">{cust.status}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-500">
                <div className="flex items-center gap-2"><Phone size={14} /> {cust.phone}</div>
                <div className="flex items-center gap-2"><Mail size={14} /> {cust.email}</div>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-500">Recorded Enquiries</span>
                <span className="font-extrabold text-secondary">{cust.inquiries.length} requests</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
