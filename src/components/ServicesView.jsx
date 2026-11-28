import React, { useState } from 'react';
import { 
  Wrench, 
  FileText, 
  Building, 
  CheckCircle2, 
  Clock, 
  Plus, 
  Shield, 
  Sparkles,
  Home,
  Briefcase,
  ChevronRight
} from 'lucide-react';

export default function ServicesView({ 
  data, 
  onOpenServiceModal 
}) {
  const { servicesCatalog, sampleServiceRequests } = data;
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const activeCategory = servicesCatalog[activeCategoryIndex];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 mb-1.5">
              <span>03 / What We Offer • Core Business Lines</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Services & Business Lines
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Three pillars covering tenant lifecycle, physical asset maintenance, and aggressive rental yield maximization.
            </p>
          </div>
          <button
            onClick={onOpenServiceModal}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Book a Service</span>
          </button>
        </div>
      </div>

      {/* 3 Pillar Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {servicesCatalog.map((category, idx) => {
          const isSelected = activeCategoryIndex === idx;
          return (
            <button
              key={category.category}
              onClick={() => setActiveCategoryIndex(idx)}
              className={`text-left p-4 rounded-xl border transition-all ${
                isSelected
                  ? 'border-teal-600 ring-2 ring-teal-100 bg-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 hover:bg-white text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                  isSelected ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{category.category}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">{category.items.length} Core Services</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Pillar Detailed Services Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="mb-6 pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-2 text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pillar 0{activeCategoryIndex + 1} Deep Dive</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">{activeCategory.category}</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{activeCategory.tagline}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {activeCategory.items.map((item) => (
            <div 
              key={item.id}
              className="border border-slate-200 rounded-xl p-5 bg-slate-50/50 hover:bg-white hover:border-teal-300 hover:shadow-xs transition-all space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-slate-900 text-base">{item.name}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-teal-50 text-teal-800 border border-teal-200 whitespace-nowrap">
                    {item.turnaround}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-semibold block">Pricing Structure</span>
                  <span className="font-bold text-slate-900">{item.pricing}</span>
                </div>
                <button
                  onClick={onOpenServiceModal}
                  className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-lg transition-colors"
                >
                  Request
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Service Requests & Maintenance Queue */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Active Service Coordination Queue</h2>
            <p className="text-xs text-slate-500">Live operational dispatch for on-ground Tamil Nadu execution</p>
          </div>
          <button
            onClick={onOpenServiceModal}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors"
          >
            + Create Ticket
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold uppercase">
                <th className="pb-3 pl-2">Ticket ID</th>
                <th className="pb-3">Property Unit</th>
                <th className="pb-3">Requested Service</th>
                <th className="pb-3">Client / NRI Owner</th>
                <th className="pb-3">Assigned Specialist</th>
                <th className="pb-3">Est. Cost</th>
                <th className="pb-3 pr-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sampleServiceRequests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 pl-2 font-mono font-bold text-teal-700">{req.id}</td>
                  <td className="py-3.5 font-semibold text-slate-900">{req.propertyTitle}</td>
                  <td className="py-3.5 text-slate-700">{req.serviceName}</td>
                  <td className="py-3.5 text-slate-600">{req.requestedBy}</td>
                  <td className="py-3.5 text-slate-600">{req.technician}</td>
                  <td className="py-3.5 font-bold text-slate-900">₹{req.estimatedCost.toLocaleString('en-IN')}</td>
                  <td className="py-3.5 pr-2">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                      req.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : req.status === 'In Progress'
                        ? 'bg-teal-50 text-teal-700 border border-teal-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
