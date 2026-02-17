import React, { useState, useEffect } from "react";
import "./TopHeader.css";
import SettingsModal from '../SettingsModal/SettingsModal';

import {
  FaInfoCircle,
  FaQuestionCircle,
  FaCog,
  FaDraftingCompass,
  FaRuler,
  FaMapMarkerAlt,
  FaSearch,
  FaFileAlt,
  FaMobileAlt,
  FaGamepad,
  FaImages,
  FaComments,
  FaUser,
  FaBell,
  FaMoon,
  FaGlobe,
  FaSignOutAlt
} from "react-icons/fa";

const TopHeader = () => {
  const [showSettings, setShowSettings] = useState(false);

  // RIGHT SIDE STATES
  const [darkMode, setDarkMode] = useState(false);
  const [hybridMode, setHybridMode] = useState(false);
  const [notifications, setNotifications] = useState([
    "New message from John",
    "Vehicle 23 battery low",
    "System update available"
  ]);

  // Apply dark mode to entire body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const toggleHybrid = () => {
    setHybridMode(prev => !prev);
  };

  const showNotifications = () => {
    if(notifications.length === 0){
      alert("No new notifications");
    } else {
      alert(notifications.join("\n"));
    }
  };

  const handleButtonClick = (buttonName) => {
    console.log(`${buttonName} clicked`);
  };

  const handleLogout = () => {
    // You can replace this with real logout logic
    alert("Logged out successfully!");
    console.log("User logged out");
    // Optionally redirect: window.location.href = "/login";
  };

  return (
    <>
      <header className="top-header">

        {/* LEFT SECTION */}
        <div className="header-left-section">
          {/* Logo */}
          <div className="brand-logo">
            <FaMapMarkerAlt className="logo-icon" />
            <span className="brand-name">
              <span className="brand-alpha">ALPHA</span>
              <span className="brand-traccia">TRACCIA</span>
            </span>
          </div>

          {/* NAVIGATION */}
          <nav className="header-navigation">
            <button className="nav-button" onClick={() => handleButtonClick('About')}>
              <FaInfoCircle className="nav-icon"/>
              <span className="nav-text">ABOUT</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('Help')}>
              <FaQuestionCircle className="nav-icon"/>
              <span className="nav-text">HELP</span>
            </button>
            <button className="nav-button" onClick={() => setShowSettings(true)}>
              <FaCog className="nav-icon"/>
              <span className="nav-text">SETUP</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('Fit')}>
              <FaDraftingCompass className="nav-icon"/>
              <span className="nav-text">FIT</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('Ruler')}>
              <FaRuler className="nav-icon"/>
              <span className="nav-text">RULER</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('Point')}>
              <FaMapMarkerAlt className="nav-icon"/>
              <span className="nav-text">POINT</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('Search')}>
              <FaSearch className="nav-icon"/>
              <span className="nav-text">SEARCH</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('Reports')}>
              <FaFileAlt className="nav-icon"/>
              <span className="nav-text">REPORTS</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('NRID')}>
              <FaMobileAlt className="nav-icon"/>
              <span className="nav-text">NRID</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('Control')}>
              <FaGamepad className="nav-icon"/>
              <span className="nav-text">CONTROL</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('Images')}>
              <FaImages className="nav-icon"/>
              <span className="nav-text">IMAGES</span>
            </button>
            <button className="nav-button" onClick={() => handleButtonClick('Chat')}>
              <FaComments className="nav-icon"/>
              <span className="nav-text">CHAT</span>
            </button>
          </nav>
        </div>

        {/* RIGHT SECTION */}
        <div className="header-right-section">

          {/* Hybrid */}
          <button 
            className={`header-icon-btn ${hybridMode ? 'active' : ''}`} 
            onClick={toggleHybrid} 
            type="button"
          >
            <FaGlobe /> HYBRID
          </button>

          {/* Dark Mode */}
          <button 
            className="header-icon-btn" 
            onClick={toggleDarkMode} 
            type="button"
          >
            <FaMoon />
          </button>

          {/* Notifications */}
          <button 
            className="header-icon-btn notification-btn" 
            onClick={showNotifications} 
            type="button"
          >
            <FaBell />
            {notifications.length > 0 && (
              <span className="notification-badge">{notifications.length}</span>
            )}
          </button>

          {/* Language */}
          <button 
            className="header-icon-btn" 
            onClick={() => handleButtonClick('Language')} 
            type="button"
          >
            EN
          </button>

          {/* User */}
          <div className="user-profile" onClick={() => handleButtonClick('Profile')}>
            <FaUser className="user-icon"/>
            <span className="user-email">demo@myemail.com</span>
          </div>

          {/* Logout */}
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>

        </div>

      </header>

      {/* Settings Modal */}
      <SettingsModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
      />
    </>
  );
};

export default TopHeader;
