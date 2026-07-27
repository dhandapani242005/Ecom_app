import React from 'react';
import { useApp } from '../../contexts/AppContext';
import BikeCard from '../../components/BikeCard';
import { Heart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const { wishlist, bikes } = useApp();

  const wishlistedBikes = bikes.filter(b => wishlist.includes(b.id));

  return (
    <div className="bg-mesh min-h-screen py-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-secondary my-0 flex items-center gap-2 uppercase">
              <Heart size={28} className="text-danger fill-danger" /> Saved Two-Wheelers
            </h1>
            <p className="text-xs text-slate-400 font-semibold mt-1">Quickly view and inquire about your saved two-wheelers</p>
          </div>
          <Link to="/bikes" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-primary transition-colors">
            <ArrowLeft size={14} className="mr-1.5" /> Back to Catalog
          </Link>
        </div>

        {wishlistedBikes.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-indigo-50/50 shadow-md max-w-lg mx-auto mt-10">
            <Heart className="mx-auto text-indigo-100 mb-4 animate-pulse" size={56} />
            <h3 className="font-extrabold text-lg text-secondary uppercase">Your Wishlist is Empty</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Find two-wheelers you love in our collection and save them here by clicking on the heart icon.
            </p>
            <Link
              to="/bikes"
              className="mt-6 inline-block px-6 py-3 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-50"
            >
              Start Browsing
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistedBikes.map(bike => (
              <BikeCard key={bike.id} bike={bike} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
