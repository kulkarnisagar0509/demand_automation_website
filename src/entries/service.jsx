import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/base.css';
import ServicePage from '../pages/ServicePage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ServicePage id={document.getElementById('root').dataset.page} />
  </StrictMode>,
);
