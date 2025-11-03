import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { BarChart3 } from 'lucide-react';
import type { TaxSlab } from '../../lib/supabase';

export default function TaxSlabs() {
  const [taxSlabs, setTaxSlabs] = useState<TaxSlab[]>([]);
  const [selectedRegime, setSelectedRegime] = useState<'new' | 'old'>('new');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTaxSlabs();
  }, []);

  const loadTaxSlabs = async () => {
    try {
      const { data, error } = await supabase
        .from('tax_slabs')
        .select('*')
        .eq('assessment_year', '2024-25')
        .order('min_income', { ascending: true });

      if (error) throw error;
      setTaxSlabs(data || []);
    } catch (err) {
      console.error('Error loading tax slabs:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSlabs = taxSlabs.filter((slab) => slab.regime_type === selectedRegime);

  const formatCurrency = (amount: number | null) => {
    if (amount === null) return 'Above';
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-6">
          <BarChart3 className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-2xl font-bold text-gray-900">Income Tax Slabs - AY 2024-25</h1>
        </div>

        <div className="mb-6">
          <div className="inline-flex rounded-lg border border-gray-200 p-1">
            <button
              onClick={() => setSelectedRegime('new')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                selectedRegime === 'new'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              New Tax Regime
            </button>
            <button
              onClick={() => setSelectedRegime('old')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                selectedRegime === 'old'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Old Tax Regime
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Loading tax slabs...</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                      Income Range
                    </th>
                    <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                      Tax Rate
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSlabs.map((slab) => (
                    <tr key={slab.id} className="hover:bg-gray-50">
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        {formatCurrency(slab.min_income)} - {formatCurrency(slab.max_income)}
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        {slab.tax_rate}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                {selectedRegime === 'new' ? 'New Tax Regime Features' : 'Old Tax Regime Features'}
              </h3>
              {selectedRegime === 'new' ? (
                <ul className="space-y-2 text-gray-700">
                  <li>• Standard deduction of ₹50,000 available</li>
                  <li>• No other deductions or exemptions allowed</li>
                  <li>• Lower tax rates compared to old regime</li>
                  <li>• Default regime from AY 2024-25</li>
                </ul>
              ) : (
                <ul className="space-y-2 text-gray-700">
                  <li>• Various deductions available under Section 80C, 80D, etc.</li>
                  <li>• HRA exemption available</li>
                  <li>• Leave Travel Allowance (LTA) exemption</li>
                  <li>• Must opt-in to choose this regime</li>
                </ul>
              )}
            </div>

            <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <strong>Note:</strong> Surcharge and Health & Education Cess (4%) are applicable over
                and above the tax amount calculated based on income tax slabs.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
