import React, { useState } from 'react';
import { X, Users, CheckCircle } from 'lucide-react';

export default function AddLeadModal({ isOpen, onClose, data, onUpdateData }) {
  if (!isOpen) return null;

  const [referredBy, setReferredBy] = useState('Daniel');
  const [contactName, setContactName] = useState('');
  const [propertyType, setPropertyType] = useState('3BHK Apartment in Chennai');
  const [serviceInterest, setServiceInterest] = useState('Airbnb Staging & Management');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contactName.trim()) return;

    const newLead = {
      id: `lead-${Date.now()}`,
      referredBy,
      contactName,
      propertyType,
      serviceInterest,
      status: 'New Referral',
      date: new Date().toISOString().split('T')[0]
    };

    const updatedData = {
      ...data,
      sampleInvestorLeads: [newLead, ...data.sampleInvestorLeads]
    };

    onUpdateData(updatedData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Submit Investor Lead</h3>
              <p className="text-[11px] text-slate-500">Investor contribution requested (Slide 06)</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Referring Founder / Investor</label>
            <select
              value={referredBy}
              onChange={(e) => setReferredBy(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-teal-600"
            >
              <option value="Daniel">Daniel Rijo (Founder)</option>
              <option value="Vignesh">Vignesh (Investor 1)</option>
              <option value="Sedupathi">Sedupathi (Investor 2)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Lead Contact & Location</label>
            <input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
              placeholder="e.g. Suresh Kumar (NRI - London, UK)"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Property Specifications in Tamil Nadu</label>
            <input
              type="text"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
              placeholder="e.g. Independent Villa in Coimbatore"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Service of Interest</label>
            <select
              value={serviceInterest}
              onChange={(e) => setServiceInterest(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-teal-600"
            >
              <option value="Full Long-term Tenant Management">Full Long-term Tenant Management</option>
              <option value="Airbnb Staging & Short-stay Commission">Airbnb Staging & Short-stay Commission</option>
              <option value="Legal & Land Registration (Tamil Nadu)">Legal & Land Registration (Tamil Nadu)</option>
              <option value="Complete Interior & Painting Turnover">Complete Interior & Painting Turnover</option>
            </select>
          </div>

          <div className="pt-2 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow-xs"
            >
              Save Referral
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
