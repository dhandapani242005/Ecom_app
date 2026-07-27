import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import BikeCard from '../../components/BikeCard';
import { Heart, GitCompare, Share2, Phone, Calendar, Shield, HelpCircle, MapPin, Calculator, Send, AlertTriangle, ArrowLeft, Check, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BikeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { bikes, wishlist, toggleWishlist, comparedBikes, addToCompare, submitInquiry, addToRecentlyViewed, dealerInfo } = useApp();

  const bike = bikes.find(b => b.id === id);

  // Gallery Active Image
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Loan Calculator State
  const [downPayment, setDownPayment] = useState(30000);
  const [tenureMonths, setTenureMonths] = useState(24);
  const [interestRate] = useState(9.5); // % p.a.

  // Booking / Inquiry Form State
  const [inqType, setInqType] = useState('Test Ride Request');
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custMessage, setCustMessage] = useState('');

  // Track recently viewed on load
  useEffect(() => {
    if (bike) {
      addToRecentlyViewed(bike.id);
      setActiveImgIndex(0);
      // set default downpayment to ~20% of bike price
      setDownPayment(Math.round(bike.price * 0.2));
    }
  }, [bike]);

  if (!bike) {
    return (
      <div className="bg-mesh min-h-screen py-16 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-3xl border border-slate-100 shadow-md">
          <AlertTriangle className="mx-auto text-danger mb-4" size={48} />
          <h2 className="font-extrabold text-xl text-secondary">Vehicle Not Found</h2>
          <p className="text-sm text-slate-400 mt-2">This listing might have been sold or removed from the database.</p>
          <Link to="/bikes" className="mt-6 inline-block px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all">
            Return to Browse
          </Link>
        </div>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(bike.id);
  const isCompared = comparedBikes.some(b => b.id === bike.id);

  // Calculate EMI
  const loanAmount = Math.max(0, bike.price - downPayment);
  const monthlyInterestRate = interestRate / 12 / 100;
  const emi = loanAmount > 0
    ? Math.round((loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, tenureMonths)) / (Math.pow(1 + monthlyInterestRate, tenureMonths) - 1))
    : 0;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Listing link copied to clipboard!");
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!custName || !custPhone || !custEmail) {
      toast.error("Please fill in all contact fields.");
      return;
    }
    submitInquiry({
      bikeId: bike.id,
      bikeName: bike.name,
      type: inqType,
      message: custMessage || `Requesting details regarding ${bike.name}.`,
      customerName: custName,
      customerEmail: custEmail,
      customerPhone: custPhone
    });
    // Reset Form
    setCustName('');
    setCustPhone('');
    setCustEmail('');
    setCustMessage('');
  };

  // Get similar price bikes
  const similarBikes = bikes
    .filter(b => b.id !== bike.id && b.status === 'Available' && Math.abs(b.price - bike.price) <= 60000)
    .slice(0, 3);

  return (
    <div className="bg-mesh min-h-screen py-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link to="/bikes" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-primary transition-colors">
            <ArrowLeft size={14} className="mr-1.5" /> Back to listings
          </Link>
          <span className="text-xs text-slate-400 font-semibold">REF: {bike.id.toUpperCase()}</span>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Images & Overview */}
          <div className="lg:col-span-8 space-y-8">
            {/* Gallery Card */}
            <div className="bg-white rounded-[2rem] p-4 border border-indigo-50/50 shadow-md space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                <img
                  src={bike.images?.[activeImgIndex] || 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800'}
                  alt={bike.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-1">
                {(bike.images || []).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIndex(idx)}
                    className={`w-20 sm:w-24 aspect-square rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImgIndex === idx ? 'border-primary shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`thumbnail-${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Vehicle Overview Condition Sheet */}
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md space-y-6">
              <h2 className="text-xl font-black text-secondary my-0 border-b border-slate-50 pb-4 uppercase">Apex Inspection Report</h2>

              {/* Score Ratings Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Engine & Clutch</span>
                  <p className="font-extrabold text-secondary mt-1">{bike.specs.engineCondition}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Chassis & Body</span>
                  <p className="font-extrabold text-secondary mt-1">{bike.specs.bodyCondition}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Tyres / Wheels</span>
                  <p className="font-extrabold text-secondary mt-1">{bike.specs.tyreCondition}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Battery Health</span>
                  <p className="font-extrabold text-secondary mt-1">{bike.specs.batteryCondition}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Brake Assembly</span>
                  <p className="font-extrabold text-secondary mt-1">{bike.specs.brakeCondition}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Suspension Units</span>
                  <p className="font-extrabold text-secondary mt-1">{bike.specs.suspension}</p>
                </div>
              </div>

              {/* Full Specs List */}
              <div className="border-t border-slate-100 pt-6">
                <h3 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-4">Technical Specifications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 text-sm">
                  {[
                    { label: "Engine Displacement", value: bike.engineCC > 0 ? `${bike.engineCC} cc` : 'Electric' },
                    { label: "Fuel Type", value: bike.fuelType },
                    { label: "Transmission Type", value: bike.transmission },
                    { label: "Registered Color", value: bike.color },
                    { label: "Mileage / Range", value: bike.engineCC > 0 ? `${bike.mileage} km/l` : `${bike.mileage} km range` },
                    { label: "Current Ownership", value: bike.ownership },
                    { label: "Insurance Cover Status", value: bike.specs.insuranceStatus },
                    { label: "Insurance Validity Period", value: bike.specs.insuranceExpiry },
                    { label: "RTO Registration Card", value: bike.specs.rcStatus },
                    { label: "Pollution PUC Cert", value: bike.specs.puc },
                    { label: "Keys Available", value: `${bike.specs.numKeys} keys` },
                    { label: "Accident Claim History", value: bike.specs.accidentHistory }
                  ].map((spec, index) => (
                    <div key={index} className="flex justify-between border-b border-slate-50 pb-2">
                      <span className="text-slate-500 font-semibold">{spec.label}</span>
                      <span className="font-extrabold text-secondary">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="border-t border-slate-100 pt-6 space-y-3 text-sm text-slate-600 leading-relaxed">
                <h3 className="font-bold text-xs text-slate-400 uppercase tracking-wider my-0">Dealer Insights</h3>
                <p className="font-medium">{bike.description}</p>
                <div className="bg-indigo-50/50 rounded-2xl p-4 border border-indigo-100/40 text-xs italic text-slate-600">
                  <strong>Manager's Note:</strong> {bike.dealerNotes}
                </div>
              </div>

              {/* Features Lists */}
              <div className="border-t border-slate-100 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-3">Highlights & Features</h4>
                  <ul className="space-y-2">
                    {bike.features.map((feat, i) => (
                      <li key={i} className="flex items-center space-x-2 text-xs text-slate-600 font-semibold">
                        <Check size={14} className="text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-3">Included Documents</h4>
                  <ul className="space-y-2">
                    {bike.documents.map((doc, i) => (
                      <li key={i} className="flex items-center space-x-2 text-xs text-slate-600 font-semibold">
                        <CheckCircle2 size={14} className="text-primary shrink-0" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing, Finance Calculator & Enquiries */}
          <div className="lg:col-span-4 space-y-8">
            {/* Purchase Options / Actions Card */}
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md space-y-6">
              <div className="space-y-2 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-primary bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded uppercase tracking-wider">Certified Showroom</span>
                  <div className="flex gap-2">
                    <button onClick={handleShare} className="p-2 text-slate-400 hover:text-primary transition-colors bg-slate-50 border border-slate-100 rounded-lg" title="Share Listing">
                      <Share2 size={16} />
                    </button>
                    <button onClick={() => toggleWishlist(bike.id)} className={`p-2 transition-colors border border-slate-100 rounded-lg ${isWishlisted ? 'bg-danger/10 border-danger/25 text-danger' : 'bg-slate-50 text-slate-400 hover:text-danger'}`} title="Save">
                      <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
                    </button>
                    <button onClick={() => addToCompare(bike)} className={`p-2 transition-colors border border-slate-100 rounded-lg ${isCompared ? 'bg-accent/10 border-accent/25 text-accent' : 'bg-slate-50 text-slate-400 hover:text-accent'}`} title="Compare">
                      <GitCompare size={16} />
                    </button>
                  </div>
                </div>
                <h1 className="font-extrabold text-2xl text-secondary my-0 leading-tight">{bike.name}</h1>
                <p className="text-xs text-slate-400 font-bold uppercase">{bike.variant}</p>
              </div>

              {/* Price Details */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-left">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Offer price</span>
                <div className="flex items-baseline space-x-2.5 mt-1">
                  <span className="text-3xl font-black text-secondary">₹{bike.price.toLocaleString('en-IN')}</span>
                  {bike.discount > 0 && (
                    <span className="text-sm text-slate-400 line-through">₹{bike.originalPrice.toLocaleString('en-IN')}</span>
                  )}
                </div>
                {bike.negotiable && (
                  <span className="inline-block mt-2 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2.5 py-0.5 rounded uppercase tracking-wider">
                    Negotiable
                  </span>
                )}
              </div>

              {/* Immediate CTA Buttons */}
              <div className="space-y-3">
                <a
                  href={`tel:+15558392453`}
                  className="w-full py-3.5 bg-secondary hover:bg-slate-800 text-white rounded-xl text-xs font-bold tracking-wider uppercase text-center flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Phone size={14} /> Call Showroom Manager
                </a>
                <a
                  href={`https://wa.me/15558392453?text=Hi,%20I'm%20interested%20in%20the%20${encodeURIComponent(bike.name)}%20for%20₹${bike.price}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold tracking-wider uppercase text-center flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  WhatsApp Inquiry
                </a>
              </div>
            </div>

            {/* EMI Finance Calculator */}
            {bike.emiAvailable && (
              <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md space-y-5 text-left">
                <h3 className="font-extrabold text-xs text-secondary uppercase tracking-wider flex items-center gap-2">
                  <Calculator size={18} className="text-primary" /> Loan EMI Calculator
                </h3>
                <p className="text-xs text-slate-400">Estimate your monthly budget. Interest rate is fixed at 9.5% per annum.</p>

                {/* Downpayment Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-500">Down Payment</span>
                    <span className="text-secondary font-extrabold">₹{downPayment.toLocaleString('en-IN')}</span>
                  </div>
                  <input
                    type="range"
                    min="15000"
                    max={bike.price - 10000}
                    step="5000"
                    value={downPayment}
                    onChange={(e) => setDownPayment(parseInt(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                    <span>Min ₹15K</span>
                    <span>Max ₹{(bike.price - 10000).toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Tenure Selector */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-500 block">Tenure Plan</span>
                  <div className="grid grid-cols-4 gap-2">
                    {[12, 24, 36, 48].map((months) => (
                      <button
                        key={months}
                        onClick={() => setTenureMonths(months)}
                        className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                          tenureMonths === months
                            ? 'bg-primary border-primary text-white shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {months}m
                      </button>
                    ))}
                  </div>
                </div>

                {/* Computed output box */}
                <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wide block">Estimated EMI</span>
                    <p className="text-2xl font-black text-primary mt-0.5">₹{emi.toLocaleString('en-IN')}<span className="text-xs font-normal">/mo</span></p>
                  </div>
                  <div className="text-right text-[10px] text-slate-400 space-y-0.5 font-semibold">
                    <p>Loan: ₹{(bike.price - downPayment).toLocaleString('en-IN')}</p>
                    <p>Fixed Rate: 9.5%</p>
                  </div>
                </div>
              </div>
            )}

            {/* Test Ride / Detail Inquiry Form */}
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-indigo-50/50 shadow-md space-y-4">
              <h3 className="font-extrabold text-xs text-secondary border-b border-slate-50 pb-3 my-0 uppercase tracking-wider">Book Appointment</h3>

              <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs text-left">
                {/* Select Type */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Inquiry Purpose</label>
                  <select
                    value={inqType}
                    onChange={(e) => setInqType(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                  >
                    <option value="Test Ride Request">Schedule Test Ride</option>
                    <option value="Price Enquiry">Price Negotiation</option>
                    <option value="Loan Eligibility">Loan Eligibility Check</option>
                    <option value="Document Query">Document & NOC Query</option>
                  </select>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter name"
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +1 (555) 000-0000"
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. name@example.com"
                    value={custEmail}
                    onChange={(e) => setCustEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>

                {/* Note */}
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Additional Message (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Available for test ride on Saturday..."
                    value={custMessage}
                    onChange={(e) => setCustMessage(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full premium-btn py-3 flex items-center justify-center gap-1.5"
                >
                  <Send size={12} /> Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Related Bikes Section */}
        {similarBikes.length > 0 && (
          <section className="mt-16 pt-8 border-t border-slate-100">
            <h2 className="text-2xl font-black text-secondary my-0 mb-6 uppercase">Similar Priced Fleet</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
              {similarBikes.map(sim => (
                <BikeCard key={sim.id} bike={sim} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky CTA Bar */}
      <div className="fixed bottom-[68px] left-0 right-0 z-40 lg:hidden p-3 bg-gradient-to-t from-background-app via-background-app/80 to-transparent pointer-events-none">
        <div className="glass mx-auto max-w-md rounded-2xl shadow-xl flex items-center justify-between p-3.5 border border-slate-200/80 pointer-events-auto bg-white/95">
          <div className="text-left">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Offer Price</span>
            <div className="flex items-baseline space-x-1 mt-0.5">
              <span className="text-base font-black text-secondary">₹{bike.price.toLocaleString('en-IN')}</span>
              {bike.emiAvailable && (
                <span className="text-[8px] text-primary font-bold ml-1.5 bg-primary/5 px-1 py-0.5 rounded">EMI Option</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${dealerInfo.phone || '+15558392453'}`}
              className="px-4 py-2.5 bg-secondary text-white rounded-xl text-[10px] font-black uppercase flex items-center gap-1 shadow-sm transition-all active:scale-95"
            >
              <Phone size={12} className="stroke-[2.5]" /> Call Showroom
            </a>
            <a
              href={`https://wa.me/${dealerInfo.phone ? dealerInfo.phone.replace(/[^0-9]/g, '') : '15558392453'}?text=Hi,%20I'm%2520interested%20in%20the%20${encodeURIComponent(bike.name)}%20for%20₹${bike.price}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase flex items-center gap-1 shadow-sm transition-all active:scale-95"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
