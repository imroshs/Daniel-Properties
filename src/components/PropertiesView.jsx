import React, { useState } from 'react';
import { 
  Building2, 
  Plus, 
  MapPin, 
  DollarSign, 
  Calendar, 
  ShieldCheck, 
  User, 
  ExternalLink,
  Percent,
  CheckCircle
} from 'lucide-react';

export default function PropertiesView({ 
  data, 
  onOpenPropertyModal 
}) {
  const { sampleProperties } = data;
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', 'Owner Managed (Airbnb)', 'Owner Managed (Long-Term)', 'Company-Owned (Airbnb)', 'Target Acquisition'];

  const filteredProperties = filterCategory === 'All' 
    ? sampleProperties 
    : sampleProperties.filter(p => p.category === filterCategory);

  const totalMonthlyIncome = sampleProperties.reduce((acc, p) => acc + (p.monthlyIncome || 0), 0);
  const totalCompanyRevenue = sampleProperties.reduce((acc, p) => acc + (p.managementFee || 0), 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 mb-1.5">
              <span>08 / Long-Term Direction • Asset Portfolio</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              NRI Managed & Company Asset Portfolio
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              "Create recurring and passive-style income by acquiring residential and commercial assets, then renting and managing them."
            </p>
          </div>
          <button
            onClick={onOpenPropertyModal}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Property</span>
          </button>
        </div>
      </div>

      {/* Portfolio Financial Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">Total Active Units</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{sampleProperties.length} Properties</div>
          <p className="text-xs text-slate-500 mt-1">Chennai, Coimbatore, Madurai corridor</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">Gross Monthly Rental Value</span>
          <div className="text-2xl font-black text-slate-900 mt-1">₹{totalMonthlyIncome.toLocaleString('en-IN')} / mo</div>
          <p className="text-xs text-slate-500 mt-1">Blended Airbnb gross + long-term leases</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">Monthly Platform Net Revenue</span>
          <div className="text-2xl font-black text-teal-700 mt-1">₹{totalCompanyRevenue.toLocaleString('en-IN')} / mo</div>
          <p className="text-xs text-slate-500 mt-1">Management commissions + 100% asset rent</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
              filterCategory === cat
                ? 'bg-teal-600 text-white font-semibold shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Properties Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProperties.map((prop) => (
          <div 
            key={prop.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-teal-300 transition-all flex flex-col justify-between"
          >
            <div className="relative h-48 w-full overflow-hidden bg-slate-100">
              <img 
                src={prop.image} 
                alt={prop.title} 
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" 
              />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-slate-900/80 backdrop-blur-xs text-white">
                  {prop.category}
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-teal-600 text-white shadow-xs">
                  ₹{prop.monthlyIncome.toLocaleString('en-IN')} / mo
                </span>
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-1.5 text-xs text-slate-500 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-teal-600" />
                  <span>{prop.location}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg leading-snug">{prop.title}</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{prop.details}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Owner / Asset Pool:</span>
                  <span className="font-semibold text-slate-900">{prop.ownerName}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Status:</span>
                  <span className="font-semibold text-teal-700">{prop.tenantStatus}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Platform Fee / Share:</span>
                  <span className="font-bold text-slate-900">₹{prop.managementFee.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
