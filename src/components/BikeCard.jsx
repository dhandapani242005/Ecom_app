import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, GitCompare, Calendar, Zap, ArrowRight } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function BikeCard({ bike }) {
  const { wishlist, toggleWishlist, comparedBikes, addToCompare, removeFromCompare } = useApp();

  const isWishlisted = wishlist.includes(bike.id);
  const isCompared = comparedBikes.some(b => b.id === bike.id);

  const discountPercentage = Math.round((bike.discount / bike.originalPrice) * 100);

  const handleCompareClick = (e) => {
    e.preventDefault();
    if (isCompared) {
      removeFromCompare(bike.id);
    } else {
      addToCompare(bike);
    }
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    toggleWishlist(bike.id);
  };

  return (
    <div className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl card-glow-dual border border-slate-100/90 flex flex-col h-full text-left transition-all duration-300">
      {/* Floating Badges */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap gap-1 max-w-[70%]">
        {bike.featured && (
          <span className="bg-primary text-white text-[7px] sm:text-[9px] font-black px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg tracking-wider uppercase shadow-sm">
            Featured
          </span>
        )}
        {bike.trending && (
          <span className="bg-accent text-white text-[7px] sm:text-[9px] font-black px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg tracking-wider uppercase shadow-sm">
            Trending
          </span>
        )}
      </div>

      <div className="absolute top-2.5 right-2.5 z-10 flex gap-1 sm:gap-2">
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-md backdrop-blur-md transition-all duration-300 ${
            isWishlisted
              ? 'bg-danger text-white hover:bg-danger/90'
              : 'bg-white/90 hover:bg-white text-slate-600 hover:text-danger'
          }`}
          title="Save to Wishlist"
        >
          <Heart size={13} fill={isWishlisted ? 'currentColor' : 'none'} className="sm:w-[15px] sm:h-[15px]" />
        </button>

        {/* Compare Button */}
        <button
          onClick={handleCompareClick}
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-md backdrop-blur-md transition-all duration-300 ${
            isCompared
              ? 'bg-accent text-white hover:bg-accent/90'
              : 'bg-white/90 hover:bg-white text-slate-600 hover:text-accent'
          }`}
          title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
        >
          <GitCompare size={13} className="sm:w-[15px] sm:h-[15px]" />
        </button>
      </div>

      {/* Recessed Framed Image Container */}
      <div className="p-2 sm:p-3 pb-0">
        <Link to={`/bikes/${bike.id}`} className="relative block overflow-hidden aspect-square rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-100">
          <img
            src={bike.images?.[0] || 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800'}
            alt={bike.name}
            className="w-full h-full object-cover transform group-hover:scale-104 transition-all duration-500 ease-out"
            loading="lazy"
          />
          {bike.status !== 'Available' && (
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center">
              <span className={`text-white text-[8px] sm:text-[10px] font-black px-2 sm:px-4 py-1 sm:py-2 rounded-lg sm:rounded-xl shadow-lg uppercase tracking-wider ${
                bike.status === 'Sold' ? 'bg-danger/90' : 'bg-amber-600/90'
              }`}>
                {bike.status}
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Content Area */}
      <div className="p-3 sm:p-5 flex flex-col flex-grow">
        {/* Brand & Ownership Row */}
        <div className="flex items-center justify-between mb-1 sm:mb-2">
          <span className="uppercase tracking-widest text-[8px] sm:text-[9px] font-black text-primary/80 truncate max-w-[65%]">
            {bike.brand}
          </span>
          <span className="text-[7px] sm:text-[9px] font-bold text-slate-500 uppercase truncate">
            {bike.ownership.replace(' Owner', '')}
          </span>
        </div>

        {/* Vehicle Name */}
        <h3 className="font-extrabold text-xs sm:text-base text-secondary group-hover:text-primary transition-colors line-clamp-1 mb-1 sm:mb-2">
          <Link to={`/bikes/${bike.id}`}>{bike.name}</Link>
        </h3>

        {/* Pricing Row */}
        <div className="flex flex-wrap items-baseline gap-1 sm:gap-2 mb-2 sm:mb-3.5">
          <span className="text-sm sm:text-xl font-black text-secondary">
            ₹{bike.price.toLocaleString('en-IN')}
          </span>
          {bike.discount > 0 ? (
            <div className="flex items-baseline gap-0.5 sm:gap-1">
              <span className="text-[9px] sm:text-xs text-slate-400 line-through">
                ₹{bike.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-[7px] sm:text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1 sm:px-2 py-0.5 rounded-md">
                -{discountPercentage}%
              </span>
            </div>
          ) : (
            <span className="text-[7px] sm:text-[10px] text-slate-400 font-bold uppercase">Certified</span>
          )}
        </div>

        {/* Clean Spec Tags */}
        <div className="flex flex-wrap gap-1 mb-3 sm:mb-5">
          <span className="bg-slate-50 border border-slate-100 text-slate-600 text-[8px] sm:text-[10px] font-semibold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg">
            {bike.registrationYear} Reg
          </span>
          <span className="bg-slate-50 border border-slate-100 text-slate-600 text-[8px] sm:text-[10px] font-semibold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg">
            {bike.kilometersDriven >= 1000 ? `${(bike.kilometersDriven / 1000).toFixed(0)}k km` : `${bike.kilometersDriven} km`}
          </span>
          <span className="bg-slate-50 border border-slate-100 text-slate-600 text-[8px] sm:text-[10px] font-semibold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg">
            {bike.engineCC > 0 ? `${bike.engineCC} cc` : 'EV'}
          </span>
        </div>

        {/* Full-width Details Button at the bottom of the card */}
        <div className="mt-auto pt-2 sm:pt-3 border-t border-slate-100/60 flex flex-col gap-1.5">
          <div className="hidden sm:flex justify-between items-center text-[10px] font-semibold text-slate-400">
            <span>EMI Plans Available</span>
            <span className="font-extrabold text-secondary">From ₹3,500/mo</span>
          </div>
          <Link
            to={`/bikes/${bike.id}`}
            className="w-full premium-btn py-2 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-1 text-[9px] sm:text-xs font-extrabold uppercase transition-all shadow-sm"
          >
            <span>Details</span> <ArrowRight size={11} className="sm:w-[13px] sm:h-[13px]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
