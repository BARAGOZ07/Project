import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

createRoot(document.getElementById('react-root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/Project">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
