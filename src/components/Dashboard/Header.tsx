import { Building2, LogOut, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function Header() {
  const { signOut } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Building2 className="w-10 h-10 text-blue-600 mr-3" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">Income Tax e-Filing Portal</h1>
              <p className="text-xs text-gray-600">Government of India</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="flex items-center text-gray-700 hover:text-gray-900">
              <User className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">My Profile</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center text-red-600 hover:text-red-700"
            >
              <LogOut className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
