import React, { useState, useContext } from 'react';
import { InvoiceContext } from '../context/InvoiceContext';

const InvoiceForm = ({ setIsFormOpen }) => {
  const { addInvoice } = useContext(InvoiceContext);

  
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    street: '',
    city: '',
    postCode: '',
    country: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    
    const newInvoice = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(), // Random ID
      paymentDue: 'Pending',
      clientName: formData.clientName,
      total: 0,
      status: 'pending',
      ...formData
    };

    addInvoice(newInvoice);
    setIsFormOpen(false); 
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>New Invoice</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Client's Name</label>
            <input 
              type="text" 
              required 
              value={formData.clientName}
              onChange={(e) => setFormData({...formData, clientName: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Client's Email</label>
            <input 
              type="email" 
              required 
              value={formData.clientEmail}
              onChange={(e) => setFormData({...formData, clientEmail: e.target.value})}
            />
          </div>

          {/* Buttons */}
          <div className="form-buttons">
            <button type="button" onClick={() => setIsFormOpen(false)} className="discard-btn">
              Discard
            </button>
            <button type="submit" className="save-btn">
              Save & Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InvoiceForm;