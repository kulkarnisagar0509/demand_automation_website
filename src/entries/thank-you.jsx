import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/base.css';
import ThankYouPage from '../pages/ThankYouPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThankYouPage />
  </StrictMode>,
);
