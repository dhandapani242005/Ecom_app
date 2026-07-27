import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { LayoutDashboard, Bike, Users, FileBarChart, Settings, Home, LogOut, Menu, X, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminLayout() {
  const { dealerInfo, setCurrentRole } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSwitchToCustomer = () => {
    setCurrentRole('customer');
    toast.success("Switched to Customer view");
    navigate('/');
  };

  const navItems = [
    { label: "Dashboard", path: "/admin", icon: <LayoutDashboard size={18} /> },
    { label: "Fleet / Bikes", path: "/admin/bikes", icon: <Bike size={18} /> },
    { label: "Inquiries & Customers", path: "/admin/customers", icon: <Users size={18} /> },
    { label: "Reports & Analytics", path: "/admin/reports", icon: <FileBarChart size={18} /> },
    { label: "Settings", path: "/admin/settings", icon: <Settings size={18} /> }
  ];

  return (
    <div className="flex min-h-screen bg-background-app text-slate-800">
      {/* Dark Sidebar Panel */}
      <aside
        className={`bg-secondary text-slate-300 w-64 shrink-0 transition-all duration-300 flex flex-col justify-between border-r border-slate-800 relative z-30 ${
          sidebarOpen ? 'ml-0' : '-ml-64'
        }`}
      >
        <div className="space-y-6 pt-6">
          {/* Brand Logo Header */}
          <div className="px-6 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3 group">
              <span className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/30">
                {dealerInfo.logo}
              </span>
              <div className="text-left">
                <span className="font-extrabold text-sm tracking-tight text-white block">
                  {dealerInfo.name}
                </span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest block">
                  Admin Console
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 px-3">
            {navItems.map((item, idx) => (
              <NavLink
                key={idx}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-md shadow-primary/10'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Footer / Switch action */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={handleSwitchToCustomer}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-slate-800 hover:bg-slate-700/80 text-white rounded-xl text-xs font-bold transition-all"
          >
            <Home size={14} />
            <span>Customer Website</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 hover:bg-slate-50 text-slate-500 rounded-lg"
              title={sidebarOpen ? "Collapse Menu" : "Expand Menu"}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <span className="text-xs font-bold text-slate-400 tracking-wider uppercase hidden sm:inline-block">
              Dealer Management System
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Quick Firebase Status Tag */}
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-50 text-[10px] text-slate-500 font-semibold border border-slate-100">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Firebase Ready
            </span>

            {/* Profile Avatar */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs border border-slate-200">
                A
              </div>
              <span className="text-xs font-bold text-secondary hidden sm:inline-block">Apex Admin</span>
            </div>
          </div>
        </header>

        {/* Content Box */}
        <main className="flex-grow p-6 sm:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
