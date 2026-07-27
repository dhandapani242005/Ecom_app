import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { MapPin, Phone, Mail, Clock, HelpCircle, Star, MessageSquare } from 'lucide-react';
import { REVIEWS } from '../../data/mockData';

export default function DealerInfo() {
  const { dealerInfo } = useApp();

  return (
    <div className="bg-mesh min-h-screen py-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Banner Card */}
        <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-tr from-primary to-accent text-white p-8 sm:p-12 border border-white/20 shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(255,255,255,0.1),transparent)]" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1 bg-white/10 text-white border border-white/25 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md">
              ★ Top-Rated Showroom ({dealerInfo.rating}/5)
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white my-0 leading-tight uppercase">
              Welcome to {dealerInfo.name}
            </h1>
            <p className="text-sm sm:text-base text-indigo-50 leading-relaxed font-medium">
              We are a premier certified pre-owned two-wheeler showroom. Every vehicle in our fleet is checked across 150 points for absolute performance, mechanical integrity, and verified paperwork.
            </p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Business profile and hours */}
          <div className="lg:col-span-8 space-y-8">
            {/* Gallery / Showroom Photos */}
            <div className="bg-white rounded-[2rem] p-6 border border-indigo-50/50 shadow-md space-y-4">
              <h2 className="text-lg font-black text-secondary my-0 uppercase">Our Showroom Gallery</h2>
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {dealerInfo.images.map((img, idx) => (
                  <div key={idx} className="aspect-video rounded-xl overflow-hidden bg-slate-50 border border-slate-100">
                    <img src={img} alt={`showroom-${idx}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </div>

            {/* Google Map Mock Placeholder */}
            <div className="bg-white rounded-[2rem] p-6 border border-indigo-50/50 shadow-md space-y-4">
              <h2 className="text-lg font-black text-secondary my-0 uppercase">Showroom Location</h2>
              <div className="h-64 sm:h-80 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 relative flex items-center justify-center p-6 text-center">
                {/* Simulated Google Map Background */}
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#6366F1_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 space-y-3 max-w-sm">
                  <MapPin className="mx-auto text-primary animate-bounce" size={32} />
                  <h4 className="font-extrabold text-secondary text-sm uppercase">Interactive GPS Location Map</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    {dealerInfo.address} <br />
                    Latitude: {dealerInfo.firebaseConfig.projectId}-lat / Longitude: {dealerInfo.firebaseConfig.projectId}-lng
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(dealerInfo.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 px-4 py-2.5 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-50"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Customer reviews listing */}
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md space-y-6">
              <div className="flex justify-between items-center border-b border-slate-50 pb-4">
                <h2 className="text-lg font-black text-secondary my-0 uppercase">Showroom Reviews</h2>
                <div className="flex items-center gap-1.5 bg-indigo-50/50 border border-indigo-100/30 px-3 py-1 rounded-xl text-xs font-extrabold text-primary">
                  <Star className="text-amber-500 fill-amber-500" size={14} /> {dealerInfo.rating} ({dealerInfo.reviewsCount} reviews)
                </div>
              </div>
              <div className="space-y-6">
                {REVIEWS.map(rev => (
                  <div key={rev.id} className="flex gap-4 border-b border-slate-50 pb-6 last:border-b-0 last:pb-0">
                    <img src={rev.avatar} alt={rev.name} className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-100" />
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-extrabold text-sm text-secondary">{rev.name}</h4>
                        <span className="text-slate-400 text-[10px] font-bold uppercase">{rev.date}</span>
                      </div>
                      <div className="flex text-amber-500 text-[11px] mb-1">
                        {"★".repeat(rev.rating)}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">"{rev.comment}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Business Details Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md space-y-6">
              <h2 className="text-lg font-black text-secondary my-0 border-b border-slate-50 pb-3 uppercase">Contact Details</h2>

              <div className="space-y-5">
                <div className="flex items-start space-x-3.5 text-sm">
                  <MapPin className="text-primary shrink-0 mt-0.5" size={20} />
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Address</span>
                    <p className="font-extrabold text-secondary leading-tight mt-1">{dealerInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 text-sm">
                  <Phone className="text-primary shrink-0 mt-0.5" size={20} />
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Call Showroom</span>
                    <a href={`tel:${dealerInfo.phone}`} className="font-extrabold text-secondary hover:text-primary transition-colors block mt-1">
                      {dealerInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 text-sm">
                  <Mail className="text-primary shrink-0 mt-0.5" size={20} />
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Email Address</span>
                    <a href={`mailto:${dealerInfo.email}`} className="font-extrabold text-secondary hover:text-primary transition-colors block mt-1">
                      {dealerInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Mobile Quick Contacts */}
              <div className="pt-4 border-t border-slate-100/60 flex gap-2">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(dealerInfo.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all hover:bg-primary-hover active:scale-95 cursor-pointer"
                >
                  <MapPin size={12} className="stroke-[2.5]" /> Directions
                </a>
                <a
                  href={`https://wa.me/${dealerInfo.phone ? dealerInfo.phone.replace(/[^0-9]/g, '') : '15558392453'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all hover:bg-emerald-500 active:scale-95 cursor-pointer"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md space-y-4">
              <h2 className="text-lg font-black text-secondary my-0 border-b border-slate-50 pb-3 uppercase">Business Hours</h2>
              <ul className="space-y-3.5 text-xs font-semibold">
                {dealerInfo.workingHours.map((wh, idx) => (
                  <li key={idx} className="flex justify-between border-b border-slate-100 pb-2.5 last:border-b-0 last:pb-0">
                    <span className="text-slate-500">{wh.days}</span>
                    <span className="font-extrabold text-secondary">{wh.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
