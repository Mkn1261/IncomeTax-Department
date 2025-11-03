import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { FileText, CheckCircle, Clock } from 'lucide-react';
import type { TaxReturn } from '../../lib/supabase';

export default function FileReturn() {
  const [showForm, setShowForm] = useState(false);
  const [returns, setReturns] = useState<TaxReturn[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    panNumber: '',
    assessmentYear: '2024-25',
    returnType: 'ITR1',
    totalIncome: '',
    taxPaid: '',
  });

  useEffect(() => {
    loadReturns();
  }, []);

  const loadReturns = async () => {
    try {
      const { data, error } = await supabase
        .from('tax_returns')
        .select('*')
        .order('filed_at', { ascending: false });

      if (error) throw error;
      setReturns(data || []);
    } catch (err) {
      console.error('Error loading returns:', err);
    }
  };

  const calculateTax = (income: number): number => {
    if (income <= 300000) return 0;
    if (income <= 700000) return (income - 300000) * 0.05;
    if (income <= 1000000) return 20000 + (income - 700000) * 0.1;
    if (income <= 1200000) return 50000 + (income - 1000000) * 0.15;
    if (income <= 1500000) return 80000 + (income - 1200000) * 0.2;
    return 140000 + (income - 1500000) * 0.3;
  };

  const generateAcknowledgement = () => {
    const date = new Date();
    const year = date.getFullYear();
    const random = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    return `${year}${random}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const income = parseFloat(formData.totalIncome);
      const taxPaid = parseFloat(formData.taxPaid);
      const taxPayable = calculateTax(income);
      const refund = Math.max(0, taxPaid - taxPayable);

      const { error: insertError } = await supabase.from('tax_returns').insert([
        {
          user_id: user?.id,
          pan_number: formData.panNumber,
          assessment_year: formData.assessmentYear,
          return_type: formData.returnType,
          total_income: income,
          tax_payable: taxPayable,
          tax_paid: taxPaid,
          refund_amount: refund,
          status: 'filed',
          acknowledgement_number: generateAcknowledgement(),
        },
      ]);

      if (insertError) throw insertError;

      setSuccess('Tax return filed successfully!');
      setShowForm(false);
      setFormData({
        panNumber: '',
        assessmentYear: '2024-25',
        returnType: 'ITR1',
        totalIncome: '',
        taxPaid: '',
      });
      loadReturns();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to file return');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <FileText className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">File Income Tax Return</h1>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              File New Return
            </button>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        {showForm ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
                <input
                  type="text"
                  value={formData.panNumber}
                  onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
                  required
                  pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                  placeholder="ABCDE1234F"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assessment Year
                </label>
                <select
                  value={formData.assessmentYear}
                  onChange={(e) => setFormData({ ...formData, assessmentYear: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="2024-25">2024-25</option>
                  <option value="2023-24">2023-24</option>
                  <option value="2022-23">2022-23</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Return Type</label>
                <select
                  value={formData.returnType}
                  onChange={(e) => setFormData({ ...formData, returnType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="ITR1">ITR-1 (Sahaj) - For Salaried Individuals</option>
                  <option value="ITR2">ITR-2 - For Individuals and HUFs</option>
                  <option value="ITR3">ITR-3 - For Business/Profession</option>
                  <option value="ITR4">ITR-4 (Sugam) - Presumptive Income</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total Annual Income
                </label>
                <input
                  type="number"
                  value={formData.totalIncome}
                  onChange={(e) => setFormData({ ...formData, totalIncome: e.target.value })}
                  required
                  min="0"
                  placeholder="Enter total income"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tax Already Paid (TDS/Advance Tax)
                </label>
                <input
                  type="number"
                  value={formData.taxPaid}
                  onChange={(e) => setFormData({ ...formData, taxPaid: e.target.value })}
                  required
                  min="0"
                  placeholder="Enter tax paid"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {formData.totalIncome && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-900 mb-2">Tax Summary (New Regime)</p>
                <p className="text-sm text-gray-700">
                  Calculated Tax: ₹{calculateTax(parseFloat(formData.totalIncome)).toLocaleString('en-IN')}
                </p>
                {formData.taxPaid && (
                  <p className="text-sm text-gray-700">
                    {parseFloat(formData.taxPaid) >= calculateTax(parseFloat(formData.totalIncome))
                      ? `Refund Amount: ₹${(
                          parseFloat(formData.taxPaid) -
                          calculateTax(parseFloat(formData.totalIncome))
                        ).toLocaleString('en-IN')}`
                      : `Additional Tax Payable: ₹${(
                          calculateTax(parseFloat(formData.totalIncome)) -
                          parseFloat(formData.taxPaid)
                        ).toLocaleString('en-IN')}`}
                  </p>
                )}
              </div>
            )}

            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
              >
                {loading ? 'Filing...' : 'File Return'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-8 text-gray-500">
            Click "File New Return" to file your income tax return
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Filed Returns</h2>
        {returns.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No returns filed yet</p>
        ) : (
          <div className="space-y-4">
            {returns.map((returnItem) => (
              <div key={returnItem.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <p className="font-semibold text-gray-900 mr-3">
                        {returnItem.return_type} - AY {returnItem.assessment_year}
                      </p>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {returnItem.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">PAN: {returnItem.pan_number}</p>
                    {returnItem.acknowledgement_number && (
                      <p className="text-sm text-gray-600">
                        Acknowledgement: {returnItem.acknowledgement_number}
                      </p>
                    )}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                      <div>
                        <p className="text-xs text-gray-500">Total Income</p>
                        <p className="font-medium text-gray-900">
                          ₹{returnItem.total_income.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Tax Payable</p>
                        <p className="font-medium text-gray-900">
                          ₹{returnItem.tax_payable.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Tax Paid</p>
                        <p className="font-medium text-gray-900">
                          ₹{returnItem.tax_paid.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">
                          {returnItem.refund_amount > 0 ? 'Refund' : 'Balance'}
                        </p>
                        <p
                          className={`font-medium ${
                            returnItem.refund_amount > 0 ? 'text-green-600' : 'text-red-600'
                          }`}
                        >
                          ₹{Math.abs(returnItem.refund_amount).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4">
                    {returnItem.verified_at ? (
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    ) : (
                      <Clock className="w-8 h-8 text-yellow-500" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
