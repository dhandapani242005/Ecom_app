import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Home, Search, Heart, GitCompare, MapPin } from 'lucide-react';

export default function BottomNav() {
  const { wishlist, comparedBikes } = useApp();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-3 bg-gradient-to-t from-background-app via-background-app/90 to-transparent">
      <nav className="glass mx-auto max-w-md rounded-2xl shadow-xl flex items-center justify-around py-2 px-3 border border-slate-200/80">
        {/* Home Link */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-300 ${
              isActive ? 'text-primary bg-primary/5 scale-105' : 'text-slate-500 hover:text-primary'
            }`
          }
        >
          <Home size={20} className="stroke-[2]" />
          <span className="text-[9px] font-semibold uppercase tracking-wider mt-1">Home</span>
        </NavLink>

        {/* Available Stock Link */}
        <NavLink
          to="/bikes"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-300 ${
              isActive ? 'text-primary bg-primary/5 scale-105' : 'text-slate-500 hover:text-primary'
            }`
          }
        >
          <Search size={20} className="stroke-[2]" />
          <span className="text-[9px] font-semibold uppercase tracking-wider mt-1">Stock</span>
        </NavLink>

        {/* Compare Specs Link */}
        <NavLink
          to="/compare"
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-300 ${
              isActive ? 'text-primary bg-primary/5 scale-105' : 'text-slate-500 hover:text-primary'
            }`
          }
        >
          <GitCompare size={20} className="stroke-[2]" />
          {comparedBikes.length > 0 && (
            <span className="absolute top-0.5 right-1.5 w-4 h-4 bg-accent text-white text-[8px] font-bold rounded-full flex items-center justify-center border border-white">
              {comparedBikes.length}
            </span>
          )}
          <span className="text-[9px] font-semibold uppercase tracking-wider mt-1">Compare</span>
        </NavLink>

        {/* Saved Link */}
        <NavLink
          to="/wishlist"
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-300 ${
              isActive ? 'text-primary bg-primary/5 scale-105' : 'text-slate-500 hover:text-primary'
            }`
          }
        >
          <Heart size={20} className="stroke-[2]" />
          {wishlist.length > 0 && (
            <span className="absolute top-0.5 right-1.5 w-4 h-4 bg-danger text-white text-[8px] font-bold rounded-full flex items-center justify-center border border-white animate-pulse">
              {wishlist.length}
            </span>
          )}
          <span className="text-[9px] font-semibold uppercase tracking-wider mt-1">Saved</span>
        </NavLink>

        {/* Showroom Link */}
        <NavLink
          to="/dealer-info"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-300 ${
              isActive ? 'text-primary bg-primary/5 scale-105' : 'text-slate-500 hover:text-primary'
            }`
          }
        >
          <MapPin size={20} className="stroke-[2]" />
          <span className="text-[9px] font-semibold uppercase tracking-wider mt-1">Showroom</span>
        </NavLink>
      </nav>
    </div>
  );
}
