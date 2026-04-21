import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { InvoiceProvider } from './context/InvoiceContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <InvoiceProvider>
      <App />
    </InvoiceProvider>
  </React.StrictMode>
);