import React, { useContext, useState } from 'react';
import './App.css';
import { InvoiceContext } from './context/InvoiceContext';
import InvoiceCard from './components/InvoiceCard';
import InvoiceForm from './components/InvoiceForm';

function App() {
  const [filterStatus, setFilterStatus] = useState('all');
  const { darkMode, setDarkMode, invoices } = useContext(InvoiceContext);
  
  
  const [isFormOpen, setIsFormOpen] = useState(false); 

  return (
    <div className="app-container">

      {isFormOpen && <InvoiceForm setIsFormOpen={setIsFormOpen} />}

      <aside className="sidebar">
        <div className="logo-section">📄</div>
        <button onClick={() => setDarkMode(!darkMode)} className="theme-toggle">
          {darkMode ? '☀️' : '🌙'}
        </button>
      </aside>

      <main className="main-content">
        <header className="main-header">
          <div>
            <h1>Invoices</h1>
            <p className="invoice-count">Total: {invoices.length}</p>
          </div>
          
        <select 
          className="filter-dropdown" 
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Invoices</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="draft">Draft</option>
        </select>

        
          <button className="new-invoice-btn" onClick={() => setIsFormOpen(true)}>
            <span className="plus-icon">+</span> New Invoice
          </button>
        </header>



      <div className="invoice-list">
        
        {invoices.length === 0 ? (
          <div className="empty-state">
            <img src="/assets/illustration-empty.svg" alt="No invoices" />
            <h2>There is nothing here</h2>
            <p>Create an invoice by clicking the <strong>New Invoice</strong> button and get started</p>
          </div>
        ) : (
          invoices.map((invoice) => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))
        )}
      </div>
      </main>
    </div>
  );
}

export default App;