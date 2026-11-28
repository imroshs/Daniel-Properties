import React, { useState } from 'react';
import { 
  PieChart, 
  Coins, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle, 
  Plus, 
  DollarSign, 
  Info, 
  Layers, 
  Users,
  Send,
  Building
} from 'lucide-react';

export default function InvestorView({ 
  data, 
  onUpdateData, 
  onOpenCapitalModal, 
  onOpenLeadModal 
}) {
  const { company, capTable, fundraisingTranches, sampleInvestorLeads } = data;
  const { totalRaisedSoFar, minimumTargetToBegin, estimatedStartAmount } = company.launchThreshold;

  const minGap = Math.max(0, minimumTargetToBegin - totalRaisedSoFar);
  const startGap = Math.max(0, estimatedStartAmount - totalRaisedSoFar);

  const [selectedTranche, setSelectedTranche] = useState(1);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 mb-1.5">
              <span>Slides 01, 04, 05, 07 Analysis</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Investor Presentation & Capital Architecture
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Founding equity distribution, ₹15L asset loan allocation, current launch runway, and 3-stage valuation escalation.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenCapitalModal}
              className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record Capital</span>
            </button>
            <button
              onClick={onOpenLeadModal}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl transition-colors flex items-center space-x-1.5"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Submit Referral</span>
            </button>
          </div>
        </div>
      </div>

      {/* Slide 05: Current Funding Position & Launch Threshold */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Current Funding Position & Launch Threshold</h2>
            <p className="text-xs text-slate-500">Live position vs. Slide 05 threshold markers</p>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
            totalRaisedSoFar >= minimumTargetToBegin 
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
              : 'bg-amber-50 text-amber-700 border border-amber-200'
          }`}>
            {totalRaisedSoFar >= minimumTargetToBegin ? 'Launch Threshold Achieved!' : '₹25,000 Gap to Launch'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">Funds Raised So Far</span>
            <div className="text-2xl font-black text-slate-900 mt-1">₹{totalRaisedSoFar.toLocaleString('en-IN')}</div>
            <div className="text-xs text-slate-600 mt-2 space-y-1">
              <div className="flex justify-between"><span>Vignesh:</span> <span className="font-semibold">₹25,000</span></div>
              <div className="flex justify-between"><span>Sedupathi:</span> <span className="font-semibold">₹25,000</span></div>
              <div className="flex justify-between"><span>Daniel:</span> <span className="font-semibold">₹25,000</span></div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-teal-200 bg-teal-50/50">
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 block">Minimum Target to Begin</span>
            <div className="text-2xl font-black text-teal-900 mt-1">₹{minimumTargetToBegin.toLocaleString('en-IN')}</div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {minGap > 0 ? (
                <span className="text-amber-800 font-semibold">
                  At ₹{totalRaisedSoFar.toLocaleString('en-IN')} raised, the project is ₹{minGap.toLocaleString('en-IN')} below minimum launch target.
                </span>
              ) : (
                <span className="text-emerald-700 font-semibold">
                  Minimum operational target achieved! Project ready to execute first phase.
                </span>
              )}
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">Estimated Start Budget</span>
            <div className="text-2xl font-black text-slate-900 mt-1">₹{estimatedStartAmount.toLocaleString('en-IN')}</div>
            <p className="text-xs text-slate-600 mt-2">
              Full initial deployment runway. Remaining gap: <span className="font-bold text-slate-900">₹{startGap.toLocaleString('en-IN')}</span>.
            </p>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Funding Runway to ₹1,25,000 Start Budget</span>
            <span className="text-teal-700">{Math.round((totalRaisedSoFar / estimatedStartAmount) * 100)}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden flex">
            <div 
              style={{ width: `${Math.min(100, (totalRaisedSoFar / estimatedStartAmount) * 100)}%` }} 
              className="bg-teal-600 rounded-full transition-all duration-500" 
            />
          </div>
        </div>
      </div>

      {/* Slide 01 & 04: Founding Team & Cap Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Proposed Equity & Financial Structure</h2>
            <p className="text-xs text-slate-500">Indicative Valuation: ₹20 Lakh • Proposed Initial Capital: ₹5 Lakh • Asset Funding Loan: ₹15 Lakh</p>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg">
            Total 100% Equity Pool
          </span>
        </div>

        {/* Equity Visualizer Bar */}
        <div className="mb-6">
          <div className="w-full h-8 rounded-xl overflow-hidden flex shadow-inner text-xs font-bold text-white">
            <div style={{ width: '40%' }} className="bg-teal-600 flex items-center justify-center">
              Daniel 40%
            </div>
            <div style={{ width: '20%' }} className="bg-teal-500 flex items-center justify-center">
              Vignesh 20%
            </div>
            <div style={{ width: '10%' }} className="bg-teal-400 flex items-center justify-center text-slate-900">
              Sedupathi 10%
            </div>
            <div style={{ width: '30%' }} className="bg-slate-300 flex items-center justify-center text-slate-700">
              Future Tranches 30%
            </div>
          </div>
        </div>

        {/* Cap Table Details Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold uppercase">
                <th className="pb-3 pl-2">Stakeholder</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Proposed Initial Capital</th>
                <th className="pb-3">Proposed Equity %</th>
                <th className="pb-3">Asset Loan Share</th>
                <th className="pb-3">Total Exposure (Capital + Loan)</th>
                <th className="pb-3 pr-2">Paid to Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {capTable.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 pl-2 font-bold text-slate-900 flex items-center space-x-2">
                    <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xs border border-teal-200">
                      {member.avatarInit}
                    </span>
                    <span>{member.name}</span>
                  </td>
                  <td className="py-3.5 text-slate-600 font-medium">{member.role}</td>
                  <td className="py-3.5 font-bold text-slate-900">
                    {member.proposedCapital > 0 ? `₹${(member.proposedCapital / 100000).toFixed(1)} Lakh` : '—'}
                  </td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded-full font-bold bg-teal-50 text-teal-800 border border-teal-200">
                      {member.proposedEquityPercent}%
                    </span>
                  </td>
                  <td className="py-3.5 text-slate-700 font-medium">
                    {member.loanSharePercent > 0 ? `${member.loanSharePercent}% of ₹15L` : '0%'}
                  </td>
                  <td className="py-3.5 font-bold text-slate-900">
                    {member.loanExposure > 0 ? `₹${(member.loanExposure / 100000).toFixed(1)} Lakh + int.` : '—'}
                  </td>
                  <td className="py-3.5 pr-2 font-semibold text-emerald-700">
                    ₹{member.capitalPaidSoFar.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legal Disclaimer Box directly quoted from Slide 05 */}
        <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-3 text-xs text-slate-600">
          <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-slate-900 font-semibold">Important Note from Slide 04:</strong> Loan allocation, equity rights, valuation and EMI responsibility are proposals and must be documented and reviewed by a CA/CS and legal adviser. A loan does not automatically create equity. Founder proposes to service loan EMI for the 30% reserve until funds are raised.
          </p>
        </div>
      </div>

      {/* Slide 07: Proposed Future Fundraising Tranches */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 mb-1">
              <span>07 / Equity Fundraising Tranches</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">Proposed Future Fundraising (30% Reserved Equity)</h2>
            <p className="text-xs text-slate-500">Step-up valuation tiers representing up to 30% aggregate equity</p>
          </div>
          <div className="text-xs text-slate-500 font-medium">
            Total Capital Inflow Target: <span className="font-bold text-slate-900">₹35 Lakh</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {fundraisingTranches.map((tranche) => (
            <div
              key={tranche.level}
              onClick={() => setSelectedTranche(tranche.level)}
              className={`rounded-xl border p-5 cursor-pointer transition-all ${
                selectedTranche === tranche.level
                  ? 'border-teal-600 ring-2 ring-teal-100 bg-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 px-2 py-0.5 bg-teal-50 rounded">
                  Level {tranche.level}
                </span>
                <span className="text-xs font-medium text-slate-500">{tranche.targetTimeline}</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">{tranche.title}</h3>
              <div className="text-2xl font-black text-slate-900 mb-2">
                ₹{(tranche.totalTrancheCapital / 100000).toFixed(0)} Lakh
              </div>
              <div className="space-y-1.5 text-xs text-slate-600 mb-3 pt-2 border-t border-slate-200">
                <div className="flex justify-between">
                  <span>Price per 1% Equity:</span>
                  <span className="font-bold text-slate-900">₹{tranche.pricePerPercent.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Implied Post-Money Valuation:</span>
                  <span className="font-bold text-teal-700">₹{(tranche.impliedValuation / 100000).toFixed(0)} Lakh</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{tranche.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-500">
          The three tranches together represent up to 30% equity. These are proposed pricing levels, not a confirmed valuation or offer. Confirm share pricing, dilution, investor rights, approvals and securities-law compliance before inviting subscriptions.
        </div>
      </div>

      {/* Slide 06 / Slide 07: Investor Contribution & Referral Network */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Investor Support & Referral Network</h2>
            <p className="text-xs text-slate-500">
              "Investor contribution requested: marketing reach, local referrals and qualified property-owner / tenant leads."
            </p>
          </div>
          <button
            onClick={onOpenLeadModal}
            className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-lg shadow-xs transition-colors"
          >
            + Add Qualified Lead
          </button>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {sampleInvestorLeads.map((lead) => (
            <div key={lead.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900">{lead.contactName}</span>
                  <span className="px-2 py-0.2 rounded-full text-[10px] font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                    Referred by {lead.referredBy}
                  </span>
                </div>
                <div className="text-slate-600">{lead.propertyType}</div>
                <div className="text-slate-400 text-[11px]">Interest: {lead.serviceInterest}</div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700">
                  {lead.status}
                </span>
                <span className="text-slate-400 text-[11px]">{lead.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
