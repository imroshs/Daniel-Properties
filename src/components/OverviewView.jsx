import React from 'react';
import { 
  Building2, 
  Building,
  Wrench,
  Coins, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Users, 
  Briefcase, 
  FileText,
  AlertCircle
} from 'lucide-react';

export default function OverviewView({ 
  data, 
  setActiveTab, 
  onOpenCapitalModal, 
  onOpenServiceModal, 
  onOpenLeadModal 
}) {
  const { company, capTable, companyRegistrations, roadmapMilestones } = data;
  const { totalRaisedSoFar, minimumTargetToBegin, estimatedStartAmount, currentGapToLaunch } = company.launchThreshold;

  const launchPercent = Math.min(100, Math.round((totalRaisedSoFar / minimumTargetToBegin) * 100));
  const fullStartPercent = Math.min(100, Math.round((totalRaisedSoFar / estimatedStartAmount) * 100));
  const completedRegs = companyRegistrations.filter(r => r.status === 'Completed').length;
  const inProgressRegs = companyRegistrations.filter(r => r.status === 'In Progress').length;

  return (
    <div className="space-y-8">
      {/* Top Hero Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-teal-600 animate-pulse"></span>
              <span>Investor & Business Launch Plan • Presentation November 2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              A Service-Led Property Platform for NRI Owners
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Enabling Non-Resident Indian (NRI) property owners to effortlessly manage, maintain, and monetize their residential and commercial real estate in Tamil Nadu from anywhere in the world, while building sustainable long-term passive rental income.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
              <span className="font-semibold text-slate-700">Founder: {company.founder}</span>
              <span>•</span>
              <span>Target Launch: Dec 2026 – Jan 2027</span>
              <span>•</span>
              <span>Headquarters: Tamil Nadu, India</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[220px]">
            <button
              onClick={() => setActiveTab('investors')}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm rounded-xl shadow-xs transition-colors"
            >
              <span>Cap Table & Funding</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenServiceModal}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm rounded-xl transition-colors"
            >
              <span>Request Service</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Core Financial Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Indicative Valuation */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Indicative Valuation</span>
            <TrendingUp className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            ₹{(company.indicativeValuation / 100000).toFixed(0)} Lakh
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Pre-launch baseline valuation as structured in Slide 04.
          </p>
        </div>

        {/* Metric 2: Initial Capital */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Proposed Initial Capital</span>
            <Coins className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            ₹{(company.initialCapitalProposed / 100000).toFixed(0)} Lakh
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Daniel (₹2L) + Vignesh (₹2L) + Sedupathi (₹1L).
          </p>
        </div>

        {/* Metric 3: Asset Funding Loan */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Asset Funding Loan</span>
            <Building2 className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            ₹{(company.assetFundingLoanProposed / 100000).toFixed(0)} Lakh
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Dedicated asset purchase loan shared across equity ratios.
          </p>
        </div>

        {/* Metric 4: Funds Raised So Far */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Current Funds Raised</span>
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            ₹{totalRaisedSoFar.toLocaleString('en-IN')}
          </div>
          <div className="flex items-center space-x-1.5 text-xs text-amber-700 mt-1 font-medium">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>₹{(minimumTargetToBegin - totalRaisedSoFar).toLocaleString('en-IN')} below launch min</span>
          </div>
        </div>
      </div>

      {/* Launch Threshold & Funding Gap Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Launch Threshold & Runway Status</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Current progress towards the ₹1,00,000 minimum threshold and ₹1,25,000 full project start requirement.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenCapitalModal}
              className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors"
            >
              + Log Capital Contribution
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
              <span>Progress to Minimum Launch Target (₹1,00,000)</span>
              <span className="text-teal-700 font-bold">{launchPercent}% (₹{totalRaisedSoFar.toLocaleString('en-IN')} / ₹{minimumTargetToBegin.toLocaleString('en-IN')})</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-teal-600 rounded-full transition-all duration-500"
                style={{ width: `${launchPercent}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block">Funds Raised So Far:</span>
              <span className="text-base font-bold text-slate-900">₹{totalRaisedSoFar.toLocaleString('en-IN')}</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">₹25,000 each from 3 founders</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block">Minimum Launch Target:</span>
              <span className="text-base font-bold text-slate-900">₹{minimumTargetToBegin.toLocaleString('en-IN')}</span>
              <span className="text-[11px] text-amber-700 block mt-0.5 font-medium">Gap: ₹{Math.max(0, minimumTargetToBegin - totalRaisedSoFar).toLocaleString('en-IN')}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block">Estimated Start Budget:</span>
              <span className="text-base font-bold text-slate-900">₹{estimatedStartAmount.toLocaleString('en-IN')}</span>
              <span className="text-[11px] text-slate-600 block mt-0.5">Gap: ₹{Math.max(0, estimatedStartAmount - totalRaisedSoFar).toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Pillars / Business Lines Overview (Slide 03) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Three Core Business Lines</h2>
            <p className="text-xs text-slate-500">Service portfolio designed specifically for remote NRI property ownership</p>
          </div>
          <button 
            onClick={() => setActiveTab('services')}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center space-x-1"
          >
            <span>View all 12 services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Pillar 1 */}
          <div 
            onClick={() => setActiveTab('services')}
            className="bg-white rounded-xl border border-slate-200 p-5 hover:border-teal-400 hover:shadow-xs cursor-pointer transition-all space-y-3"
          >
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Tenant & Owner Services</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Rental agreements and renewals, proactive tenant follow-up, legal assistance in Tamil Nadu, and comprehensive maintenance coordination.
            </p>
            <div className="text-xs font-medium text-teal-700 pt-1 flex items-center space-x-1">
              <span>Explore 4 Services</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          {/* Pillar 2 */}
          <div 
            onClick={() => setActiveTab('services')}
            className="bg-white rounded-xl border border-slate-200 p-5 hover:border-teal-400 hover:shadow-xs cursor-pointer transition-all space-y-3"
          >
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Property Services</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Electrical, plumbing, carpentry, interior work & painting, Tamil Nadu land registration assistance (TNREGINET/EC), and NRI car rentals.
            </p>
            <div className="text-xs font-medium text-teal-700 pt-1 flex items-center space-x-1">
              <span>Explore 4 Services</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          {/* Pillar 3 */}
          <div 
            onClick={() => setActiveTab('services')}
            className="bg-white rounded-xl border border-slate-200 p-5 hover:border-teal-400 hover:shadow-xs cursor-pointer transition-all space-y-3"
          >
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <Building className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Property Operations & Assets</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Commission-based Airbnb management for NRI owners, operating company-owned rental suites, and acquiring long-term residential and commercial assets.
            </p>
            <div className="text-xs font-medium text-teal-700 pt-1 flex items-center space-x-1">
              <span>Explore 4 Services</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Section: Cap Table Snapshot & Legal Registration Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cap Table Snapshot */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Proposed Equity Allocation</h3>
              <p className="text-xs text-slate-500">Indicative valuation ₹20 Lakh / ₹5L capital</p>
            </div>
            <button
              onClick={() => setActiveTab('investors')}
              className="text-xs font-semibold text-teal-700 hover:text-teal-800"
            >
              Full Details &rarr;
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {/* Visual Bar */}
            <div className="w-full h-4 rounded-lg overflow-hidden flex">
              <div style={{ width: '40%' }} className="bg-teal-600" title="Daniel Rijo - 40%" />
              <div style={{ width: '20%' }} className="bg-teal-400" title="Vignesh - 20%" />
              <div style={{ width: '10%' }} className="bg-teal-300" title="Sedupathi - 10%" />
              <div style={{ width: '30%' }} className="bg-slate-300" title="Future Fundraising - 30%" />
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {capTable.map((member) => (
                <div key={member.id} className="py-2.5 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-bold flex items-center justify-center text-[11px]">
                      {member.avatarInit}
                    </span>
                    <div>
                      <span className="font-semibold text-slate-900">{member.name}</span>
                      <span className="text-slate-400 text-[11px] ml-1.5">({member.role})</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900">{member.proposedEquityPercent}%</span>
                    <span className="text-slate-500 ml-2">₹{(member.proposedCapital / 100000).toFixed(1)}L</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Setup Status */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Company Setup & Registrations</h3>
              <p className="text-xs text-slate-500">Target: Dec 2026 – Jan 2027 statutory readiness</p>
            </div>
            <button
              onClick={() => setActiveTab('compliance')}
              className="text-xs font-semibold text-teal-700 hover:text-teal-800"
            >
              View All (8) &rarr;
            </button>
          </div>

          <div className="mt-4 space-y-2 text-xs">
            <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600 font-medium">Completed Milestones:</span>
              <span className="font-bold text-emerald-700">{completedRegs} of 8</span>
            </div>
            <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-600 font-medium">In Progress (Dec 2026):</span>
              <span className="font-bold text-teal-700">{inProgressRegs} of 8</span>
            </div>

            <div className="pt-2 space-y-1.5">
              {companyRegistrations.slice(0, 4).map((reg) => (
                <div key={reg.id} className="flex items-center justify-between py-1.5 px-2 hover:bg-slate-50 rounded">
                  <span className="text-slate-700 font-medium truncate pr-2">{reg.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold whitespace-nowrap ${
                    reg.status === 'Completed' 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                      : reg.status === 'In Progress'
                      ? 'bg-teal-50 text-teal-700 border border-teal-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {reg.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
