import React, { useState } from 'react';
import '../styles/Sidebar.css';
import { useResizable } from '../hooks';
import { 
  Home, 
  LayoutDashboard, 
  Brain, 
  Briefcase, 
  LineChart, 
  Settings, 
  LogOut,
  Menu,
  X,
  Zap
} from 'lucide-react';

const Sidebar = ({ onQuickroClick, onSidebarToggle }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeItem, setActiveItem] = useState('dashboard');
  const { width: sidebarWidth, startResize } = useResizable(250, 'sidebar-width');

  const handleToggle = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    if (onSidebarToggle) {
      onSidebarToggle(newState);
    }
  };

  // Update CSS variable for dynamic sidebar width
  const sidebarStyle = isOpen ? { 
    width: `${sidebarWidth}px`,
    '--sidebar-width': `${sidebarWidth}px`
  } : {
    '--sidebar-width': '80px'
  };

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'quickro', label: 'Quickro', icon: Zap },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'copilot', label: 'AI Copilot', icon: Brain },
    { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
    { id: 'strategies', label: 'Strategies', icon: LineChart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <div 
        className={`sidebar ${isOpen ? 'open' : 'closed'}`}
        style={sidebarStyle}
      >
        {/* Resize Handle */}
        {isOpen && (
          <div 
            className="sidebar-resize-handle"
            onMouseDown={startResize}
            title="Drag to resize"
          />
        )}
        
        <div className="sidebar-header">
          <div className="logo-section">
            <div className="logo-icon">Z</div>
            {isOpen && <span className="logo-text">ZeroLog</span>}
          </div>
          <button 
            className="toggle-btn"
            onClick={handleToggle}
            title={isOpen ? 'Collapse' : 'Expand'}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-item ${activeItem === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveItem(item.id);
                  if (item.id === 'quickro' && onQuickroClick) {
                    onQuickroClick();
                  }
                }}
                title={!isOpen ? item.label : ''}
              >
                <Icon size={20} />
                {isOpen && <span>{item.label}</span>}
              </a>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <a href="#logout" className="nav-item logout-item" title={!isOpen ? 'Logout' : ''}>
            <LogOut size={20} />
            {isOpen && <span>Logout</span>}
          </a>
        </div>
      </div>
      
      <button 
        className="mobile-sidebar-toggle"
        onClick={handleToggle}
      >
        <Menu size={24} />
      </button>
    </>
  );
};

export default Sidebar;
