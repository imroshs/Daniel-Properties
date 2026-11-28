import React from 'react';
import { 
  Milestone, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Compass, 
  ShieldCheck, 
  Users, 
  Globe2, 
  Building,
  Target
} from 'lucide-react';

export default function RoadmapView({ data }) {
  const { roadmapMilestones } = data;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 mb-1.5">
              <span>06 / Next Steps & 08 / Long-Term Direction</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Launch Roadmap & Long-Term Direction
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              From December 2026 property sourcing to scaling recurring and passive rental assets.
            </p>
          </div>
        </div>
      </div>

      {/* Roadmap Timeline (Slide 06) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="mb-6 pb-3 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Launch Timeline & Milestones</h2>
          <p className="text-xs text-slate-500">Three progressive phases extracted from Slide 06</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {roadmapMilestones.map((milestone, idx) => (
            <div 
              key={milestone.id}
              className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md text-xs font-black bg-teal-600 text-white shadow-xs font-mono">
                    {milestone.timeline}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Phase 0{idx + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-base">{milestone.title}</h3>
                  <div className="w-12 h-0.5 bg-teal-500 mt-2 mb-3"></div>
                </div>

                <ul className="space-y-2 text-xs text-slate-600">
                  {milestone.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-teal-600 font-bold">•</span>
                      <span className="leading-relaxed">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-200">
                <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                  <span>Execution Status</span>
                  <span className="text-teal-700 font-bold">{milestone.badge}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-teal-600 rounded-full" 
                    style={{ width: `${milestone.progress}%` }} 
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Investor Support Banner (Direct quote from Slide 06) */}
        <div className="mt-6 p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-xs">
          <div className="font-bold text-sm mb-1">Investor Contribution Requested (Slide 06):</div>
          <p className="leading-relaxed">
            "Marketing reach, local referrals and qualified property-owner / tenant leads." As founders and investors, Vignesh, Sedupathi, and Daniel pool industry relationships to build immediate critical mass.
          </p>
        </div>
      </div>

      {/* Slide 08: Business Vision & NRI Flow Diagram */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="mb-6 pb-3 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Long-Term Direction: NRI Remote Ownership Workflow</h2>
          <p className="text-xs text-slate-500">How the platform bridges NRI owners with reliable local operations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* NRI Owner Card */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3 text-center shadow-md">
            <div className="w-12 h-12 mx-auto rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <Globe2 className="w-6 h-6" />
            </div>
            <h3 className="font-black text-xl text-white">NRI Owner Abroad</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Living in Singapore, UAE, UK, or USA. Faces challenges with untrusted brokers, delayed rents, uninspected repairs, and tedious tenant turnover.
            </p>
            <div className="text-[11px] font-semibold text-teal-300 pt-1">
              Zero Physical Visits Needed
            </div>
          </div>

          {/* Central Platform Engine */}
          <div className="p-6 rounded-2xl border-2 border-teal-600 bg-teal-50/40 text-center space-y-3 shadow-xs">
            <div className="w-12 h-12 mx-auto rounded-full bg-teal-600 text-white flex items-center justify-center shadow-xs">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="font-black text-xl text-slate-900">Local Property Management</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Service-led physical operation in Tamil Nadu. Handles vetting, digital agreements, maintenance, Airbnb turns, legal compliance, and direct NRE/NRO remittances.
            </p>
            <div className="text-[11px] font-bold text-teal-800">
              Founder: Daniel Rijo & On-Ground Team
            </div>
          </div>

          {/* Long Term Goal */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3 text-center shadow-md">
            <div className="w-12 h-12 mx-auto rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-black text-xl text-white">Passive Rental Income</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Long-Term Goal (Slide 08): Create recurring and passive-style income by acquiring residential and commercial assets, then renting and managing them.
            </p>
            <div className="text-[11px] font-semibold text-teal-300 pt-1">
              Target 8-12% Blended Yield
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
