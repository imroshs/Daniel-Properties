import React, { useState } from 'react';
import { 
  FileCheck2, 
  Building2, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  ShieldCheck,
  Calendar,
  ExternalLink
} from 'lucide-react';

export default function ComplianceView({ data, onUpdateData }) {
  const { companyRegistrations } = data;
  const [registrations, setRegistrations] = useState(companyRegistrations);

  const toggleStatus = (id) => {
    const updated = registrations.map((r) => {
      if (r.id === id) {
        let nextStatus = 'Pending';
        if (r.status === 'Pending') nextStatus = 'In Progress';
        else if (r.status === 'In Progress') nextStatus = 'Completed';
        else nextStatus = 'Pending';
        return { ...r, status: nextStatus };
      }
      return r;
    });
    setRegistrations(updated);
    if (onUpdateData) {
      onUpdateData({ ...data, companyRegistrations: updated });
    }
  };

  const completedCount = registrations.filter(r => r.status === 'Completed').length;
  const inProgressCount = registrations.filter(r => r.status === 'In Progress').length;
  const pendingCount = registrations.filter(r => r.status === 'Pending').length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 mb-1.5">
              <span>02 / December–January Target • Slide 03</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Company Setup & Statutory Registrations
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              "Target: prepare documents during December 2026 and complete the process by January 2027, subject to approvals and processing times."
            </p>
          </div>
          <div className="flex items-center space-x-2 text-xs font-semibold">
            <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
              {completedCount} Completed
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200">
              {inProgressCount} In Progress
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">
              {pendingCount} Pending
            </span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div className="flex justify-between text-xs font-bold text-slate-800 mb-2">
          <span>Statutory Compliance Readiness (Target: January 2027)</span>
          <span className="text-teal-700">{Math.round((completedCount / registrations.length) * 100)}%</span>
        </div>
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-teal-600 rounded-full transition-all duration-300"
            style={{ width: `${(completedCount / registrations.length) * 100}%` }}
          />
        </div>
        <p className="text-[11px] text-slate-500 mt-2">
          Click any registration card status tag below to cycle between Pending &rarr; In Progress &rarr; Completed.
        </p>
      </div>

      {/* 8 Milestones Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {registrations.map((item, idx) => (
          <div 
            key={item.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition-all space-y-3 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-md bg-slate-100 font-mono text-xs font-bold text-slate-700 flex items-center justify-center">
                    0{idx + 1}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base">{item.name}</h3>
                </div>
                <button
                  onClick={() => toggleStatus(item.id)}
                  title="Click to toggle status"
                  className={`px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer transition-colors ${
                    item.status === 'Completed'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100'
                      : item.status === 'In Progress'
                      ? 'bg-teal-50 text-teal-800 border border-teal-300 hover:bg-teal-100'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.status} ↺
                </button>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 mt-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Period:</span>
                  <span className="font-medium text-slate-900">{item.targetPeriod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Authority / Department:</span>
                  <span className="font-medium text-slate-900">{item.authority}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Key Deliverable:</span>
                  <span className="font-medium text-teal-800">{item.deliverable}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 italic">
              {item.notes}
            </div>
          </div>
        ))}
      </div>

      {/* Statutory Note from Slide 03 */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed flex items-start space-x-2.5">
        <AlertCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-900 font-semibold">Document Note (Slide 03):</strong> "Final registrations depend on the company's activities, premises and applicable laws." Target dates assume normal ROC/MCA processing cycles in Chennai, Tamil Nadu.
        </div>
      </div>
    </div>
  );
}
