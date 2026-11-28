import React from 'react';
import { 
  LayoutDashboard, 
  PieChart, 
  Wrench, 
  Building, 
  FileCheck2, 
  Milestone, 
  Calculator 
} from 'lucide-react';

export default function NavigationTabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard, badge: null },
    { id: 'investors', label: 'Investors & Cap Table', icon: PieChart, badge: '₹75k Raised' },
    { id: 'services', label: 'Services & Operations', icon: Wrench, badge: '3 Lines' },
    { id: 'properties', label: 'Property Portfolio', icon: Building, badge: 'Active' },
    { id: 'compliance', label: 'Legal Registrations', icon: FileCheck2, badge: '8 Milestones' },
    { id: 'roadmap', label: 'Roadmap & Vision', icon: Milestone, badge: '2026-27' },
    { id: 'calculators', label: 'Financial Calculators', icon: Calculator, badge: 'Interactive' },
  ];

  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-2 sm:space-x-4 overflow-x-auto py-2.5 scrollbar-none" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold uppercase tracking-wider ${
                      isActive
                        ? 'bg-teal-800 text-teal-100'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
