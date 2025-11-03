import { useState } from 'react';
import { Calculator } from 'lucide-react';

export default function TaxCalculator() {
  const [income, setIncome] = useState('');
  const [regime, setRegime] = useState<'new' | 'old'>('new');
  const [deductions, setDeductions] = useState({
    section80C: '',
    section80D: '',
    hra: '',
    homeLoanInterest: '',
  });
  const [showResult, setShowResult] = useState(false);

  const calculateNewRegimeTax = (grossIncome: number): number => {
    if (grossIncome <= 300000) return 0;
    if (grossIncome <= 700000) return (grossIncome - 300000) * 0.05;
    if (grossIncome <= 1000000) return 20000 + (grossIncome - 700000) * 0.1;
    if (grossIncome <= 1200000) return 50000 + (grossIncome - 1000000) * 0.15;
    if (grossIncome <= 1500000) return 80000 + (grossIncome - 1200000) * 0.2;
    return 140000 + (grossIncome - 1500000) * 0.3;
  };

  const calculateOldRegimeTax = (taxableIncome: number): number => {
    if (taxableIncome <= 250000) return 0;
    if (taxableIncome <= 500000) return (taxableIncome - 250000) * 0.05;
    if (taxableIncome <= 1000000) return 12500 + (taxableIncome - 500000) * 0.2;
    return 112500 + (taxableIncome - 1000000) * 0.3;
  };

  const handleCalculate = () => {
    setShowResult(true);
  };

  const grossIncome = parseFloat(income) || 0;
  const totalDeductions =
    (parseFloat(deductions.section80C) || 0) +
    (parseFloat(deductions.section80D) || 0) +
    (parseFloat(deductions.hra) || 0) +
    (parseFloat(deductions.homeLoanInterest) || 0);

  const standardDeduction = 50000;

  let taxAmount = 0;
  let taxableIncome = 0;

  if (regime === 'new') {
    taxableIncome = Math.max(0, grossIncome - standardDeduction);
    taxAmount = calculateNewRegimeTax(taxableIncome);
  } else {
    taxableIncome = Math.max(0, grossIncome - standardDeduction - totalDeductions);
    taxAmount = calculateOldRegimeTax(taxableIncome);
  }

  const cess = taxAmount * 0.04;
  const totalTax = taxAmount + cess;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-6">
          <Calculator className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-2xl font-bold text-gray-900">Income Tax Calculator</h1>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Annual Gross Income
            </label>
            <input
              type="number"
              value={income}
              onChange={(e) => {
                setIncome(e.target.value);
                setShowResult(false);
              }}
              placeholder="Enter your annual income"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Tax Regime</label>
            <div className="inline-flex rounded-lg border border-gray-200 p-1">
              <button
                onClick={() => {
                  setRegime('new');
                  setShowResult(false);
                }}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  regime === 'new' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                New Regime
              </button>
              <button
                onClick={() => {
                  setRegime('old');
                  setShowResult(false);
                }}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  regime === 'old' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Old Regime
              </button>
            </div>
          </div>

          {regime === 'old' && (
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <h3 className="font-semibold text-gray-900">Deductions (Old Regime Only)</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Section 80C (Max ₹1,50,000)
                  </label>
                  <input
                    type="number"
                    value={deductions.section80C}
                    onChange={(e) => {
                      setDeductions({ ...deductions, section80C: e.target.value });
                      setShowResult(false);
                    }}
                    placeholder="PPF, ELSS, LIC, etc."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Section 80D (Health Insurance)
                  </label>
                  <input
                    type="number"
                    value={deductions.section80D}
                    onChange={(e) => {
                      setDeductions({ ...deductions, section80D: e.target.value });
                      setShowResult(false);
                    }}
                    placeholder="Health insurance premium"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    HRA (House Rent Allowance)
                  </label>
                  <input
                    type="number"
                    value={deductions.hra}
                    onChange={(e) => {
                      setDeductions({ ...deductions, hra: e.target.value });
                      setShowResult(false);
                    }}
                    placeholder="HRA exemption"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Home Loan Interest
                  </label>
                  <input
                    type="number"
                    value={deductions.homeLoanInterest}
                    onChange={(e) => {
                      setDeductions({ ...deductions, homeLoanInterest: e.target.value });
                      setShowResult(false);
                    }}
                    placeholder="Interest on home loan"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleCalculate}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            Calculate Tax
          </button>

          {showResult && grossIncome > 0 && (
            <div className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-lg p-6 space-y-4">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Tax Calculation Summary</h3>

              <div className="space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-700">Gross Annual Income</span>
                  <span className="font-semibold text-gray-900">
                    ₹{grossIncome.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-700">Standard Deduction</span>
                  <span className="font-semibold text-green-600">
                    - ₹{standardDeduction.toLocaleString('en-IN')}
                  </span>
                </div>

                {regime === 'old' && totalDeductions > 0 && (
                  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <span className="text-gray-700">Total Deductions (80C, 80D, etc.)</span>
                    <span className="font-semibold text-green-600">
                      - ₹{totalDeductions.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-700 font-medium">Taxable Income</span>
                  <span className="font-semibold text-gray-900">
                    ₹{taxableIncome.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-700">Income Tax</span>
                  <span className="font-semibold text-gray-900">
                    ₹{taxAmount.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-700">Health & Education Cess (4%)</span>
                  <span className="font-semibold text-gray-900">
                    ₹{cess.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between items-center pt-2 bg-blue-100 -mx-6 px-6 py-4 rounded-lg">
                  <span className="text-lg font-bold text-gray-900">Total Tax Payable</span>
                  <span className="text-2xl font-bold text-blue-600">
                    ₹{totalTax.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Monthly Tax (approx.)</span>
                  <span className="font-semibold text-gray-900">
                    ₹{(totalTax / 12).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>

              <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Note:</strong> This is an approximate calculation. Actual tax liability may
                  vary based on various factors and applicable surcharges.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
