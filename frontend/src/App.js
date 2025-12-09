import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import './styles/App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Retail Sales Management System</h1>
        <p>Advanced search, filtering, sorting and pagination</p>
      </header>
      <main>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
