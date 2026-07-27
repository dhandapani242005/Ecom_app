import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import BikeCard from '../../components/BikeCard';
import { Search, SlidersHorizontal, Grid, List, X, RotateCcw, AlertTriangle } from 'lucide-react';
import { BRANDS } from '../../data/mockData';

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

export default function Bikes() {
  const { bikes } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  // View state
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter States (Sync with searchParams where applicable)
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [priceMax, setPriceMax] = useState(searchParams.get('priceMax') || '300000');
  const [fuelType, setFuelType] = useState('');
  const [transmission, setTransmission] = useState('');
  const [ownership, setOwnership] = useState('');
  const [kmsMax, setKmsMax] = useState('20000');
  const [abs, setAbs] = useState(false);
  const [disc, setDisc] = useState(false);
  const [electricStart, setElectricStart] = useState(false);
  const [loanAvailable, setLoanAvailable] = useState(searchParams.get('loanAvailable') === 'true');
  const [featuredOnly, setFeaturedOnly] = useState(searchParams.get('featured') === 'true');

  // Sort State
  const [sortBy, setSortBy] = useState('newest'); // newest, priceAsc, priceDesc, kmAsc

  // Pagination State
  const [visibleCount, setVisibleCount] = useState(6);

  // Sync params with URL on load
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setBrand(searchParams.get('brand') || '');
    setCategory(searchParams.get('category') || '');
    if (searchParams.get('priceMax')) setPriceMax(searchParams.get('priceMax'));
    setLoanAvailable(searchParams.get('loanAvailable') === 'true');
    setFeaturedOnly(searchParams.get('featured') === 'true');
  }, [searchParams]);

  // Reset Filters
  const handleResetFilters = () => {
    setSearch('');
    setBrand('');
    setCategory('');
    setPriceMax('300000');
    setFuelType('');
    setTransmission('');
    setOwnership('');
    setKmsMax('20000');
    setAbs(false);
    setDisc(false);
    setElectricStart(false);
    setLoanAvailable(false);
    setFeaturedOnly(false);
    setSortBy('newest');
    setSearchParams({});
    setVisibleCount(6);
  };

  // Filtered and Sorted Bikes
  const filteredBikes = useMemo(() => {
    let result = bikes.filter(b => b.status !== 'Archived');

    // Search query
    if (search.trim() !== '') {
      const q = search.toLowerCase();
      result = result.filter(b =>
        b.name.toLowerCase().includes(q) ||
        b.brand.toLowerCase().includes(q) ||
        b.model.toLowerCase().includes(q)
      );
    }

    // Brand filter
    if (brand !== '') {
      result = result.filter(b => b.brand.toLowerCase() === brand.toLowerCase());
    }

    // Category filter
    if (category !== '') {
      const catLower = category.toLowerCase();
      // Custom category logic (avoid double filtering bug)
      if (catLower === 'electric') {
        result = result.filter(b => b.fuelType === 'Electric');
      } else if (catLower === 'cruiser') {
        result = result.filter(b => b.brand === 'Royal Enfield' || b.brand === 'Harley Davidson' || b.variant.toLowerCase().includes('cruiser') || b.name.toLowerCase().includes('classic'));
      } else if (catLower === 'sports' || catLower === 'sport') {
        result = result.filter(b => b.brand === 'KTM' || b.brand === 'Yamaha' || b.variant.toLowerCase().includes('sports') || b.name.toLowerCase().includes('r15') || b.name.toLowerCase().includes('duke'));
      } else if (catLower === 'commuter') {
        result = result.filter(b => b.brand === 'Honda' || b.variant.toLowerCase().includes('commuter'));
      } else {
        result = result.filter(b => b.variant.toLowerCase().includes(catLower) || b.name.toLowerCase().includes(catLower) || (b.specs && b.specs.suspension && b.specs.suspension.toLowerCase().includes(catLower)));
      }
    }

    // Price Max
    if (priceMax) {
      result = result.filter(b => b.price <= parseInt(priceMax));
    }

    // Fuel Type
    if (fuelType !== '') {
      result = result.filter(b => b.fuelType === fuelType);
    }

    // Transmission
    if (transmission !== '') {
      result = result.filter(b => b.transmission === transmission);
    }

    // Ownership
    if (ownership !== '') {
      result = result.filter(b => b.ownership.includes(ownership));
    }

    // Kilometers Max
    if (kmsMax) {
      result = result.filter(b => b.kilometersDriven <= parseInt(kmsMax));
    }

    // Tech specs
    if (abs) {
      result = result.filter(b => b.specs && b.specs.abs === true);
    }
    if (disc) {
      result = result.filter(b => b.specs && b.specs.discBrake === true);
    }
    if (electricStart) {
      result = result.filter(b => b.specs && b.specs.electricStart === true);
    }

    // Loan Available
    if (loanAvailable) {
      result = result.filter(b => b.emiAvailable === true);
    }

    // Featured Only
    if (featuredOnly) {
      result = result.filter(b => b.featured === true);
    }

    // Sorting
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'priceAsc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'kmAsc') {
      result.sort((a, b) => a.kilometersDriven - b.kilometersDriven);
    }

    return result;
  }, [bikes, search, brand, category, priceMax, fuelType, transmission, ownership, kmsMax, abs, disc, electricStart, loanAvailable, featuredOnly, sortBy]);

  // Paginated Output
  const paginatedBikes = filteredBikes.slice(0, visibleCount);

  return (
    <div className="bg-mesh min-h-screen py-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-secondary my-0 uppercase">Browse Pre-Owned Fleet</h1>
            <p className="text-xs text-slate-400 font-semibold mt-1">
              Showing {filteredBikes.length} certified bikes ready for immediate delivery
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* View Mode Switcher */}
            <div className="hidden sm:flex bg-white rounded-xl p-1 border border-slate-200 shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-slate-500 hover:text-primary'}`}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-primary text-white' : 'text-slate-500 hover:text-primary'}`}
              >
                <List size={18} />
              </button>
            </div>

            {/* Mobile Filters Toggle */}
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm font-semibold hover:border-primary transition-all shadow-sm"
            >
              <SlidersHorizontal size={18} /> Filters
            </button>

            {/* Sorting */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
            >
              <option value="newest">Sort By: Newest First</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="kmAsc">KM Driven: Low to High</option>
            </select>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Side Filters - Desktop */}
          <aside className="hidden lg:block bg-white rounded-3xl p-6 border border-indigo-50/50 shadow-md h-fit sticky top-24 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="font-extrabold text-xs text-secondary uppercase flex items-center gap-2">
                <SlidersHorizontal size={16} className="text-primary" /> Filter Listings
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-xs font-bold text-slate-400 hover:text-primary flex items-center gap-1 transition-colors"
                title="Reset All Filters"
              >
                <RotateCcw size={12} /> Reset
              </button>
            </div>

            {/* Search Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Search Keyword</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-primary" size={16} />
                <input
                  type="text"
                  placeholder="Brand, model, key..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </div>
            </div>

            {/* Brand Filter (Interactive Grid Logos Attraction UI) */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Select Brand</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setBrand('')}
                  className={`py-2 rounded-xl text-[10px] font-extrabold uppercase border transition-all cursor-pointer ${
                    brand === ''
                      ? 'bg-primary border-primary text-white shadow-sm shadow-indigo-100'
                      : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-slate-350'
                  }`}
                >
                  All
                </button>
                {BRANDS.map(b => {
                  const logoSrc = BRAND_LOGOS[b];
                  return (
                    <button
                      key={b}
                      onClick={() => setBrand(brand === b ? '' : b)}
                      className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all gap-1 cursor-pointer ${
                        brand === b
                          ? 'border-primary bg-primary/5 text-primary shadow-sm'
                          : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200'
                      }`}
                      title={b}
                    >
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1 border border-slate-100/50">
                        {logoSrc ? (
                          <img src={logoSrc} alt={b} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-[8px] font-bold">{b.substring(0,2)}</span>
                        )}
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-tight truncate max-w-full leading-none mt-0.5">
                        {b === 'Royal Enfield' ? 'Enfield' : b === 'Harley Davidson' ? 'Harley' : b}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Max Filter */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="font-bold text-slate-400 uppercase tracking-wider">Max Price</span>
                <span className="font-extrabold text-primary">₹{parseInt(priceMax).toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="50000"
                max="300000"
                step="10000"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="w-full accent-primary cursor-pointer"
              />
            </div>

            {/* Fuel Type */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Fuel Type</label>
              <div className="flex flex-wrap gap-2">
                {['Petrol', 'Electric'].map(type => (
                  <button
                    key={type}
                    onClick={() => setFuelType(fuelType === type ? '' : type)}
                    className={`px-3.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-all ${
                      fuelType === type
                        ? 'bg-primary border-primary text-white shadow-md shadow-indigo-100'
                        : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Transmission */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Transmission</label>
              <div className="flex gap-2">
                {['Manual', 'Automatic'].map(trans => (
                  <button
                    key={trans}
                    onClick={() => setTransmission(transmission === trans ? '' : trans)}
                    className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-all ${
                      transmission === trans
                        ? 'bg-primary border-primary text-white shadow-md shadow-indigo-100'
                        : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {trans}
                  </button>
                ))}
              </div>
            </div>

            {/* Kilometers Max Filter */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="font-bold text-slate-400 uppercase tracking-wider">Max KM Driven</span>
                <span className="font-extrabold text-primary">{parseInt(kmsMax).toLocaleString()} km</span>
              </div>
              <input
                type="range"
                min="2000"
                max="25000"
                step="1000"
                value={kmsMax}
                onChange={(e) => setKmsMax(e.target.value)}
                className="w-full accent-primary cursor-pointer"
              />
            </div>

            {/* Features checkboxes */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Additional Specs</label>
              <label className="flex items-center space-x-2.5 text-xs text-slate-600 cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={abs}
                  onChange={(e) => setAbs(e.target.checked)}
                  className="rounded text-primary focus:ring-primary border-slate-300"
                />
                <span>ABS Brake System</span>
              </label>
              <label className="flex items-center space-x-2.5 text-xs text-slate-600 cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={disc}
                  onChange={(e) => setDisc(e.target.checked)}
                  className="rounded text-primary focus:ring-primary border-slate-300"
                />
                <span>Disc Brakes</span>
              </label>
              <label className="flex items-center space-x-2.5 text-xs text-slate-600 cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={electricStart}
                  onChange={(e) => setElectricStart(e.target.checked)}
                  className="rounded text-primary focus:ring-primary border-slate-300"
                />
                <span>Electric Start</span>
              </label>
              <label className="flex items-center space-x-2.5 text-xs text-slate-600 cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={loanAvailable}
                  onChange={(e) => setLoanAvailable(e.target.checked)}
                  className="rounded text-primary focus:ring-primary border-slate-300"
                />
                <span>Loan / EMI Available</span>
              </label>
              <label className="flex items-center space-x-2.5 text-xs text-slate-600 cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(e) => setFeaturedOnly(e.target.checked)}
                  className="rounded text-primary focus:ring-primary border-slate-300"
                />
                <span>Featured Showroom Picks</span>
              </label>
            </div>
          </aside>

          {/* Bike Listings Display */}
          <main className="lg:col-span-3 space-y-8">
            {bikes.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm max-w-lg mx-auto mt-10">
                <AlertTriangle className="mx-auto text-primary mb-4" size={42} />
                <h3 className="font-bold text-lg text-secondary uppercase my-0">Inventory is Empty</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Welcome to your new catalog. Visit the management dashboard to add your real vehicle listings and upload images.
                </p>
                <Link
                  to="/admin"
                  className="mt-6 inline-block px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:bg-primary-hover transition-all"
                >
                  Go to Admin Panel
                </Link>
              </div>
            ) : paginatedBikes.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm max-w-lg mx-auto mt-10">
                <AlertTriangle className="mx-auto text-rose-500 mb-4 animate-bounce" size={42} />
                <h3 className="font-extrabold text-lg text-secondary">No Bikes Match Your Filters</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Try adjusting your filters, increasing the maximum price range, or searching for a different keyword.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-6 px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:bg-primary/95 transition-all"
                >
                  Clear Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              /* Grid Layout */
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {paginatedBikes.map(bike => (
                  <BikeCard key={bike.id} bike={bike} />
                ))}
              </div>
            ) : (
              /* List Layout */
              <div className="space-y-4">
                {paginatedBikes.map(bike => (
                  <div key={bike.id} className="bg-white rounded-3xl p-5 border border-indigo-50 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-5 items-center text-left">
                    <img src={bike.images?.[0] || 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800'} alt={bike.name} className="w-full sm:w-44 aspect-square object-cover rounded-2xl bg-slate-50 shrink-0" />
                    <div className="flex-grow space-y-2">
                      <span className="text-[10px] font-bold text-primary bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded tracking-wide uppercase">{bike.brand}</span>
                      <h3 className="font-extrabold text-base text-secondary">{bike.name}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{bike.description}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 text-xs text-slate-500 font-semibold">
                        <span>{bike.registrationYear} Reg</span>
                        <span>•</span>
                        <span>{bike.kilometersDriven.toLocaleString()} km driven</span>
                        <span>•</span>
                        <span>{bike.ownership}</span>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto shrink-0 border-t sm:border-t-0 sm:border-l border-slate-100 pt-4 sm:pt-0 sm:pl-6 gap-3">
                      <div className="text-left sm:text-right">
                        <span className="text-xl font-black text-secondary">₹{bike.price.toLocaleString('en-IN')}</span>
                        {bike.discount > 0 && <span className="block text-[10px] text-emerald-600 font-extrabold uppercase mt-0.5">Save ₹{bike.discount.toLocaleString('en-IN')}</span>}
                      </div>
                      <Link to={`/bikes/${bike.id}`} className="premium-btn px-5 py-2.5 text-[10px]">
                        Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination Load More Button */}
            {filteredBikes.length > paginatedBikes.length && (
              <div className="text-center pt-4">
                <button
                  onClick={() => setVisibleCount(prev => prev + 6)}
                  className="px-6 py-3 bg-white border border-slate-200 text-slate-700 hover:text-primary hover:border-primary rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
                >
                  Load More Vehicles
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer Modal */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="w-80 max-w-full bg-white h-full p-6 flex flex-col justify-between animate-slide-left shadow-2xl overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="font-extrabold text-base text-secondary">Filters</h3>
                <button onClick={() => setShowMobileFilters(false)} className="p-1 text-slate-400 hover:text-secondary">
                  <X size={20} />
                </button>
              </div>

              {/* Search */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Search</label>
                <input
                  type="text"
                  placeholder="Royal Enfield..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none"
                />
              </div>

              {/* Brands */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Brand</label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="">All Brands</option>
                  {BRANDS.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-400">Max Price</span>
                  <span className="font-extrabold text-primary">₹{parseInt(priceMax).toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="300000"
                  step="10000"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  className="w-full accent-primary"
                />
              </div>

              {/* Fuel Type */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Fuel</label>
                <div className="flex gap-2">
                  {['Petrol', 'Electric'].map(type => (
                    <button
                      key={type}
                      onClick={() => setFuelType(fuelType === type ? '' : type)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        fuelType === type ? 'bg-primary/10 border-primary text-primary' : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Additional Toggles */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <label className="flex items-center space-x-2.5 text-xs text-slate-600">
                  <input type="checkbox" checked={abs} onChange={(e) => setAbs(e.target.checked)} className="rounded text-primary border-slate-300" />
                  <span>ABS System</span>
                </label>
                <label className="flex items-center space-x-2.5 text-xs text-slate-600">
                  <input type="checkbox" checked={disc} onChange={(e) => setDisc(e.target.checked)} className="rounded text-primary border-slate-300" />
                  <span>Disc Brakes</span>
                </label>
                <label className="flex items-center space-x-2.5 text-xs text-slate-600">
                  <input type="checkbox" checked={electricStart} onChange={(e) => setElectricStart(e.target.checked)} className="rounded text-primary border-slate-300" />
                  <span>Electric Start</span>
                </label>
                <label className="flex items-center space-x-2.5 text-xs text-slate-600">
                  <input type="checkbox" checked={loanAvailable} onChange={(e) => setLoanAvailable(e.target.checked)} className="rounded text-primary border-slate-300" />
                  <span>Loan Available</span>
                </label>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-3">
              <button
                onClick={handleResetFilters}
                className="flex-1 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-slate-200 transition-colors"
              >
                Reset
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="flex-1 py-2.5 bg-primary text-white font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-primary/95 transition-all shadow-md"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
