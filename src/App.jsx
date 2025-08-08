// src/App.jsx
import React, { useState } from 'react';
import Header from './ui/Header';
import TrendingPage from './features/TrendingPage';
import './styles/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('trending');

  return (
    <div className="App">
      <h1 className="top-title">FetchLatestRepo</h1>
      {activeTab === 'trending' && <TrendingPage />}
      {activeTab === 'settings' && <p style={{ padding: '1rem' }}>Settings Page</p>}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
