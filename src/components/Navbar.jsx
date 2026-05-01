import { useState, useEffect } from 'react';
import { WA, IG } from '../constants/data';
import '../styles/navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 55);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className={`nav-wrapper${scrolled ? ' scrolled' : ''}`}>
      <a href="#inicio" className="nav-logo">
        <span className="nav-logo-main">Sabores</span>
        <span className="nav-logo-sub">de Tumaco</span>
      </a>

      <ul className="nav-links">
        {[['Productos', '#productos'], ['Proceso', '#proceso'], ['Nosotros', '#por-que-nosotros']].map(([label, href]) => (
          <li key={label}><a href={href}>{label}</a></li>
        ))}
      </ul>

      <div className="nav-right">
        <a href={IG} target="_blank" rel="noreferrer" className="nav-ig" title="@SaboresdelTumaco">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
          </svg>
        </a>
        <div className="nav-sep" />
        <a href={`${WA}?text=Hola,%20quiero%20hacer%20un%20pedido`} target="_blank" rel="noreferrer" className="nav-cta">
          Pedir ahora
        </a>
      </div>
    </div>
  );
}
