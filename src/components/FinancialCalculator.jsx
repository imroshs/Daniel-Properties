import React, { useState } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  Percent, 
  DollarSign, 
  Building, 
  HelpCircle,
  Coins
} from 'lucide-react';

export default function FinancialCalculator({ data }) {
  // Tab within calculator
  const [activeCalc, setActiveCalc] = useState('loan'); // 'loan', 'airbnb', 'tranche'

  // Loan EMI parameters (Slide 04: ₹15 Lakh asset funding loan)
  const [loanAmount, setLoanAmount] = useState(1500000);
  const [interestRate, setInterestRate] = useState(9.5); // % annual
  const [tenureYears, setTenureYears] = useState(5); // years

  // Airbnb vs Fixed Rent parameters
  const [propertyPurchasePrice, setPropertyPurchasePrice] = useState(6000000); // 60 Lakhs
  const [nightlyRate, setNightlyRate] = useState(3800); // INR per night
  const [occupancyPercent, setOccupancyPercent] = useState(70); // % occupancy
  const [commissionPercent, setCommissionPercent] = useState(15); // 15% platform commission
  const [longTermMonthlyRent, setLongTermMonthlyRent] = useState(32000); // INR

  // Equity Tranche Simulator
  const [trancheLevel, setTrancheLevel] = useState(1);
  const [equitySought, setEquitySought] = useState(5); // 5%

  // Loan EMI Calculation
  const monthlyRate = interestRate / 12 / 100;
  const numMonths = tenureYears * 12;
  const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numMonths)) / (Math.pow(1 + monthlyRate, numMonths) - 1);
  const totalLoanRepayment = emi * numMonths;
  const totalInterest = totalLoanRepayment - loanAmount;

  // Breakdown of EMI by Slide 04 ratios:
  // Daniel: 40%, Vignesh: 20%, Sedupathi: 10%, Future: 30% (Daniel services 30% until raised)
  const danielEmi = emi * 0.40;
  const vigneshEmi = emi * 0.20;
  const sedupathiEmi = emi * 0.10;
  const futureReservedEmi = emi * 0.30;

  // Airbnb calculations (30 days/month)
  const bookedNights = Math.round((occupancyPercent / 100) * 30);
  const airbnbGrossMonthly = bookedNights * nightlyRate;
  const airbnbPlatformCommissionMonthly = (commissionPercent / 100) * airbnbGrossMonthly;
  const airbnbOwnerNetMonthly = airbnbGrossMonthly - airbnbPlatformCommissionMonthly;
  const airbnbAnnualGross = airbnbGrossMonthly * 12;
  const airbnbGrossYield = ((airbnbAnnualGross / propertyPurchasePrice) * 100).toFixed(2);

  const longTermAnnualRent = longTermMonthlyRent * 12;
  const longTermGrossYield = ((longTermAnnualRent / propertyPurchasePrice) * 100).toFixed(2);

  // Tranche calculation
  const trancheRates = { 1: 50000, 2: 100000, 3: 200000 };
  const pricePerPct = trancheRates[trancheLevel] || 50000;
  const capitalToInvest = equitySought * pricePerPct;
  const impliedValuation = 100 * pricePerPct;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 mb-1.5">
              <span>Financial Modeling Suite</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Interactive Financial Calculators
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Test loan EMI distributions, compare Airbnb vs traditional rental yields, and model equity tranche dilution.
            </p>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveCalc('loan')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeCalc === 'loan' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Loan EMI Simulator
            </button>
            <button
              onClick={() => setActiveCalc('airbnb')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeCalc === 'airbnb' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Airbnb vs Long-Term Yield
            </button>
            <button
              onClick={() => setActiveCalc('tranche')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeCalc === 'tranche' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Equity Tranche Valuation
            </button>
          </div>
        </div>
      </div>

      {/* Calculator 1: Loan & EMI Simulator */}
      {activeCalc === 'loan' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">₹15 Lakh Asset Funding Loan & EMI Allocation (Slide 04)</h2>
            <p className="text-xs text-slate-500">
              Founder proposes to service corresponding loan EMI for the 30% reserved equity until funds are raised.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Loan Principal (INR)
              </label>
              <input
                type="number"
                value={loanAmount}
                step={50000}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-teal-600"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Default: ₹15,00,000 (Slide 04 proposal)</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Annual Interest Rate (% p.a.)
              </label>
              <input
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-teal-600"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Typical commercial property / MSME loan</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tenure (Years)
              </label>
              <input
                type="number"
                value={tenureYears}
                min={1}
                max={20}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-teal-600"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">{tenureYears * 12} monthly installments</span>
            </div>
          </div>

          {/* Results Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl">
              <span className="text-xs uppercase font-semibold text-teal-700 block">Total Monthly EMI</span>
              <div className="text-2xl font-black text-teal-900 mt-1">₹{Math.round(emi).toLocaleString('en-IN')}</div>
              <span className="text-xs text-slate-600 mt-1 block">Across all equity partners</span>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs uppercase font-semibold text-slate-500 block">Total Interest Payable</span>
              <div className="text-2xl font-black text-slate-900 mt-1">₹{Math.round(totalInterest).toLocaleString('en-IN')}</div>
              <span className="text-xs text-slate-500 mt-1 block">Over {tenureYears} years</span>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs uppercase font-semibold text-slate-500 block">Total Outflow (P + I)</span>
              <div className="text-2xl font-black text-slate-900 mt-1">₹{Math.round(totalLoanRepayment).toLocaleString('en-IN')}</div>
              <span className="text-xs text-slate-500 mt-1 block">Total cash committed</span>
            </div>
          </div>

          {/* Partner Share Breakdown */}
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3">
            <h3 className="font-bold text-slate-900 text-sm">Monthly EMI Responsibility Breakdown</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block">Daniel (40% Own Share)</span>
                <span className="text-slate-500 block text-[11px]">₹8L exposure base</span>
                <span className="text-base font-bold text-teal-700 mt-1 block">₹{Math.round(danielEmi).toLocaleString('en-IN')} / mo</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block">Vignesh (20% Share)</span>
                <span className="text-slate-500 block text-[11px]">₹5L exposure base</span>
                <span className="text-base font-bold text-teal-700 mt-1 block">₹{Math.round(vigneshEmi).toLocaleString('en-IN')} / mo</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block">Sedupathi (10% Share)</span>
                <span className="text-slate-500 block text-[11px]">₹2.5L exposure base</span>
                <span className="text-base font-bold text-teal-700 mt-1 block">₹{Math.round(sedupathiEmi).toLocaleString('en-IN')} / mo</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-900 block">Founder 30% Reserve Buffer</span>
                <span className="text-slate-500 block text-[11px]">Until equity tranches raise</span>
                <span className="text-base font-bold text-amber-700 mt-1 block">₹{Math.round(futureReservedEmi).toLocaleString('en-IN')} / mo</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Calculator 2: Airbnb vs Long Term */}
      {activeCalc === 'airbnb' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Short-Term Airbnb vs Long-Term Residential Rental Yield</h2>
            <p className="text-xs text-slate-500">
              Demonstrates the value proposition for NRI owners choosing our full-service short-stay management.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Property Valuation / Price (INR)
              </label>
              <input
                type="number"
                step={500000}
                value={propertyPurchasePrice}
                onChange={(e) => setPropertyPurchasePrice(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-teal-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Average Nightly Tariff (INR)
              </label>
              <input
                type="number"
                step={200}
                value={nightlyRate}
                onChange={(e) => setNightlyRate(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-teal-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Monthly Occupancy Rate (%)
              </label>
              <input
                type="number"
                min={10}
                max={100}
                value={occupancyPercent}
                onChange={(e) => setOccupancyPercent(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-teal-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Platform Commission Fee (%)
              </label>
              <input
                type="number"
                min={5}
                max={30}
                value={commissionPercent}
                onChange={(e) => setCommissionPercent(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-teal-600"
              />
            </div>
          </div>

          {/* Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            {/* Airbnb Option */}
            <div className="p-5 rounded-xl border-2 border-teal-600 bg-teal-50/30 space-y-3">
              <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-teal-600 text-white uppercase tracking-wider">
                Option A: NRI Short-Stay Homestay (Airbnb)
              </span>
              <div className="space-y-1.5 text-xs text-slate-700 pt-2">
                <div className="flex justify-between">
                  <span>Booked Nights / Month:</span>
                  <span className="font-bold">{bookedNights} nights ({occupancyPercent}%)</span>
                </div>
                <div className="flex justify-between">
                  <span>Gross Monthly Booking Revenue:</span>
                  <span className="font-bold text-slate-900">₹{airbnbGrossMonthly.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-teal-800">
                  <span>Platform Commission ({commissionPercent}%):</span>
                  <span className="font-semibold">- ₹{Math.round(airbnbPlatformCommissionMonthly).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-teal-200 text-sm">
                  <span className="font-bold text-slate-900">Net Monthly Remittance to NRI:</span>
                  <span className="font-black text-teal-700">₹{Math.round(airbnbOwnerNetMonthly).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Gross Rental Yield p.a.:</span>
                  <span className="font-bold text-slate-900">{airbnbGrossYield}%</span>
                </div>
              </div>
            </div>

            {/* Standard Long Term Lease */}
            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
              <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-slate-200 text-slate-700 uppercase tracking-wider">
                Option B: Standard Long-Term Lease
              </span>
              <div className="space-y-1.5 text-xs text-slate-700 pt-2">
                <div className="flex justify-between items-center">
                  <span>Fixed Monthly Rent:</span>
                  <input
                    type="number"
                    step={1000}
                    value={longTermMonthlyRent}
                    onChange={(e) => setLongTermMonthlyRent(Number(e.target.value))}
                    className="w-28 px-2 py-1 border border-slate-300 rounded text-right font-bold"
                  />
                </div>
                <div className="flex justify-between">
                  <span>Tenant Agreement Cycle:</span>
                  <span className="font-bold">11 Months Standard</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Standard 8% Management Fee:</span>
                  <span className="font-semibold">- ₹{(longTermMonthlyRent * 0.08).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-sm">
                  <span className="font-bold text-slate-900">Net Monthly Remittance to NRI:</span>
                  <span className="font-black text-slate-900">₹{Math.round(longTermMonthlyRent * 0.92).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Gross Rental Yield p.a.:</span>
                  <span className="font-bold text-slate-900">{longTermGrossYield}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Calculator 3: Equity Tranche Valuation */}
      {activeCalc === 'tranche' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Equity Tranche Valuation & Dilution Simulator (Slide 07)</h2>
            <p className="text-xs text-slate-500">
              Calculate investment amounts and post-money valuations across the three progressive 10% tranches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Tranche Level
              </label>
              <select
                value={trancheLevel}
                onChange={(e) => setTrancheLevel(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-teal-600"
              >
                <option value={1}>Level 1: ₹50,000 per 1% (₹5 Lakh for 10%) - Implied ₹50L Valuation</option>
                <option value={2}>Level 2: ₹1,00,000 per 1% (₹10 Lakh for 10%) - Implied ₹1 Cr Valuation</option>
                <option value={3}>Level 3: ₹2,00,000 per 1% (₹20 Lakh for 10%) - Implied ₹2 Cr Valuation</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Equity Stake Sought (%)
              </label>
              <input
                type="number"
                min={0.5}
                max={10}
                step={0.5}
                value={equitySought}
                onChange={(e) => setEquitySought(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-teal-600"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Up to 10% per individual tranche level</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl">
              <span className="text-xs uppercase font-semibold text-teal-700 block">Investment Required</span>
              <div className="text-2xl font-black text-teal-900 mt-1">₹{capitalToInvest.toLocaleString('en-IN')}</div>
              <span className="text-xs text-slate-600 mt-1 block">For {equitySought}% equity at Level {trancheLevel}</span>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs uppercase font-semibold text-slate-500 block">Implied 100% Valuation</span>
              <div className="text-2xl font-black text-slate-900 mt-1">₹{(impliedValuation / 100000).toFixed(0)} Lakh</div>
              <span className="text-xs text-slate-500 mt-1 block">Post-round platform value</span>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs uppercase font-semibold text-slate-500 block">Valuation Multiple vs Seed</span>
              <div className="text-2xl font-black text-slate-900 mt-1">
                {(impliedValuation / 2000000).toFixed(1)}x
              </div>
              <span className="text-xs text-slate-500 mt-1 block">Compared to ₹20L initial valuation</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
