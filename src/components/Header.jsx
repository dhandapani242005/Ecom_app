import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Heart, GitCompare, User, Menu, X, Share2, Phone, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Header() {
  const { wishlist, comparedBikes, dealerInfo } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleShareApp = () => {
    const catalogUrl = `${window.location.origin}/bikes`;
    navigator.clipboard.writeText(catalogUrl);
    toast.success("Catalog link copied! Share it with friends to show them our fleet!");
  };

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-100/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Branding */}
          <Link to="/" className="flex items-center space-x-3 group">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20 transform group-hover:scale-105 transition-all duration-300">
              {dealerInfo.logo}
            </span>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-secondary group-hover:text-primary transition-colors">
                {dealerInfo.name}
              </span>
              <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase hidden sm:block">
                {dealerInfo.slogan}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8 text-sm font-bold">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/bikes"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'
                }`
              }
            >
              Available Stock
            </NavLink>
            <NavLink
              to="/compare"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'
                }`
              }
            >
              Compare Specs
            </NavLink>
            <NavLink
              to="/dealer-info"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'
                }`
              }
            >
              Our Showroom
            </NavLink>
          </nav>

          {/* Action Icons and Share Button */}
          <div className="hidden md:flex items-center space-x-5">
            {/* Compare Badge */}
            <Link
              to="/compare"
              className="relative p-2 text-slate-500 hover:text-primary hover:bg-indigo-50/50 rounded-full transition-all duration-300"
              title="Compare Vehicles"
            >
              <GitCompare size={22} />
              {comparedBikes.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {comparedBikes.length}
                </span>
              )}
            </Link>

            {/* Wishlist Badge */}
            <Link
              to="/wishlist"
              className="relative p-2 text-slate-500 hover:text-primary hover:bg-indigo-50/50 rounded-full transition-all duration-300"
              title="Saved Vehicles"
            >
              <Heart size={22} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Customer Profile */}
            <Link
              to="/profile"
              className="p-2 text-slate-500 hover:text-primary hover:bg-indigo-50/50 rounded-full transition-all duration-300"
              title="My Account"
            >
              <User size={22} />
            </Link>

            {/* Share Stock Link CTA */}
            <button
              onClick={handleShareApp}
              className="premium-btn flex items-center space-x-1.5 px-5 py-2.5 text-xs font-extrabold"
            >
              <Share2 size={14} />
              <span>Share Stock Link</span>
            </button>
          </div>

          {/* Mobile action bar instead of hamburger menu */}
          <div className="md:hidden flex items-center space-x-2">
            {/* WhatsApp Chat Link */}
            <a
              href={`https://wa.me/${dealerInfo.phone ? dealerInfo.phone.replace(/[^0-9]/g, '') : '15558392453'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-full transition-all duration-300"
              title="WhatsApp Showroom"
            >
              <MessageCircle size={20} className="stroke-[2.5]" />
            </a>

            {/* Direct Phone Call Link */}
            <a
              href={`tel:${dealerInfo.phone || '+15558392453'}`}
              className="p-2 text-primary hover:text-primary-hover hover:bg-indigo-50/50 rounded-full transition-all duration-300"
              title="Call Showroom"
            >
              <Phone size={20} className="stroke-[2.5]" />
            </a>

            {/* Profile / Account link */}
            <Link
              to="/profile"
              className="p-2 text-slate-500 hover:text-primary hover:bg-indigo-50/50 rounded-full transition-all duration-300"
              title="My Account"
            >
              <User size={20} className="stroke-[2.5]" />
            </Link>

            {/* Share Stock Link */}
            <button
              onClick={handleShareApp}
              className="p-2 text-slate-500 hover:text-primary hover:bg-indigo-50/50 rounded-full transition-all duration-300"
              title="Share Catalog"
            >
              <Share2 size={18} className="stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
