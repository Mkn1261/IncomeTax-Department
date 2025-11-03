import { FileText, CreditCard, Calculator, DollarSign, BarChart3, CheckCircle } from 'lucide-react';

interface HomePageProps {
  onNavigate: (section: string) => void;
}

const quickLinks = [
  { id: 'pan', title: 'Apply for PAN', icon: CreditCard, color: 'bg-blue-500' },
  { id: 'file-return', title: 'File Income Tax Return', icon: FileText, color: 'bg-green-500' },
  { id: 'tax-calculator', title: 'Calculate Tax', icon: Calculator, color: 'bg-orange-500' },
  { id: 'payments', title: 'Pay Tax Online', icon: DollarSign, color: 'bg-red-500' },
  { id: 'tax-slabs', title: 'View Tax Slabs', icon: BarChart3, color: 'bg-teal-500' },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-white mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome to Income Tax e-Filing Portal</h1>
        <p className="text-blue-100">
          Manage your income tax returns, PAN applications, and tax payments all in one place
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow text-left"
            >
              <div className={`${link.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{link.title}</h3>
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Important Announcements</h2>
        <div className="space-y-3">
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
            <p className="text-gray-700">Last date for filing Income Tax Returns for AY 2024-25 is July 31, 2024</p>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
            <p className="text-gray-700">New tax regime is now the default regime from AY 2024-25</p>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
            <p className="text-gray-700">Link your Aadhaar with PAN to avoid complications</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Statistics</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Returns Filed</span>
              <span className="text-2xl font-bold text-blue-600">0</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Tax Paid</span>
              <span className="text-2xl font-bold text-green-600">₹0</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Refund Due</span>
              <span className="text-2xl font-bold text-orange-600">₹0</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Useful Links</h2>
          <ul className="space-y-2">
            <li>
              <a href="#" className="text-blue-600 hover:text-blue-700">Download ITR Forms</a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:text-blue-700">Tax Payment Guidelines</a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:text-blue-700">Check Refund Status</a>
            </li>
            <li>
              <a href="#" className="text-blue-600 hover:text-blue-700">Tax Deduction Calculator</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
