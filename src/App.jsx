import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import NavigationTabs from './components/NavigationTabs';
import OverviewView from './components/OverviewView';
import InvestorView from './components/InvestorView';
import ServicesView from './components/ServicesView';
import PropertiesView from './components/PropertiesView';
import ComplianceView from './components/ComplianceView';
import RoadmapView from './components/RoadmapView';
import FinancialCalculator from './components/FinancialCalculator';

import AddCapitalModal from './components/AddCapitalModal';
import BookServiceModal from './components/BookServiceModal';
import AddLeadModal from './components/AddLeadModal';
import AddPropertyModal from './components/AddPropertyModal';

import { loadPlatformData, savePlatformData, initialData } from './data/platformData';
import { RotateCcw, Check, Sparkles } from 'lucide-react';

export default function App() {
  const [data, setData] = useState(() => loadPlatformData());
  const [activeTab, setActiveTab] = useState('overview');

  // Modals state
  const [isCapitalModalOpen, setIsCapitalModalOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);

  // Persistence handler
  const handleUpdateData = (newData) => {
    setData(newData);
    savePlatformData(newData);
  };

  const handleResetData = () => {
    if (window.confirm("Reset all platform data back to default PDF presentation values?")) {
      setData(initialData);
      savePlatformData(initialData);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      {/* Persistent Navigation Bar */}
      <Navbar
        companyData={data.company}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCapitalModal={() => setIsCapitalModalOpen(true)}
        onOpenServiceModal={() => setIsServiceModalOpen(true)}
        onOpenLeadModal={() => setIsLeadModalOpen(true)}
      />

      {/* Persistent Tabs Switcher */}
      <NavigationTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <OverviewView
            data={data}
            setActiveTab={setActiveTab}
            onOpenCapitalModal={() => setIsCapitalModalOpen(true)}
            onOpenServiceModal={() => setIsServiceModalOpen(true)}
            onOpenLeadModal={() => setIsLeadModalOpen(true)}
          />
        )}

        {activeTab === 'investors' && (
          <InvestorView
            data={data}
            onUpdateData={handleUpdateData}
            onOpenCapitalModal={() => setIsCapitalModalOpen(true)}
            onOpenLeadModal={() => setIsLeadModalOpen(true)}
          />
        )}

        {activeTab === 'services' && (
          <ServicesView
            data={data}
            onOpenServiceModal={() => setIsServiceModalOpen(true)}
          />
        )}

        {activeTab === 'properties' && (
          <PropertiesView
            data={data}
            onOpenPropertyModal={() => setIsPropertyModalOpen(true)}
          />
        )}

        {activeTab === 'compliance' && (
          <ComplianceView
            data={data}
            onUpdateData={handleUpdateData}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapView
            data={data}
          />
        )}

        {activeTab === 'calculators' && (
          <FinancialCalculator
            data={data}
          />
        )}
      </main>

      {/* Minimalist Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-bold text-slate-900">NRI Property Management Platform</span>
            <span className="mx-2">•</span>
            <span>Founder: {data.company.founder}</span>
            <span className="mx-2">•</span>
            <span>Presentation: November 2026</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleResetData}
              className="text-slate-500 hover:text-slate-800 flex items-center space-x-1"
              title="Reset data back to default PDF figures"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset PDF Data</span>
            </button>
            <span>•</span>
            <span>Tamil Nadu, India</span>
          </div>
        </div>
      </footer>

      {/* Global Interactive Modals */}
      <AddCapitalModal
        isOpen={isCapitalModalOpen}
        onClose={() => setIsCapitalModalOpen(false)}
        data={data}
        onUpdateData={handleUpdateData}
      />

      <BookServiceModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        data={data}
        onUpdateData={handleUpdateData}
      />

      <AddLeadModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        data={data}
        onUpdateData={handleUpdateData}
      />

      <AddPropertyModal
        isOpen={isPropertyModalOpen}
        onClose={() => setIsPropertyModalOpen(false)}
        data={data}
        onUpdateData={handleUpdateData}
      />
    </div>
  );
}
