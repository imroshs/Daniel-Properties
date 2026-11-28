import React from 'react';
import { 
  Building2, 
  TrendingUp, 
  PlusCircle, 
  ShieldCheck, 
  Users, 
  ExternalLink 
} from 'lucide-react';

export default function Navbar({ 
  companyData, 
  activeTab, 
  setActiveTab, 
  onOpenCapitalModal, 
  onOpenServiceModal, 
  onOpenLeadModal 
}) {
  const { totalRaisedSoFar, minimumTargetToBegin } = companyData.launchThreshold;
  const progressPercent = Math.min(100, Math.round((totalRaisedSoFar / minimumTargetToBegin) * 100));

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Identity */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('overview')}>
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-xl shadow-xs">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900 text-lg tracking-tight">NRI Property Platform</span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200">
                  Nov 2026 Launch
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Founder: {companyData.founder} • Tamil Nadu, India</p>
            </div>
          </div>

          {/* Quick Metrics & Actions */}
          <div className="flex items-center space-x-3">
            {/* Launch Funding Pill */}
            <div 
              onClick={() => setActiveTab('investors')}
              className="hidden md:flex items-center space-x-3 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors"
              title="Click to view Investor & Launch Capital details"
            >
              <div className="text-right">
                <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">Launch Capital</div>
                <div className="text-xs font-bold text-slate-900">
                  ₹{totalRaisedSoFar.toLocaleString('en-IN')} <span className="text-slate-400 font-normal">/ ₹{minimumTargetToBegin.toLocaleString('en-IN')} min</span>
                </div>
              </div>
              <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-teal-600 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-teal-700">{progressPercent}%</span>
            </div>

            {/* CTA Buttons */}
            <button
              onClick={onOpenLeadModal}
              className="hidden lg:inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <Users className="w-3.5 h-3.5 text-slate-600" />
              <span>Refer NRI Lead</span>
            </button>

            <button
              onClick={onOpenCapitalModal}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-xs transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Log Capital</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
