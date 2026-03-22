import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CreateWarranty from './pages/CreateWarranty';
import SearchWarranty from './pages/SearchWarranty';
import WarrantyDetails from './pages/WarrantyDetails';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar no-print">
          <h2>Système de Garantie</h2>
          <div className="nav-links">
            <Link to="/">Dashboard</Link>
            <Link to="/create">Créer une Garantie</Link>
            <Link to="/search">Rechercher</Link>
          </div>
        </nav>
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<CreateWarranty />} />
            <Route path="/search" element={<SearchWarranty />} />
            <Route path="/warranty/:id" element={<WarrantyDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
