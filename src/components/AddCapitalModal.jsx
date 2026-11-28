import React, { useState } from 'react';
import { X, Coins, CheckCircle, AlertCircle } from 'lucide-react';

export default function AddCapitalModal({ isOpen, onClose, data, onUpdateData }) {
  if (!isOpen) return null;

  const [contributor, setContributor] = useState('daniel');
  const [customName, setCustomName] = useState('');
  const [amount, setAmount] = useState(25000); // Defaults to ₹25k to fill the gap!
  const [note, setNote] = useState('Capital contribution toward minimum launch target threshold');

  const handleSubmit = (e) => {
    e.preventDefault();
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) return;

    const currentRaised = data.company.launchThreshold.totalRaisedSoFar;
    const newRaised = currentRaised + numAmount;

    // Update cap table member if existing
    const updatedCapTable = data.capTable.map((member) => {
      if (member.id === contributor) {
        return {
          ...member,
          capitalPaidSoFar: (member.capitalPaidSoFar || 0) + numAmount
        };
      }
      return member;
    });

    const updatedData = {
      ...data,
      company: {
        ...data.company,
        launchThreshold: {
          ...data.company.launchThreshold,
          totalRaisedSoFar: newRaised
        }
      },
      capTable: updatedCapTable
    };

    onUpdateData(updatedData);
    onClose();
  };

  const remainingGap = Math.max(0, data.company.launchThreshold.minimumTargetToBegin - data.company.launchThreshold.totalRaisedSoFar);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <Coins className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Record Capital Inflow</h3>
              <p className="text-[11px] text-slate-500">Update launch runway and cap table contributions</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          {remainingGap > 0 && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
              <div>
                <strong>Current Launch Gap: ₹{remainingGap.toLocaleString('en-IN')}</strong>
                <p className="mt-0.5 text-[11px]">Recording ₹25,000 will achieve the ₹1,00,000 minimum launch threshold!</p>
              </div>
            </div>
          )}

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Select Contributor</label>
            <select
              value={contributor}
              onChange={(e) => setContributor(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-teal-600"
            >
              <option value="daniel">Daniel Rijo (Founder - 40% Equity)</option>
              <option value="vignesh">Vignesh (Investor 1 - 20% Equity)</option>
              <option value="sedupathi">Sedupathi (Investor 2 - 10% Equity)</option>
              <option value="other">New Angel / Level 1 Tranche Investor</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Amount to Add (INR)</label>
            <input
              type="number"
              step={5000}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold focus:outline-teal-600"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Payment Reference / Notes</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-teal-600"
              placeholder="Cheque / IMPS reference"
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
              Confirm Capital Deposit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
