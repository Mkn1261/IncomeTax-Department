import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import HomePage from '../Sections/HomePage';
import PANServices from '../Sections/PANServices';
import FileReturn from '../Sections/FileReturn';
import TaxCalculator from '../Sections/TaxCalculator';
import TaxSlabs from '../Sections/TaxSlabs';
import Payments from '../Sections/Payments';
import Profile from '../Sections/Profile';
import Help from '../Sections/Help';

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage onNavigate={setActiveSection} />;
      case 'pan':
        return <PANServices />;
      case 'file-return':
        return <FileReturn />;
      case 'tax-calculator':
        return <TaxCalculator />;
      case 'tax-slabs':
        return <TaxSlabs />;
      case 'payments':
        return <Payments />;
      case 'profile':
        return <Profile />;
      case 'help':
        return <Help />;
      default:
        return <HomePage onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        <main className="flex-1 p-8">{renderSection()}</main>
      </div>
    </div>
  );
}
