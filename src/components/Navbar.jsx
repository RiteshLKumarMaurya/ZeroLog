import React, { useState, useEffect } from 'react';
import '../styles/Navbar.css';
import { Search, Bell, User, Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const isDark = savedTheme === 'dark';
    setIsDarkMode(isDark);
    applyTheme(isDark);
  }, []);

  const applyTheme = (isDark) => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };

  const handleThemeToggle = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    applyTheme(newMode);
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      
      <div className="navbar-left">
        <h1 className="navbar-title">Dashboard</h1>
        <p className="navbar-subtitle">
          Welcome back, manage your trading overview.
        </p>
      </div>

      {/* SEARCH */}
      <div className="navbar-search">
        <div className="search-container">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search strategies, data or AI..."
            className="search-input"
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        {/* THEME TOGGLE */}
        <button
          className="theme-toggle"
          onClick={handleThemeToggle}
          title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* NOTIFICATIONS */}
        <div className="notification-container">
          <button
            className="notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            <span className="notification-badge">3</span>
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <div className="dropdown-item">Market Alert: NIFTY up 2.5%</div>
              <div className="dropdown-item">
                Strategy Update: Options strategy deployed
              </div>
              <div className="dropdown-item">
                AI Insight: Overweight IT sector
              </div>
              <div className="dropdown-footer">View all notifications</div>
            </div>
          )}
        </div>

        {/* PROFILE */}
        <div className="profile-container">
          <button
            className="profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            <User size={20} />
          </button>

          {showProfile && (
            <div className="profile-dropdown">
              <div className="dropdown-header">John Trader</div>
              <div className="dropdown-item">Account Settings</div>
              <div className="dropdown-item">Preferences</div>
              <div className="dropdown-item">Help & Support</div>
              <div className="dropdown-footer">Sign out</div>
            </div>
          )}
        </div>

        {/* AI BUTTON */}
        <button className="copilot-btn">
          ✨ Ask AI Copilot
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
