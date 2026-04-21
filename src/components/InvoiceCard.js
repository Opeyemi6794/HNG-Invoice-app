import React, { useContext } from 'react';
import { InvoiceContext } from '../context/InvoiceContext';

const InvoiceCard = ({ invoice }) => {

  const { deleteInvoice, updateStatus } = useContext(InvoiceContext);

  return (
    <div className="invoice-card">
      <div className="left-side">
        <span className="invoice-id"><span>#</span>{invoice.id}</span>
        <span className="client-name">{invoice.clientName}</span>
      </div>
      
      <div className="right-side">
        <span className="total">£{invoice.total}</span>
        
        <div className={`status-badge ${invoice.status}`}>
          <span className="dot">•</span>
          {invoice.status}
        </div>


        {invoice.status === 'pending' && (
          <button 
            className="paid-btn"
            onClick={(e) => {
              e.stopPropagation();
              updateStatus(invoice.id, 'paid');
            }}
          >
            Done
          </button>
        )}

        
        <button 
          className="delete-btn" 
          onClick={(e) => {
            e.stopPropagation();
            deleteInvoice(invoice.id);
          }}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default InvoiceCard;