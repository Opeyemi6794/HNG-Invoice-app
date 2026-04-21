import React, { createContext, useState, useEffect } from 'react';

export const InvoiceContext = createContext();



export const InvoiceProvider = ({ children }) => {
  

  

const [invoices, setInvoices] = useState([
  {
    id: 'RT3080',
    paymentDue: '19 Aug 2026',
    clientName: 'Jensen Huang',
    total: 1800.90,
    status: 'paid'
  },
  {
    id: 'XM1234',
    paymentDue: '20 Sep 2026',
    clientName: 'Alex Johnson',
    total: 550.00,
    status: 'pending'
  }
]);



  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  
  useEffect(() => {
    localStorage.setItem('invoices', JSON.stringify(invoices));
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    
    document.body.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [invoices, darkMode]);

  const addInvoice = (invoice) => setInvoices([...invoices, invoice]);
  
  const updateStatus = (id, status) => {
    setInvoices(invoices.map(inv => inv.id === id ? { ...inv, status } : inv));
  };

  const deleteInvoice = (id) => {
    setInvoices(invoices.filter(inv => inv.id !== id));
  };

  return (
    <InvoiceContext.Provider value={{ invoices, darkMode, setDarkMode, addInvoice, updateStatus, deleteInvoice }}>
      {children}
    </InvoiceContext.Provider>
  );
};

