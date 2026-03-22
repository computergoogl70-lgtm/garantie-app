import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const WarrantyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [warranty, setWarranty] = useState(null);

  useEffect(() => {
    const fetchWarranty = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/warranties/${id}`);
        setWarranty(response.data);
      } catch (error) {
        console.error('Error fetching warranty:', error);
      }
    };
    fetchWarranty();
  }, [id]);

  if (!warranty) return <div className="content">Chargement...</div>;

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    return `${d.getDate()}/${months[d.getMonth()]}/${d.getFullYear()}`;
  };

  return (
    <div className="warranty-details-container">
      {/* Action Buttons (Hidden during print) */}
      <div className="no-print" style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <button className="btn" onClick={() => navigate(-1)} style={{ marginRight: '1rem', backgroundColor: '#6c757d' }}>Retour</button>
        <button className="btn" onClick={handlePrint}>Imprimer la Garantie</button>
      </div>

      {/* Printable Area */}
      <div className="print-page">
        {/* Corner Crop Marks */}
        <div className="crop-top-left"></div>
        <div className="crop-top-right"></div>
        <div className="crop-bottom-left"></div>
        <div className="crop-bottom-right"></div>

        {/* Header */}
        <div className="print-header">
          <h1 className="company-title">TCHRI ELECTRO</h1>
          <h2 className="company-subtitle">MHAMID 9 souraya</h2>
          <p className="warranty-meta">N° de Garantie: {warranty.warranty_number}</p>
          <p className="warranty-meta">Date de la commande {formatDate(warranty.order_date)}</p>
        </div>

        {/* Information Client */}
        <div className="section">
          <h3 className="section-title">Information Client</h3>
          <div className="info-grid">
            <div className="info-row">
              <span className="info-label"><span className="underline">Nom et Prenom.</span></span>
              <span className="info-value dashed-bottom">{warranty.client_name}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Ville :</span>
              <span className="info-value dashed-bottom">{warranty.city}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Adresse :</span>
              <span className="info-value dashed-bottom">{warranty.address}</span>
            </div>
            <div className="info-row">
              <span className="info-label">NUM TEL</span>
              <span className="info-value dashed-bottom">{warranty.phone}</span>
            </div>
          </div>
        </div>

        {/* Information Produit */}
        <div className="section" style={{ marginTop: '2.5rem' }}>
          <h3 className="section-title">Information Produit</h3>
          <div className="info-grid">
            <div className="info-row">
              <span className="info-label">Produit :</span>
              <span className="info-value dashed-bottom-center">{warranty.product_name}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Reference :</span>
              <span className="info-value dashed-bottom-center">{warranty.reference}</span>
            </div>
            <div className="info-row">
              <span className="info-label">La MARQUE</span>
              <span className="info-value dashed-bottom-center">{warranty.brand}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Paid Price :</span>
              <span className="info-value dashed-bottom-center">{Number(warranty.price).toFixed(2)} DH</span>
            </div>
            <div className="info-row">
              <span className="info-label">Avance :</span>
              <span className="info-value dashed-bottom-center">{Number(warranty.avance).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className="total-section">
          <div className="heavy-line"></div>
          <h3 className="total-text">TOTAL : {Number(warranty.total).toFixed(2)}DH</h3>
          <div className="thin-line"></div>
        </div>

        {/* Cut Line */}
        <div className="cut-line-container">
          <span className="scissor-icon">✂</span>
          <div className="cut-dashed-line"></div>
        </div>

        {/* Formulaire de retour */}
        <div className="return-footer">
          <h4 className="return-title">Formulaire de retoure | نموذج ارجاع المنتج</h4>
          
          <p className="return-text-ar">
            هدا الضمان لا يتضمن كسر المنتج او دخول الماء الى المنتج او احتراق الجهاز او فتح المنتج
          </p>
          <p className="return-text-fr">
            Cette garantie n'inclut pas la casse du produit, l'entrée d'eau dans le produit, la combustion de l'appareil ou l'ouverture du produit. Le produit ne peut être retourné que pour des raisons telles qu'un défaut du produit, un problème ou une erreur.
          </p>

          <div className="footer-conditions" dir="rtl">
            <p>بند 1 لايمكن ارجاع المنتوج او استبداله .*</p>
            <p>بند 2 يجب المحافظة على هذه الورقة و علبة المنتج للاستفاد من الضمان .*</p>
            <p className="phone-numbers">للتواصل معنا <span dir="ltr">0673323936 /0619867459</span></p>
          </div>

          <div className="badge-container">
            <div className="warranty-badge">
              <span className="badge-top">12 MOIS</span>
              <span className="badge-middle">GARANTIE</span>
              <span className="badge-bottom">12 MOIS</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .warranty-details-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 2rem;
          background: #f4f7f6;
          min-height: 100vh;
        }

        .print-page {
          background: white;
          width: 210mm; /* A4 width */
          height: 297mm; /* A4 height */
          padding: 20mm;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          position: relative;
          color: black;
          font-family: Arial, sans-serif;
          box-sizing: border-box;
        }

        /* Crop Marks */
        .crop-top-left, .crop-top-right, .crop-bottom-left, .crop-bottom-right {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 1px solid #999;
        }
        .crop-top-left { top: 10mm; left: 10mm; border-right: none; border-bottom: none; }
        .crop-top-right { top: 10mm; right: 10mm; border-left: none; border-bottom: none; }
        .crop-bottom-left { bottom: 10mm; left: 10mm; border-right: none; border-top: none; }
        .crop-bottom-right { bottom: 10mm; right: 10mm; border-left: none; border-top: none; }

        .print-header {
          text-align: center;
          margin-bottom: 2rem;
          margin-top: 1rem;
        }

        .company-title {
          color: #003366;
          font-size: 24px;
          margin: 0;
          font-weight: bold;
          letter-spacing: 1px;
        }

        .company-subtitle {
          font-size: 14px;
          margin: 5px 0 10px 0;
          font-weight: bold;
        }

        .warranty-meta {
          font-size: 12px;
          margin: 2px 0;
          color: #333;
        }

        .section {
          margin-top: 10px;
        }

        .section-title {
          text-align: center;
          font-size: 18px;
          margin-bottom: 1.5rem;
          color: #004d99;
          font-weight: normal;
        }

        .info-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 0 30px;
        }

        .info-row {
          display: flex;
          align-items: flex-end;
          font-size: 14px;
        }

        .info-label {
          width: 140px;
          flex-shrink: 0;
          font-weight: bold;
        }
        
        .underline {
          text-decoration: underline;
          text-decoration-color: red;
          text-decoration-thickness: 2px;
        }

        .info-value {
          flex-grow: 1;
          display: inline-block;
        }

        .dashed-bottom {
          border-bottom: 1.5px dashed #333;
          padding-left: 20px;
          height: 1.2em;
        }
        
        .dashed-bottom-center {
          border-bottom: 1.5px dashed #333;
          text-align: left;
          padding-left: 40px; /* To mimic the dots starting before the text */
          position: relative;
          height: 1.2em;
        }
        
        /* Simulating the dash lines before text for products */
        .dashed-bottom-center::before {
           content: '.............';
           position: absolute;
           left: 0;
           color: transparent;
           text-decoration: underline;
           text-decoration-style: dashed;
           text-decoration-color: #333;
        }

        .total-section {
          margin-top: 3rem;
          padding: 0 30px;
        }

        .heavy-line {
          border-top: 3px solid #333;
          margin-bottom: 20px;
        }

        .total-text {
          text-align: center;
          font-size: 16px;
          letter-spacing: 1px;
          margin: 0;
        }

        .thin-line {
          border-top: 1px solid #333;
          margin-top: 20px;
        }

        .cut-line-container {
          display: flex;
          align-items: center;
          margin-top: 3rem;
          padding: 0 10px;
        }

        .scissor-icon {
          font-size: 20px;
          margin-right: 10px;
        }

        .cut-dashed-line {
          flex-grow: 1;
          border-top: 1.5px dashed #666;
        }

        .return-footer {
          margin-top: 1.5rem;
          text-align: center;
          position: relative;
        }

        .return-title {
          font-size: 13px;
          color: #004d99;
          margin-bottom: 1rem;
          font-weight: normal;
        }

        .return-text-ar {
          font-size: 11px;
          direction: rtl;
          margin: 5px 0;
        }

        .return-text-fr {
          font-size: 10px;
          color: #555;
          margin: 5px 40px;
          line-height: 1.4;
        }

        .footer-conditions {
          margin-top: 1.5rem;
          font-size: 11px;
          font-weight: bold;
          text-align: right;
          padding-right: 80px;
        }

        .footer-conditions p {
          margin: 4px 0;
        }

        .phone-numbers {
          margin-top: 8px !important;
        }

        .badge-container {
          position: absolute;
          left: 40px;
          bottom: 0px;
        }

        .warranty-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          border: 2px solid #004d99;
          color: #004d99;
          font-size: 8px;
          font-weight: bold;
          transform: rotate(-15deg);
        }

        .badge-middle {
          background-color: #004d99;
          color: white;
          width: 100%;
          padding: 2px 0;
          font-size: 10px;
          margin: 2px 0;
        }

        @media print {
          @page {
            size: A4;
            margin: 0;
          }

          body {
            margin: 0;
            padding: 0;
            background: white !important;
          }

          .warranty-details-container {
            padding: 0;
            background: none;
            min-height: auto;
            position: absolute;
            left: 0;
            top: 0;
          }

          .no-print {
            display: none !important;
          }

          .print-page {
            box-shadow: none;
            border: none;
            width: 210mm;
            height: 297mm;
            padding: 20mm;
            page-break-after: always;
          }
        }
      `}</style>
    </div>
  );
};

export default WarrantyDetails;
