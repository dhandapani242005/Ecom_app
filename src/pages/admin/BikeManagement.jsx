import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Plus, Edit2, Trash2, Copy, Archive, Check, Sparkles, X, PlusCircle, Search, SlidersHorizontal } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BikeManagement() {
  const { bikes, addBike, editBike, deleteBike, duplicateBike, archiveBike, markStatus } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterBrand, setFilterBrand] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // Modals / Drawers controls
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingBike, setEditingBike] = useState(null);

  // Form Fields State
  const initialFormState = {
    name: '',
    brand: 'Royal Enfield',
    model: '',
    variant: '',
    price: 80000,
    originalPrice: 100000,
    discount: 20000,
    negotiable: true,
    emiAvailable: true,
    featured: false,
    trending: false,
    status: 'Available',
    fuelType: 'Petrol',
    transmission: 'Manual',
    engineCC: 150,
    mileage: 40,
    registrationYear: 2023,
    manufacturingYear: 2023,
    kilometersDriven: 5000,
    ownership: '1st Owner',
    color: '',
    description: '',
    dealerNotes: '',
    features: ['Electric Start', 'Disc Brake'],
    accessories: [],
    documents: ['Original RC', 'Insurance Policy'],
    images: [],
    specs: {
      engineCondition: "Excellent (9/10)",
      bodyCondition: "Mint (9/10)",
      tyreCondition: "Good - 80%",
      batteryCondition: "Healthy",
      brakeCondition: "Disc ABS",
      suspension: "Telescopic",
      insuranceStatus: "Comprehensive",
      insuranceExpiry: "2027-12-31",
      rcStatus: "Active",
      fitness: "Valid till 2038",
      puc: "Valid",
      numKeys: 2,
      serviceHistory: "Showroom track",
      accidentHistory: "None",
      loanPending: false,
      loanAmount: 0,
      challans: 0,
      challanAmount: 0,
      abs: true,
      discBrake: true,
      electricStart: true
    }
  };

  const [formData, setFormData] = useState(initialFormState);

  // Filtered bikes
  const filteredBikes = bikes.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) || b.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBrand = filterBrand === '' || b.brand.toLowerCase() === filterBrand.toLowerCase();
    const matchesStatus = filterStatus === '' || b.status === filterStatus;
    return matchesSearch && matchesBrand && matchesStatus;
  });

  const handleOpenAdd = () => {
    setFormData(initialFormState);
    setShowAddModal(true);
  };

  const handleOpenEdit = (bike) => {
    setEditingBike(bike);
    setFormData({ ...bike });
    setShowAddModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.model) {
      toast.error("Please fill in the vehicle name and model.");
      return;
    }

    const calculatedDiscount = Math.max(0, formData.originalPrice - formData.price);

    const submissionData = {
      ...formData,
      discount: calculatedDiscount,
      price: parseInt(formData.price),
      originalPrice: parseInt(formData.originalPrice),
      engineCC: parseInt(formData.engineCC),
      mileage: parseInt(formData.mileage),
      registrationYear: parseInt(formData.registrationYear),
      manufacturingYear: parseInt(formData.manufacturingYear),
      kilometersDriven: parseInt(formData.kilometersDriven),
      specs: {
        ...formData.specs,
        abs: formData.specs.abs,
        discBrake: formData.specs.discBrake,
        electricStart: formData.specs.electricStart
      }
    };

    if (editingBike) {
      editBike(editingBike.id, submissionData);
      setEditingBike(null);
    } else {
      addBike({
        id: `bike-${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...submissionData
      });
    }
    setShowAddModal(false);
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const currentImages = formData.images || [];
    if (currentImages.length + files.length > 10) {
      toast.error("Maximum of 10 images allowed per vehicle.");
      return;
    }

    files.forEach(file => {
      if (!file.type.startsWith('image/')) {
        toast.error(`${file.name} is not a valid image file.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          // Resize the image using HTML5 Canvas to keep Base64 size small (max dimension 800px)
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const maxDim = 800;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Export as compressed JPEG (0.7 quality)
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);

          setFormData(prev => {
            const updatedImages = prev.images || [];
            if (updatedImages.length >= 10) return prev;
            return {
              ...prev,
              images: [...updatedImages, compressedBase64]
            };
          });
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const handleRemoveImage = (index) => {
    const currentImages = formData.images || [];
    const updatedImages = currentImages.filter((_, idx) => idx !== index);
    setFormData({
      ...formData,
      images: updatedImages
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this vehicle listing?")) {
      deleteBike(id);
    }
  };

  return (
    <div className="space-y-8 text-left">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-secondary my-0">Fleet & Inventory Management</h1>
          <p className="text-xs text-slate-400 font-medium mt-1">Manage showroom two-wheeler entries, edit listings, and update status</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 bg-primary hover:bg-primary/95 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-primary/20 flex items-center gap-1.5 transition-all shrink-0"
        >
          <Plus size={16} /> Add New Two-Wheeler
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-grow w-full">
          <Search className="absolute left-3.5 top-3 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search bike name, e.g. Royal Enfield..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-primary/10"
          />
        </div>

        <div className="flex gap-3 w-full sm:w-auto shrink-0">
          <select
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 focus:outline-none"
          >
            <option value="">All Brands</option>
            <option value="Royal Enfield">Royal Enfield</option>
            <option value="KTM">KTM</option>
            <option value="Yamaha">Yamaha</option>
            <option value="Honda">Honda</option>
            <option value="Ather">Ather</option>
            <option value="Suzuki">Suzuki</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Sold">Sold</option>
            <option value="Reserved">Reserved</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Fleet Table Listing */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-x-auto">
        <table className="w-full border-collapse text-xs text-slate-600 min-w-[800px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-slate-400 font-bold uppercase tracking-wider text-left">
              <th className="p-5">Vehicle Name</th>
              <th className="p-5">Price</th>
              <th className="p-5">Reg Year</th>
              <th className="p-5">KMs Driven</th>
              <th className="p-5">Stock Status</th>
              <th className="p-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBikes.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-slate-400 font-semibold">
                  No vehicles found in list matching the search criteria.
                </td>
              </tr>
            ) : (
              filteredBikes.map(bike => (
                <tr key={bike.id} className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                  {/* Photo and Details */}
                  <td className="p-5 flex items-center gap-4">
                    <img src={bike.images?.[0] || 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800'} alt={bike.name} className="w-12 h-12 object-cover rounded-lg border border-slate-100 bg-slate-50 shrink-0" />
                    <div>
                      <div className="font-extrabold text-sm text-secondary line-clamp-1">{bike.name}</div>
                      <div className="text-[10px] text-slate-400 font-semibold uppercase">{bike.brand} | {bike.ownership}</div>
                    </div>
                  </td>
                  {/* Price */}
                  <td className="p-5 font-extrabold text-secondary text-sm">
                    ₹{bike.price.toLocaleString('en-IN')}
                  </td>
                  {/* Reg Year */}
                  <td className="p-5 font-semibold text-secondary">
                    {bike.registrationYear}
                  </td>
                  {/* KM Driven */}
                  <td className="p-5 font-semibold text-secondary">
                    {bike.kilometersDriven.toLocaleString()} km
                  </td>
                  {/* Status Badge */}
                  <td className="p-5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                      bike.status === 'Available'
                        ? 'bg-emerald-100 text-emerald-700'
                        : bike.status === 'Sold'
                        ? 'bg-danger/10 text-danger'
                        : bike.status === 'Reserved'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {bike.status}
                    </span>
                  </td>
                  {/* Actions Buttons */}
                  <td className="p-5 text-right space-x-2 shrink-0">
                    {/* Mark Sold/Reserved Quick Dropdown */}
                    <select
                      value={bike.status}
                      onChange={(e) => markStatus(bike.id, e.target.value)}
                      className="px-2.5 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-600 focus:outline-none"
                    >
                      <option value="Available">Available</option>
                      <option value="Sold">Sold</option>
                      <option value="Reserved">Reserved</option>
                      <option value="Archived">Archived</option>
                    </select>

                    <button
                      onClick={() => handleOpenEdit(bike)}
                      className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-primary transition-colors inline-block"
                      title="Edit Specifications"
                    >
                      <Edit2 size={14} />
                    </button>

                    <button
                      onClick={() => duplicateBike(bike.id)}
                      className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-accent transition-colors inline-block"
                      title="Duplicate Listing"
                    >
                      <Copy size={14} />
                    </button>

                    <button
                      onClick={() => handleDelete(bike.id)}
                      className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-danger transition-colors inline-block"
                      title="Delete Listing"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Bike Modal/Drawer */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[2rem] w-full max-w-4xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-fade-in text-slate-800">
            {/* Modal Title */}
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="font-extrabold text-xl text-secondary flex items-center gap-1.5">
                <Sparkles className="text-primary" size={20} />
                {editingBike ? 'Edit Vehicle Specifications' : 'Add New Showroom Vehicle'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-secondary"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
              {/* Bike Name */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Bike Name / Model Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Royal Enfield Classic 350"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Brand */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Brand</label>
                <select
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                >
                  {['Royal Enfield', 'KTM', 'Yamaha', 'Honda', 'Ather', 'Suzuki', 'Harley Davidson', 'BMW'].map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Model */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Model Series</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Classic 350 Chrome"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Variant */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Variant Details</label>
                <input
                  type="text"
                  placeholder="e.g. Dual Channel ABS"
                  value={formData.variant}
                  onChange={(e) => setFormData({ ...formData, variant: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              {/* Selling Price */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Selling Price (₹)</label>
                <input
                  type="number"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              {/* Original Price */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Original Price (₹)</label>
                <input
                  type="number"
                  required
                  value={formData.originalPrice}
                  onChange={(e) => setFormData({ ...formData, originalPrice: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              {/* Year */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Registration Year</label>
                <input
                  type="number"
                  required
                  value={formData.registrationYear}
                  onChange={(e) => setFormData({ ...formData, registrationYear: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              {/* KMs Driven */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">KMs Driven</label>
                <input
                  type="number"
                  required
                  value={formData.kilometersDriven}
                  onChange={(e) => setFormData({ ...formData, kilometersDriven: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              {/* Mileage */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Mileage (KM/L)</label>
                <input
                  type="number"
                  value={formData.mileage}
                  onChange={(e) => setFormData({ ...formData, mileage: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              {/* Engine CC */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Engine displacement (CC)</label>
                <input
                  type="number"
                  value={formData.engineCC}
                  onChange={(e) => setFormData({ ...formData, engineCC: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              {/* Fuel Type */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Fuel Type</label>
                <select
                  value={formData.fuelType}
                  onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                >
                  <option value="Petrol">Petrol</option>
                  <option value="Electric">Electric</option>
                </select>
              </div>

              {/* Transmission */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Transmission</label>
                <select
                  value={formData.transmission}
                  onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                >
                  <option value="Manual">Manual</option>
                  <option value="Automatic">Automatic</option>
                </select>
              </div>

              {/* Ownership */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Ownership Status</label>
                <select
                  value={formData.ownership}
                  onChange={(e) => setFormData({ ...formData, ownership: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                >
                  <option value="1st Owner">1st Owner</option>
                  <option value="2nd Owner">2nd Owner</option>
                  <option value="3rd Owner">3rd Owner</option>
                </select>
              </div>

              {/* Color */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Color</label>
                <input
                  type="text"
                  placeholder="e.g. Matte Black"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              {/* Status */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Availability Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                >
                  <option value="Available">Available</option>
                  <option value="Sold">Sold</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              {/* Checkboxes Group */}
              <div className="sm:col-span-3 flex flex-wrap gap-4 py-2 border-y border-slate-100">
                <label className="flex items-center space-x-2 cursor-pointer font-semibold text-slate-600">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded text-primary border-slate-300 focus:ring-primary"
                  />
                  <span>Feature Listing (Showroom Highlight)</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer font-semibold text-slate-600">
                  <input
                    type="checkbox"
                    checked={formData.trending}
                    onChange={(e) => setFormData({ ...formData, trending: e.target.checked })}
                    className="rounded text-primary border-slate-300 focus:ring-primary"
                  />
                  <span>Mark as Trending Deal</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer font-semibold text-slate-600">
                  <input
                    type="checkbox"
                    checked={formData.negotiable}
                    onChange={(e) => setFormData({ ...formData, negotiable: e.target.checked })}
                    className="rounded text-primary border-slate-300 focus:ring-primary"
                  />
                  <span>Price Negotiable Badge</span>
                </label>
              </div>

              {/* Showroom Image Gallery Manager (Max 10 images) */}
              <div className="sm:col-span-3 space-y-3">
                <label className="font-semibold text-slate-500 block">Vehicle Image Gallery ({(formData.images || []).length}/10)</label>
                
                {/* Drag-and-drop local uploader */}
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-primary/50 bg-slate-50 hover:bg-slate-100/50 rounded-2xl p-6 text-center transition-all cursor-pointer relative group">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    disabled={(formData.images || []).length >= 10}
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                  />
                  <div className="space-y-1.5 text-slate-500 group-hover:text-primary transition-colors">
                    <PlusCircle size={28} className="mx-auto text-slate-400 group-hover:text-primary animate-pulse" />
                    <p className="text-xs font-black uppercase tracking-wider">Upload Local Images</p>
                    <p className="text-[10px] text-slate-400 font-semibold">Click to select files (Supports PNG, JPG, WebP)</p>
                  </div>
                </div>

                {/* Grid of images */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-2">
                  {(formData.images || []).map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 group bg-slate-100">
                      <img src={img} alt={`vehicle-pic-${idx}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="p-1.5 bg-danger text-white rounded-lg hover:bg-danger/95 transition-all"
                          title="Remove Image"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <span className="absolute bottom-1.5 left-1.5 bg-black/60 text-white text-[8px] font-bold px-1.5 py-0.5 rounded">
                        #{idx + 1}
                      </span>
                    </div>
                  ))}
                  
                  {/* Empty slots placeholders */}
                  {Array.from({ length: Math.max(0, 10 - (formData.images || []).length) }).map((_, idx) => (
                    <div key={idx} className="border-2 border-dashed border-slate-200 rounded-xl aspect-square flex flex-col items-center justify-center text-slate-400">
                      <Plus size={14} className="text-slate-300" />
                      <span className="text-[8px] font-bold text-slate-350 uppercase tracking-wider mt-0.5">Empty Slot</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="sm:col-span-3 space-y-2">
                <label className="font-semibold text-slate-500 block">Vehicle Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe overall specs, usage, wear levels..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none resize-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="sm:col-span-3 border-t border-slate-100 pt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl transition-all shadow-md"
                >
                  Save Listing Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
