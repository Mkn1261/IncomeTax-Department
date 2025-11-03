import {
  Home,
  FileText,
  CreditCard,
  Calculator,
  DollarSign,
  BarChart3,
  UserCircle,
  HelpCircle,
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const menuItems = [
  { id: 'home', label: 'Dashboard', icon: Home },
  { id: 'pan', label: 'PAN Services', icon: CreditCard },
  { id: 'file-return', label: 'File Returns', icon: FileText },
  { id: 'tax-calculator', label: 'Tax Calculator', icon: Calculator },
  { id: 'tax-slabs', label: 'Tax Slabs', icon: BarChart3 },
  { id: 'payments', label: 'e-Pay Tax', icon: DollarSign },
  { id: 'profile', label: 'My Profile', icon: UserCircle },
  { id: 'help', label: 'Help & Support', icon: HelpCircle },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <aside className="w-64 bg-slate-50 border-r border-gray-200 min-h-screen">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
