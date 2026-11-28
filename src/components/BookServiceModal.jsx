import React, { useState } from 'react';
import { X, Wrench, CheckCircle } from 'lucide-react';

export default function BookServiceModal({ isOpen, onClose, data, onUpdateData }) {
  if (!isOpen) return null;

  const [propertyTitle, setPropertyTitle] = useState('Silver Oak Residency - 3BHK');
  const [serviceName, setServiceName] = useState('Rental Agreements and Renewals');
  const [category, setCategory] = useState('Tenant & Owner Services');
  const [requestedBy, setRequestedBy] = useState('NRI Owner (Direct Request)');
  const [date, setDate] = useState('2026-12-01');
  const [notes, setNotes] = useState('Please coordinate tenant verification and digital e-stamp.');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newReq = {
      id: `SR-${Math.floor(8800 + Math.random() * 1000)}`,
      propertyTitle,
      serviceName,
      category,
      requestedBy,
      date,
      status: 'Scheduled',
      technician: 'Assigned to Ops Dispatch',
      estimatedCost: 2500
    };

    const updatedData = {
      ...data,
      sampleServiceRequests: [newReq, ...data.sampleServiceRequests]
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
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Request Property Service</h3>
              <p className="text-[11px] text-slate-500">Deploy on-ground Tamil Nadu execution team</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Service Pillar</label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                if (e.target.value === 'Tenant & Owner Services') setServiceName('Rental Agreements and Renewals');
                else if (e.target.value === 'Property Services') setServiceName('Electrical, Plumbing and Carpentry');
                else setServiceName('Manage owner properties like Airbnb (commission)');
              }}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-teal-600"
            >
              <option value="Tenant & Owner Services">Tenant & Owner Services</option>
              <option value="Property Services">Property Services</option>
              <option value="Property Operations & Assets">Property Operations & Assets</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Specific Service Required</label>
            <input
              type="text"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium focus:outline-teal-600"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Property Name / Unit</label>
              <input
                type="text"
                value={propertyTitle}
                onChange={(e) => setPropertyTitle(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
                placeholder="e.g. OMR Apartment 402"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Target Execution Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Client / Owner Name & NRI Country</label>
            <input
              type="text"
              value={requestedBy}
              onChange={(e) => setRequestedBy(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
              placeholder="e.g. Anand R. (NRI, Dubai, UAE)"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Special Instructions / Scope</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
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
              Dispatch Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
