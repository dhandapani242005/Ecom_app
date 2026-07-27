import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { Link } from 'react-router-dom';
import { Trash2, Plus, GitCompare, ArrowLeft } from 'lucide-react';

export default function Compare() {
  const { comparedBikes, removeFromCompare, clearComparison, bikes } = useApp();

  // Find remaining available bikes for selection dropdown
  const availableForCompare = bikes.filter(b =>
    b.status === 'Available' && !comparedBikes.some(cb => cb.id === b.id)
  );

  return (
    <div className="bg-mesh min-h-screen py-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-secondary my-0 flex items-center gap-2 uppercase">
              <GitCompare size={28} className="text-primary" /> Spec Comparison Matrix
            </h1>
            <p className="text-xs text-slate-400 font-semibold mt-1">Compare technical specifications of up to 4 models side-by-side</p>
          </div>
          {comparedBikes.length > 0 && (
            <button
              onClick={clearComparison}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl transition-all border border-slate-200/80"
            >
              Clear Comparison
            </button>
          )}
        </div>

        {comparedBikes.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-indigo-50/50 shadow-md max-w-lg mx-auto mt-10">
            <GitCompare className="mx-auto text-indigo-200 mb-4 animate-pulse" size={56} />
            <h3 className="font-extrabold text-lg text-secondary uppercase">No Bikes Selected</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Browse our inventory catalog and click on the compare button (🔁) on any two-wheeler to add it here.
            </p>
            <Link
              to="/bikes"
              className="mt-6 inline-block px-6 py-3 bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-50"
            >
              Browse Inventory
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-indigo-50/50 shadow-md overflow-x-auto">
            <table className="w-full border-collapse text-sm text-slate-600 min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="sticky left-0 bg-slate-50 z-20 p-6 text-left font-bold text-slate-400 uppercase text-xs w-1/5 border-r border-slate-100 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">Specification</th>
                  {comparedBikes.map(bike => (
                    <th key={bike.id} className="p-6 text-center w-1/4 relative group min-w-[180px]">
                      <button
                        onClick={() => removeFromCompare(bike.id)}
                        className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-danger bg-white hover:bg-danger/10 border border-slate-100 rounded-lg transition-colors"
                        title="Remove"
                      >
                        <Trash2 size={14} />
                      </button>
                      <div className="space-y-3 mt-4 text-center">
                        <img src={bike.images?.[0] || 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800'} alt={bike.name} className="w-28 h-20 object-cover rounded-xl mx-auto border border-slate-100" />
                        <div>
                          <Link to={`/bikes/${bike.id}`} className="font-extrabold text-secondary hover:text-primary transition-colors block line-clamp-1">
                            {bike.name}
                          </Link>
                          <span className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{bike.brand}</span>
                        </div>
                        <p className="font-black text-secondary text-base">₹{bike.price.toLocaleString('en-IN')}</p>
                      </div>
                    </th>
                  ))}
                  {/* Fill empty comparison slots if < 4 */}
                  {Array.from({ length: 4 - comparedBikes.length }).map((_, idx) => (
                    <th key={idx} className="p-6 text-center w-1/4 min-w-[180px] border-l border-slate-50">
                      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center space-y-2 h-full text-slate-400">
                        <Plus size={20} className="text-slate-400" />
                        <span className="text-xs font-bold">Add Bike</span>
                        <Link to="/bikes" className="text-[10px] text-primary font-bold hover:underline uppercase">Select from list</Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Specific features comparison rows */}
                {[
                  { label: "Price", key: "price", render: (b) => <strong className="text-secondary">₹{b.price.toLocaleString('en-IN')}</strong> },
                  { label: "Year Registered", key: "registrationYear" },
                  { label: "Kilometers Driven", key: "kilometersDriven", render: (b) => `${b.kilometersDriven.toLocaleString()} km` },
                  { label: "Engine Displacement", key: "engineCC", render: (b) => b.engineCC > 0 ? `${b.engineCC} cc` : 'Electric' },
                  { label: "Average Fuel Economy", key: "mileage", render: (b) => b.engineCC > 0 ? `${b.mileage} km/l` : `${b.mileage} km range` },
                  { label: "Ownership Status", key: "ownership" },
                  { label: "Fuel Type", key: "fuelType" },
                  { label: "Transmission Type", key: "transmission" },
                  { label: "Color", key: "color" },
                  { label: "ABS Protection", key: "abs", render: (b) => b.specs.abs ? "Dual-Channel ABS" : "No ABS" },
                  { label: "Brakes System", key: "brake", render: (b) => b.specs.discBrake ? "Disc Brakes" : "Drum Brakes" },
                  { label: "Electric Start", key: "estart", render: (b) => b.specs.electricStart ? "Equipped" : "Kick-Start only" },
                  { label: "Insurance Cover", key: "ins", render: (b) => b.specs.insuranceStatus },
                  { label: "NOC/RC Active", key: "rc", render: (b) => b.specs.rcStatus }
                ].map((row, rIdx) => (
                  <tr key={rIdx} className={`border-b border-slate-50 hover:bg-slate-50/40 transition-colors ${rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/10'}`}>
                    <td className={`sticky left-0 z-10 p-4 font-bold text-xs text-slate-400 uppercase tracking-wide border-r border-slate-100 shadow-[2px_0_5px_rgba(0,0,0,0.02)] ${rIdx % 2 === 0 ? 'bg-white' : 'bg-[#FAFBFD]'}`}>{row.label}</td>
                    {comparedBikes.map(bike => (
                      <td key={bike.id} className="p-4 text-center font-bold text-slate-700 text-xs border-l border-slate-50">
                        {row.render ? row.render(bike) : bike[row.key]}
                      </td>
                    ))}
                    {Array.from({ length: 4 - comparedBikes.length }).map((_, idx) => (
                      <td key={idx} className="p-4 border-l border-slate-50 bg-slate-50/10"></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
