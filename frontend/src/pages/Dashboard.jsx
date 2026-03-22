import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="card">
      <h1>Bienvenue au Système de Garantie</h1>
      <p>Gérez vos documents de garantie facilement.</p>
      
      <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
        <Link to="/create" className="btn">Créer une nouvelle garantie</Link>
        <Link to="/search" className="btn" style={{ backgroundColor: '#28a745' }}>Rechercher une garantie</Link>
      </div>
    </div>
  );
};

export default Dashboard;
