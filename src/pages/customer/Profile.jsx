import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { Heart, MessageSquare, Mail, Phone, Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BikeCard from '../../components/BikeCard';

export default function Profile() {
  const { wishlist, inquiries, bikes } = useApp();

  const savedBikes = bikes.filter(b => wishlist.includes(b.id));

  // Filter inquiries related to the simulated user "Johnathan Doe"
  const userInquiries = inquiries.filter(inq =>
    inq.customerName === "Johnathan Doe" || inq.customerEmail === "john.doe@gmail.com"
  );

  return (
    <div className="bg-mesh min-h-screen py-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Profile Card Header */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-indigo-50 border border-indigo-100/40 text-primary flex items-center justify-center font-black text-3xl shrink-0">
            JD
          </div>
          <div className="space-y-1.5 flex-grow text-center sm:text-left">
            <h1 className="text-2xl font-black text-secondary my-0">Johnathan Doe</h1>
            <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Premium Member</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 text-slate-500 text-xs pt-1 font-semibold">
              <span className="flex items-center gap-1"><Mail size={14} className="text-primary" /> john.doe@gmail.com</span>
              <span className="flex items-center gap-1"><Phone size={14} className="text-primary" /> +1 (555) 234-9876</span>
            </div>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-4 py-2 rounded-2xl text-xs font-black text-center uppercase tracking-wider">
            ● Active Account
          </div>
        </div>

        {/* Tab-like sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inquiry History */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md space-y-6">
              <h2 className="text-lg font-black text-secondary my-0 flex items-center gap-2 border-b border-slate-50 pb-4 uppercase">
                <MessageSquare size={20} className="text-primary" /> Appointment History
              </h2>

              {userInquiries.length === 0 ? (
                <div className="text-center py-10 text-slate-400 space-y-2 font-semibold">
                  <p className="text-sm">No Enquiry Requests Found</p>
                  <p className="text-xs">Your test ride and eligibility query history will show up here.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userInquiries.map(inq => (
                    <div key={inq.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-3 text-left">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                            inq.status === 'Confirmed' || inq.status === 'Approved'
                              ? 'bg-emerald-100 text-emerald-700'
                              : inq.status === 'Responded'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}>
                            {inq.status}
                          </span>
                          <h4 className="font-extrabold text-sm text-secondary mt-1 uppercase">{inq.type}</h4>
                        </div>
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase">{inq.date}</span>
                      </div>

                      <div className="text-xs space-y-1 text-slate-600 font-semibold">
                        <p><strong>Vehicle:</strong> {inq.bikeName}</p>
                        <p><strong>Message:</strong> {inq.message}</p>
                      </div>

                      {inq.status === 'Confirmed' && (
                        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 p-3 rounded-xl text-[11px] leading-relaxed font-semibold">
                          ✓ Showroom visit confirmed. Bring your driving license for the test ride.
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Saved Items in Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md space-y-6">
              <h2 className="text-lg font-black text-secondary my-0 flex items-center gap-2 border-b border-slate-50 pb-4 uppercase">
                <Heart size={20} className="text-danger fill-danger" /> Saved Bikes ({savedBikes.length})
              </h2>

              {savedBikes.length === 0 ? (
                <div className="text-center py-10 text-slate-400 space-y-2 font-semibold">
                  <p className="text-sm">No Saved Vehicles</p>
                  <p className="text-xs">Bikes you save will be listed here for quick checkouts.</p>
                  <Link to="/bikes" className="inline-block mt-4 text-xs font-bold text-primary hover:underline uppercase">
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedBikes.map(bike => (
                    <div key={bike.id} className="flex gap-4 border-b border-slate-50 pb-4 last:border-0 last:pb-0 items-center text-left">
                      <img src={bike.images?.[0] || 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800'} alt={bike.name} className="w-16 h-12 object-cover rounded-lg border border-slate-100 bg-slate-50 shrink-0" />
                      <div className="flex-grow space-y-0.5">
                        <Link to={`/bikes/${bike.id}`} className="font-extrabold text-xs text-secondary hover:text-primary transition-colors block line-clamp-1">
                          {bike.name}
                        </Link>
                        <span className="text-[10px] text-slate-400 font-bold block">₹{bike.price.toLocaleString('en-IN')}</span>
                      </div>
                      <Link to={`/bikes/${bike.id}`} className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-primary transition-colors shrink-0">
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
