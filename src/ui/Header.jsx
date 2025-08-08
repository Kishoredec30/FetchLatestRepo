// src/ui/Header.jsx
import React from 'react';
import { FaStar, FaCog } from 'react-icons/fa';
import '../styles/App.css';

const Header = ({ activeTab, setActiveTab }) => {
  return (
    <div className="bottom-nav">
      <button
        className={`tab-btn ${activeTab === 'trending' ? 'active' : ''}`}
        onClick={() => setActiveTab('trending')}
      >
        <FaStar className="icon" /> Trending
      </button>
      <button
        className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
        onClick={() => setActiveTab('settings')}
      >
        <FaCog className="icon" /> Settings
      </button>
    </div>
  );
};

export default Header;
