import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/base.css';
import SolutionsPage from '../pages/SolutionsPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SolutionsPage />
  </StrictMode>,
);
