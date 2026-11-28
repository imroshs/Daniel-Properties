import React, { useState } from 'react';
import { X, Building2, CheckCircle } from 'lucide-react';

export default function AddPropertyModal({ isOpen, onClose, data, onUpdateData }) {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Owner Managed (Airbnb)');
  const [location, setLocation] = useState('Chennai, Tamil Nadu');
  const [ownerName, setOwnerName] = useState('');
  const [tenantStatus, setTenantStatus] = useState('Active Listing');
  const [monthlyIncome, setMonthlyIncome] = useState(45000);
  const [managementFee, setManagementFee] = useState(6750); // 15% commission
  const [details, setDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !ownerName.trim()) return;

    const newProp = {
      id: `prop-${Date.now()}`,
      title,
      category,
      location,
      ownerName,
      tenantStatus,
      monthlyIncome: Number(monthlyIncome),
      managementFee: Number(managementFee),
      lastInspectionDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=80",
      details: details || "Newly boarded NRI unit under active Tamil Nadu property management pipeline."
    };

    const updatedData = {
      ...data,
      sampleProperties: [newProp, ...data.sampleProperties]
    };

    onUpdateData(updatedData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Add Property to Portfolio</h3>
              <p className="text-[11px] text-slate-500">Board NRI unit or company-owned asset</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Property Title / Name</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-teal-600"
              placeholder="e.g. Marina Horizon Suites - 2BHK"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Portfolio Category</label>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  if (e.target.value.includes('Airbnb')) {
                    setManagementFee(Math.round(monthlyIncome * 0.15));
                  } else {
                    setManagementFee(Math.round(monthlyIncome * 0.08));
                  }
                }}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-teal-600"
              >
                <option value="Owner Managed (Airbnb)">Owner Managed (Airbnb - 15% Comm.)</option>
                <option value="Owner Managed (Long-Term)">Owner Managed (Long-Term - 8% Fee)</option>
                <option value="Company-Owned (Airbnb)">Company-Owned (Airbnb - 100% Rev.)</option>
                <option value="Target Acquisition">Target Acquisition (LOI Pipeline)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">City / Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
                placeholder="e.g. ECR, Chennai"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Owner Name & Location</label>
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
              placeholder="e.g. Ramesh V. (NRI, USA) or Platform Pool"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Estimated Monthly Rental (INR)</label>
              <input
                type="number"
                value={monthlyIncome}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setMonthlyIncome(val);
                  setManagementFee(Math.round(val * 0.15));
                }}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-bold focus:outline-teal-600"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Platform Monthly Fee / Revenue</label>
              <input
                type="number"
                value={managementFee}
                onChange={(e) => setManagementFee(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-bold focus:outline-teal-600"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Brief Description</label>
            <textarea
              rows={2}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
              placeholder="Key amenities, square footage, tenant profile..."
            />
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
              Save Property
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
