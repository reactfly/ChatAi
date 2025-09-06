import React from 'react';
import { Home, Calendar, FileText, Bell, User } from 'lucide-react';
import './Navigation.css';

interface NavigationProps {
  activeView: 'dashboard' | 'calendar';
  onViewChange: (view: 'dashboard' | 'calendar') => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeView, onViewChange }) => {
  return (
    <nav className="navigation">
      <button
        className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
        onClick={() => onViewChange('dashboard')}
      >
        <Home size={22} />
      </button>
      <button
        className={`nav-item ${activeView === 'calendar' ? 'active' : ''}`}
        onClick={() => onViewChange('calendar')}
      >
        <Calendar size={22} />
      </button>
      <button className="nav-item">
        <FileText size={22} />
      </button>
      <button className="nav-item">
        <Bell size={22} />
      </button>
      <button className="nav-item">
        <User size={22} />
      </button>
    </nav>
  );
};

export default Navigation;