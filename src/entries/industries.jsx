import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/base.css';
import IndustriesPage from '../pages/IndustriesPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IndustriesPage />
  </StrictMode>,
);
