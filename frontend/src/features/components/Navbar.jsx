import "../style/Navbar.scss";
import React, { useState } from 'react';
// 1. React Router se Link aur useNavigate import karein
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [activeTab, setActiveTab] = useState('home');
  const navigate = useNavigate(); // 2. Initialize navigate hook

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      path: '/home',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>,
      activeIcon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 23h-6.001a1 1 0 0 1-1-1v-5.645a2.001 2.001 0 0 0-4 0V22a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V11a1 1 0 0 1 .342-.754l10-8.5a1.001 1.001 0 0 1 1.316 0l10 8.5a1 1 0 0 1 .342.754v11a1 1 0 0 1-1 1Z"></path></svg>
    },
    {
      id: 'search',
      label: 'Search',
      path: '/search',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>,
      activeIcon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
    },
    {
      id: 'create',
      label: 'Create',
      path: '/post',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" ry="5"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>,
      activeIcon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>
    },
    {
      id: 'messages',
      label: 'Messages',
      path: '/messages',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>,
      activeIcon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
    }
  ];

  const handleNavigation = (e, item) => {
    e.preventDefault(); // Prevent page refresh
    setActiveTab(item.id);
    navigate(item.path); // 3. Programmatically navigate to the path
  };

  return (
    <nav className="nav-container">
      <div className="nav-logo">
        <span className="logo-short">IG</span>
        <span className="logo-full">Instagram</span>
      </div>

      <ul className="nav-links">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <li key={item.id} className="nav-item-wrapper">
              {/* 4. 'a' tag ki jagah Link component use karein */}
              <Link 
                to={item.path} 
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={(e) => handleNavigation(e, item)}
              >
                <span className="nav-icon">
                  {isActive ? item.activeIcon : item.icon}
                </span>
                <span className="label">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;