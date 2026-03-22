import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const SearchWarranty = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [warranties, setWarranties] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWarranties = async (search = '') => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/warranties?search=${search}`);
      setWarranties(response.data);
    } catch (error) {
      console.error('Error fetching warranties:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWarranties();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWarranties(searchTerm);
  };

  return (
    <div className="card" style={{ maxWidth: '1000px' }}>
      <h2>Rechercher une Garantie</h2>
      
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <input 
          type="text" 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Rechercher par nom client, produit ou date..." 
          style={{ flex: 1, padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button type="submit" className="btn">Rechercher</button>
      </form>

      {loading ? (
        <p>Chargement...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f7f6', textAlign: 'left' }}>
              <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>ID</th>
              <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>Client</th>
              <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>Produit</th>
              <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>N° Garantie</th>
              <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>Date</th>
              <th style={{ padding: '1rem', borderBottom: '2px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {warranties.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ padding: '1rem', textAlign: 'center' }}>Aucune garantie trouvée.</td>
              </tr>
            ) : (
              warranties.map((warranty) => (
                <tr key={warranty.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '1rem' }}>{warranty.id}</td>
                  <td style={{ padding: '1rem' }}>{warranty.client_name}</td>
                  <td style={{ padding: '1rem' }}>{warranty.product_name} (<small>{warranty.reference}</small>)</td>
                  <td style={{ padding: '1rem' }}>{warranty.warranty_number}</td>
                  <td style={{ padding: '1rem' }}>{new Date(warranty.order_date).toLocaleDateString()}</td>
                  <td style={{ padding: '1rem' }}>
                    <Link to={`/warranty/${warranty.id}`} className="btn" style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}>Voir / Imprimer</Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SearchWarranty;
