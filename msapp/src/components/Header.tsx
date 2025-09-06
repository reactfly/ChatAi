import React from 'react';
import { Menu, User } from 'lucide-react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <button className="menu-btn">
          <Menu size={24} />
        </button>
        <div className="greeting">
          <h1>Hello, Daisy!</h1>
          <p className="subtitle">Have a nice day!</p>
        </div>
        <button className="profile-btn">
          <User size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;