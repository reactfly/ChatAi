import React, { useState } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Calendar from './components/Calendar';
import Header from './components/Header';
import Navigation from './components/Navigation';

function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'calendar'>('dashboard');

  return (
    <div className="App">
      <Header />
      <div className="app-container">
        <div className="main-content">
          {activeView === 'dashboard' ? <Dashboard /> : <Calendar />}
        </div>
      </div>
      <Navigation activeView={activeView} onViewChange={setActiveView} />
    </div>
  );
}

export default App;