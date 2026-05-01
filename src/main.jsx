import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initCursor } from './cursor/cursor';
import App from './App';
import './styles/globals.css';
import './styles/cursor.css';

initCursor();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
