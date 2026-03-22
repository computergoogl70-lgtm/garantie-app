import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateWarranty = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    client_name: '',
    city: '',
    address: '',
    phone: '',
    product_name: '',
    reference: '',
    brand: '',
    price: '',
    avance: '0',
    duration_months: '12',
    order_date: new Date().toISOString().split('T')[0]
  });

  const generateRandomNumber = (length) => {
    let result = '';
    const characters = '0123456789';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Generate unique numbers just before saving
    const warranty_number = `${generateRandomNumber(13)}/${formData.duration_months}MOIS`;
    const receipt_number = `REC-${generateRandomNumber(8)}`;

    const dataToSubmit = {
      ...formData,
      warranty_number,
      receipt_number
    };

    try {
      const response = await axios.post('http://localhost:5000/api/warranties', dataToSubmit);
      if (response.data.success) {
        alert('Garantie créée avec succès!');
        navigate(`/warranty/${response.data.id}`);
      }
    } catch (error) {
      console.error('Error creating warranty:', error);
      alert('Erreur lors de la création de la garantie.');
    }
  };

  return (
    <div className="card">
      <h2>Créer une Nouvelle Garantie</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        
        <div className="form-group">
          <label>Nom et Prénom</label>
          <input type="text" name="client_name" value={formData.client_name} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Ville</label>
          <input type="text" name="city" value={formData.city} onChange={handleChange} required />
        </div>

        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label>Adresse</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Numéro de Téléphone</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Produit</label>
          <input type="text" name="product_name" value={formData.product_name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Référence</label>
          <input type="text" name="reference" value={formData.reference} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>La Marque</label>
          <input type="text" name="brand" value={formData.brand} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Prix Payé (Paid Price)</label>
          <input type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Avance</label>
          <input type="number" step="0.01" name="avance" value={formData.avance} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Durée de Garantie (Mois)</label>
          <input type="number" name="duration_months" value={formData.duration_months} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Date de la Commande</label>
          <input type="date" name="order_date" value={formData.order_date} onChange={handleChange} required />
        </div>

        <div className="form-group" style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
          <button type="submit" className="btn" style={{ width: '100%' }}>Enregistrer et Générer</button>
        </div>
      </form>
    </div>
  );
};

export default CreateWarranty;
