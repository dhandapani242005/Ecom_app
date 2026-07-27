import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import BikeCard from '../../components/BikeCard';
import { Search, Shield, CheckCircle, BadgePercent, ChevronRight, HelpCircle, Phone, ArrowRight, Zap, RefreshCw, Star, Share2, Sparkles, Award, ClipboardCheck } from 'lucide-react';
import { REVIEWS, FAQS, BRANDS, CATEGORIES } from '../../data/mockData';
import toast from 'react-hot-toast';

// Import local brand logo assets provided by the user in order
import brandLogo1 from '../../assets/Brand Logo/1.png';
import brandLogo2 from '../../assets/Brand Logo/2.png';
import brandLogo3 from '../../assets/Brand Logo/3.png';
import brandLogo4 from '../../assets/Brand Logo/4.png';
import brandLogo5 from '../../assets/Brand Logo/5.png';
import brandLogo6 from '../../assets/Brand Logo/6.png';
import brandLogo7 from '../../assets/Brand Logo/7.png';
import brandLogo8 from '../../assets/Brand Logo/8.png';
import brandLogo9 from '../../assets/Brand Logo/9.png';
import brandLogo10 from '../../assets/Brand Logo/10.png';

const BRAND_LOGOS = {
  'Royal Enfield': brandLogo1,
  'KTM': brandLogo2,
  'Yamaha': brandLogo3,
  'Honda': brandLogo4,
  'Ather': brandLogo5,
  'Suzuki': brandLogo6,
  'BMW': brandLogo7,
  'Kawasaki': brandLogo8,
  'Harley Davidson': brandLogo9,
  'Triumph': brandLogo10,
};

const BRAND_DETAILS = {
  'Royal Enfield': { shortName: 'RE', tagline: 'Classic Cruisers', style: 'hover:border-amber-500 hover:shadow-amber-100 hover:text-amber-600 text-amber-500 border-amber-100 bg-amber-500/5' },
  'KTM': { shortName: 'KTM', tagline: 'Ready To Race', style: 'hover:border-orange-500 hover:shadow-orange-100 hover:text-orange-600 text-orange-500 border-orange-100 bg-orange-500/5' },
  'Yamaha': { shortName: 'YAM', tagline: 'Revs Your Heart', style: 'hover:border-blue-600 hover:shadow-blue-100 hover:text-blue-700 text-blue-600 border-blue-100 bg-blue-600/5' },
  'Honda': { shortName: 'HON', tagline: 'The Power of Dreams', style: 'hover:border-red-500 hover:shadow-red-100 hover:text-red-600 text-red-500 border-red-100 bg-red-500/5' },
  'Ather': { shortName: 'ATH', tagline: 'Electric Future', style: 'hover:border-emerald-500 hover:shadow-emerald-100 hover:text-emerald-600 text-emerald-500 border-emerald-100 bg-emerald-500/5' },
  'Suzuki': { shortName: 'SUZ', tagline: 'Way of Life', style: 'hover:border-sky-500 hover:shadow-sky-100 hover:text-sky-600 text-sky-500 border-sky-100 bg-sky-500/5' },
  'BMW': { shortName: 'BMW', tagline: 'Pure Riding', style: 'hover:border-blue-800 hover:shadow-blue-200 hover:text-blue-900 text-blue-800 border-blue-200 bg-blue-800/5' },
  'Kawasaki': { shortName: 'KAW', tagline: 'Let the Good Times Roll', style: 'hover:border-lime-500 hover:shadow-lime-100 hover:text-lime-600 text-lime-500 border-lime-100 bg-lime-500/5' },
  'Harley Davidson': { shortName: 'HD', tagline: 'All for Freedom', style: 'hover:border-orange-500 hover:shadow-orange-100 hover:text-orange-650 text-orange-600 border-orange-100 bg-orange-500/5' },
  'Triumph': { shortName: 'TRI', tagline: 'For the Ride', style: 'hover:border-slate-800 hover:shadow-slate-200 hover:text-slate-900 text-slate-800 border-slate-200 bg-slate-800/5' },
};

const HERO_SLIDES = [
  {
    title: "Royal Enfield Classic 350",
    desc: "Retro cruiser with premium chassis alignment checked.",
    price: "₹1,85,000",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200&auto=format&fit=crop&q=80",
    badge: "Showroom Favorite",
    tagline: "Classic Thump"
  },
  {
    title: "KTM Duke 390",
    desc: "Vibrant city streetfighter. Serviced engine.",
    price: "₹2,45,000",
    image: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=1200&auto=format&fit=crop&q=80",
    badge: "Ready To Race",
    tagline: "High Power"
  },
  {
    title: "Yamaha YZF R15 V4",
    desc: "Track design body. Flawless suspension scoring.",
    price: "₹1,65,000",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200&auto=format&fit=crop&q=80",
    badge: "Top Rated",
    tagline: "Super Sport"
  }
];

export default function Home() {
  const { bikes } = useApp();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-play slide transition
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featuredBikes = bikes.filter(b => b.featured && b.status === 'Available').slice(0, 3);
  const latestBikes = bikes.filter(b => b.status === 'Available').slice(0, 4);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    navigate(`/bikes?${params.toString()}`);
  };

  const handleQuickFilter = (type) => {
    if (type === 'under100k') {
      navigate('/bikes?priceMax=100000');
    } else if (type === 'under200k') {
      navigate('/bikes?priceMax=200000');
    } else if (type === 'sports') {
      navigate('/bikes?category=Sports');
    } else if (type === 'cruiser') {
      navigate('/bikes?category=Cruiser');
    }
  };

  const handleBrandSelect = (brandName) => {
    navigate(`/bikes?brand=${encodeURIComponent(brandName)}`);
  };

  const handleCopyShare = () => {
    navigator.clipboard.writeText(window.location.origin + '/bikes');
    toast.success("Catalog link copied! Share it on WhatsApp/Socials.");
  };

  return (
    <div className="bg-mesh min-h-screen pb-20">
      {/* Full-Bleed Grand Automotive Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-tr from-primary to-accent text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8 w-full shadow-2xl">
        {/* Decorative background grid and blurs */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_40%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.05),transparent_40%)] pointer-events-none" />
        <div className="absolute top-[-20%] left-[-10%] w-[50rem] h-[50rem] rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute bottom-[-30%] right-[-10%] w-[45rem] h-[45rem] rounded-full border border-white/5 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Column: Bold Typography & Form */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 text-white border border-white/15 text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
                <Sparkles size={12} className="text-amber-300 fill-amber-300" /> Showroom Certified
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 text-white border border-white/15 text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
                <ClipboardCheck size={12} className="text-amber-300" /> RTO Transfer Assured
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none text-white my-0 uppercase">
              RIDE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100 font-black">DREAM BIKE</span> <br />
              AT HALF THE PRICE
            </h1>
            
            <p className="text-sm sm:text-base text-indigo-50/90 max-w-xl leading-relaxed font-semibold">
              Discover certified, low-mileage vehicles. Rigorous 150-point diagnostics with physical showroom warranty protection.
            </p>

            {/* Quick Search Widget */}
            <form onSubmit={handleSearchSubmit} className="bg-white/95 p-3 rounded-2xl sm:rounded-3xl shadow-xl text-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-2 items-center max-w-3xl border border-white/30">
              <div className="relative col-span-1 sm:col-span-3">
                <Search className="absolute left-4 top-3.5 text-primary" size={18} />
                <input
                  type="text"
                  placeholder="Search brand, model or layout (e.g. KTM, Classic 350)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-800"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full premium-btn py-3 rounded-2xl flex items-center justify-center gap-1.5 cursor-pointer text-xs font-bold"
                >
                  Find Now <ArrowRight size={14} />
                </button>
              </div>
            </form>

            {/* Interactive Filters Area */}
            <div className="space-y-2 text-left">
              <span className="text-[9px] font-black text-indigo-150 uppercase tracking-widest block">Quick Filters</span>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => handleQuickFilter('under100k')} className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-[10px] font-extrabold uppercase tracking-wide transition-all cursor-pointer">
                  Under ₹1 Lakh
                </button>
                <button onClick={() => handleQuickFilter('under200k')} className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-[10px] font-extrabold uppercase tracking-wide transition-all cursor-pointer">
                  Under ₹2 Lakhs
                </button>
                <button onClick={() => handleQuickFilter('sports')} className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-[10px] font-extrabold uppercase tracking-wide transition-all cursor-pointer">
                  Sports
                </button>
                <button onClick={() => handleQuickFilter('cruiser')} className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-[10px] font-extrabold uppercase tracking-wide transition-all cursor-pointer">
                  Cruisers
                </button>
              </div>
            </div>

            {/* Share Stock Link CTA */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <button
                onClick={handleCopyShare}
                className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white hover:text-white transition-all bg-slate-950/40 hover:bg-slate-950/60 px-5 py-3 rounded-xl border border-white/10 backdrop-blur-sm cursor-pointer"
              >
                <Share2 size={14} /> Copy & Share Catalog Link
              </button>
              <div className="flex gap-4 text-xs font-semibold text-indigo-100">
                <span>✓ 100% Inspected</span>
                <span>✓ RTO Transfer</span>
              </div>
            </div>
          </div>

          {/* Right Column: Borderless Widescreen Product Showcase - Significantly LARGER */}
          <div className="lg:col-span-6 relative mt-8 lg:mt-0">
            {/* Soft Ambient glow underneath the display */}
            <div className="absolute inset-0 bg-white/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative w-full h-[360px] sm:h-[450px] lg:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
              {HERO_SLIDES.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                    activeSlide === index ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover transform scale-100 hover:scale-103 transition-transform duration-[3000ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-transparent flex flex-col justify-end p-8 sm:p-12 text-left">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="bg-accent text-white text-[9px] font-black px-2.5 py-1 rounded-md tracking-wider uppercase">
                          {slide.badge}
                        </span>
                        <span className="bg-white/10 text-slate-100 text-[9px] font-black px-2.5 py-1 rounded-md tracking-wider uppercase backdrop-blur-sm">
                          {slide.tagline}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-black text-2xl text-white my-0">{slide.title}</h4>
                        <span className="text-xl font-black text-amber-300">{slide.price}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-350 font-semibold leading-relaxed line-clamp-2">{slide.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Dots */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
              {HERO_SLIDES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === index ? 'bg-white w-6' : 'bg-white/40'
                  }`}
                  title={`Select Slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Floating Trust Indicator Glass Card */}
            <div className="absolute -top-4 -left-4 z-20 bg-white/95 text-slate-800 p-3 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow-sm shadow-emerald-500/20">
                ✓
              </div>
              <div className="text-left">
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wide block">Apex Showroom</span>
                <div className="flex items-center gap-1">
                  <span className="font-black text-xs">4.9 Star</span>
                  <div className="flex text-amber-500 text-[10px]">★★★★★</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Brand Logos Attraction UI (Using the exact ordered logos provided by the user) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-left">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-black tracking-wider uppercase text-primary bg-indigo-50 border border-indigo-100 px-3.5 py-1.5 rounded-full">Preferred Brands</span>
          <h2 className="text-2xl sm:text-3xl font-black text-secondary uppercase my-0 mt-3">Choose by Brand</h2>
          <p className="text-xs sm:text-sm text-slate-400 font-semibold mt-1">Tap a brand to view our full available stock catalog</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-6">
          {BRANDS.map((brandName) => {
            const detail = BRAND_DETAILS[brandName] || { shortName: brandName.substring(0, 3).toUpperCase(), tagline: 'Premium Rides', style: 'hover:border-primary hover:text-primary border-slate-100 bg-slate-50' };
            const logoSrc = BRAND_LOGOS[brandName];

            return (
              <button
                key={brandName}
                onClick={() => handleBrandSelect(brandName)}
                className={`group p-6 rounded-3xl border text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col items-center justify-between h-44 cursor-pointer ${detail.style}`}
              >
                {/* Brand Image Logo Container */}
                <div className="w-24 h-24 rounded-2xl overflow-hidden flex items-center justify-center shadow-md border border-slate-100/50 bg-white transform group-hover:scale-110 transition-transform duration-300 p-3.5">
                  {logoSrc ? (
                    <img src={logoSrc} alt={brandName} className="w-full h-full object-contain" />
                  ) : (
                    <span className="font-black text-lg text-secondary">{detail.shortName}</span>
                  )}
                </div>
                <div className="mt-2 text-center">
                  <span className="font-black text-xs sm:text-sm tracking-tight block text-secondary group-hover:text-current leading-tight">{brandName}</span>
                  <span className="text-[10px] text-slate-400 block font-semibold truncate mt-1 max-w-[150px]">{detail.tagline}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Finance and Exchange Promo Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Finance Card */}
          <div className="bg-white rounded-3xl p-8 border border-indigo-50/50 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 card-glow-dual transition-all duration-300 text-left">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-100/30 rounded-2xl flex items-center justify-center text-primary font-extrabold text-lg">
                %
              </div>
              <h3 className="font-black text-xl text-secondary">Instant Financing Available</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
                Check your eligibility and pay in easy monthly EMIs. Up to 90% funding with minimal documentation.
              </p>
            </div>
            <Link to="/bikes?loanAvailable=true" className="w-full sm:w-auto px-6 py-3.5 premium-btn rounded-2xl text-center shrink-0">
              Apply Loan
            </Link>
          </div>

          {/* Exchange Card */}
          <div className="bg-white rounded-3xl p-8 border border-indigo-50/50 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 card-glow-dual transition-all duration-300 text-left">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-cyan-50 border border-cyan-100/30 rounded-2xl flex items-center justify-center text-accent">
                <RefreshCw size={24} />
              </div>
              <h3 className="font-black text-xl text-secondary">Exchange & Upgrade Plan</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
                Bring your old bike or scooter, get a high valuation report, and upgrade to your dream two-wheeler today.
              </p>
            </div>
            <Link to="/dealer-info" className="w-full sm:w-auto px-6 py-3.5 premium-btn rounded-2xl text-center shrink-0">
              Valuate Bike
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-left">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-secondary uppercase my-0">Browse categories</h2>
          <p className="text-xs sm:text-sm text-slate-400 font-semibold mt-1">Discover vehicles cataloged by riding styles</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-5">
          {CATEGORIES.map((cat, idx) => (
            <Link
              key={idx}
              to={`/bikes?category=${cat.name}`}
              className="bg-white hover:bg-gradient-to-tr hover:from-primary hover:to-accent hover:text-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center group transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</span>
              <span className="font-black text-xs sm:text-sm text-secondary group-hover:text-white transition-colors">{cat.name}</span>
              <span className="text-[10px] text-slate-400 group-hover:text-indigo-100 mt-1">{cat.count} Bikes</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Bikes Grid */}
      {featuredBikes.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-left">
          <div className="flex justify-between items-end mb-8 border-b border-indigo-50 pb-4">
            <div>
              <span className="text-primary text-xs font-black uppercase tracking-wider block">Featured Fleet</span>
              <h2 className="text-2xl sm:text-3xl font-black text-secondary uppercase my-0 mt-0.5">Showroom Exclusives</h2>
            </div>
            <Link to="/bikes?featured=true" className="text-primary hover:text-primary-hover font-black text-xs sm:text-sm flex items-center gap-1 transition-colors uppercase tracking-wider">
              See All Stock <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-8">
            {featuredBikes.map(bike => (
              <BikeCard key={bike.id} bike={bike} />
            ))}
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-left">
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-[2.5rem] text-white p-8 sm:p-14 relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(225,29,72,0.15),transparent)]" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-black tracking-wider uppercase text-accent bg-accent/10 px-3.5 py-1.5 rounded-full border border-accent/20">Quality Checked</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white my-0 leading-tight uppercase">Why Customers Trust Us</h2>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Buying a pre-owned vehicle shouldn't feel like a gamble. We ensure professional standards of certification, transparent records, and dedicated RTO support.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "150-Point inspection", desc: "Detailed inspection reports on chassis alignment, engine compression, and brake wear." },
                { title: "1-Year Showroom Warranty", desc: "Free coverage on motor/engine assemblies and critical electrical components." },
                { title: "Verified Documents", desc: "Zero pending loan challans, active insurance covers, and verified owner records." },
                { title: "5-Day Exchange Policy", desc: "Change your mind? Swap it for another model in our inventory within 5 days." }
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/30 flex gap-4 hover:border-primary/30 transition-colors">
                  <CheckCircle className="text-accent shrink-0" size={24} />
                  <div>
                    <h4 className="font-extrabold text-white text-sm uppercase">{item.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-left">
        <div className="flex justify-between items-end mb-8 border-b border-indigo-50 pb-4">
          <div>
            <span className="text-primary text-xs font-black uppercase tracking-wider block">Fresh Arrivals</span>
            <h2 className="text-2xl sm:text-3xl font-black text-secondary uppercase my-0 mt-0.5">Recently Added Fleet</h2>
          </div>
          <Link to="/bikes" className="text-primary hover:text-primary-hover font-black text-xs sm:text-sm flex items-center gap-1 transition-colors uppercase tracking-wider">
            View Full Inventory <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
          {latestBikes.map(bike => (
            <BikeCard key={bike.id} bike={bike} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-left">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-secondary uppercase my-0">Loved by Riders</h2>
          <p className="text-xs sm:text-sm text-slate-400 font-semibold mt-1">Read reviews from real buyers who found their rides here</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map(rev => (
            <div key={rev.id} className="bg-white p-6 rounded-2xl border border-indigo-50/50 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <p className="text-xs sm:text-sm text-slate-500 italic leading-relaxed">"{rev.comment}"</p>
              <div className="flex items-center space-x-3 pt-6 border-t border-slate-50 mt-6">
                <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <h4 className="font-black text-xs sm:text-sm text-secondary">{rev.name}</h4>
                  <div className="text-accent text-[11px] mt-0.5">
                    {"★".repeat(rev.rating)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-3xl mx-auto px-4 pt-20 text-left">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-secondary uppercase my-0">Got Questions?</h2>
          <p className="text-xs sm:text-sm text-slate-400 font-semibold mt-1">Clear answers to your doubts about certified two-wheelers</p>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:border-indigo-100 transition-colors">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-5 text-left font-black text-secondary flex justify-between items-center hover:text-primary transition-colors text-xs sm:text-sm focus:outline-none"
              >
                <span>{faq.question}</span>
                <span className="text-slate-400 text-lg">{activeFaq === idx ? '−' : '+'}</span>
              </button>
              {activeFaq === idx && (
                <div className="px-5 pb-5 pt-1 text-slate-500 text-xs sm:text-sm leading-relaxed border-t border-slate-50">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-left">
        <div className="bg-gradient-to-tr from-primary to-accent rounded-[2.5rem] p-8 sm:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl shadow-indigo-100">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black text-white my-0 leading-tight uppercase">Ready to test ride?</h2>
            <p className="text-indigo-50 text-xs sm:text-sm max-w-xl leading-relaxed">
              Find a model you like? Schedule a physical test ride at our showroom or start a WhatsApp chat to check real-time availability.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="tel:+15558392453" className="px-6 py-3.5 bg-white hover:bg-slate-50 text-primary rounded-xl text-xs font-extrabold tracking-wider uppercase transition-colors flex items-center gap-1.5 shadow-md">
                <Phone size={14} /> Call Showroom
              </a>
              <a href="https://wa.me/15558392453" target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-extrabold tracking-wider uppercase transition-colors flex items-center gap-1.5 shadow-md">
                WhatsApp Chat
              </a>
            </div>
          </div>
          <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 text-center space-y-3">
            <HelpCircle size={32} className="mx-auto text-cyan-200 animate-bounce" />
            <h4 className="font-extrabold text-base text-white uppercase">Need Assistance?</h4>
            <p className="text-[11px] text-indigo-50 leading-relaxed font-semibold">
              Have queries about down payments, RC status transfers, or valuation metrics? Speak to our manager.
            </p>
            <Link to="/dealer-info" className="inline-flex items-center text-xs font-extrabold text-white hover:underline mt-2 uppercase tracking-wide">
              Showroom details <ArrowRight size={12} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
