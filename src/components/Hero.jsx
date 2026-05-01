import { useEffect, useRef } from 'react';
import { WA } from '../constants/data';
import { initOceanCanvas } from '../canvas/oceanCanvas';
import '../styles/hero.css';
import '../styles/animations.css';

export default function Hero({ onScrollToProductos }) {
  const sceneRef = useRef(null);

  useEffect(() => {
    if (sceneRef.current) {
      initOceanCanvas(sceneRef.current);
    }
  }, []);

  return (
    <section className="hero" id="inicio">
      <div id="ocean-scene" ref={sceneRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />
      <div className="hero-vignette" />
      <div className="hero-fade" />

      <div className="hero-content">
        <p className="hero-overline">Mariscos frescos · Tumaco · Pacífico colombiano</p>
        <h1 className="hero-headline">
          SABORES
          <em>DEL MAR</em>
        </h1>
        <p className="hero-sub">Del Pacífico a tu puerta</p>
        <p className="hero-desc">
          Langostinos jumbo, camarones y conchas negras.<br />
          Directo del Pacífico. Entrega en Bogotá.
        </p>
        <div className="hero-badges">
          <span className="hero-badge">🦐 +200 pedidos</span>
          <span className="hero-badge">❄️ Cadena de frío</span>
          <span className="hero-badge">✅ Pago contra entrega</span>
        </div>
        <div className="hero-actions">
          <button className="btn-hero-primary" onClick={onScrollToProductos}>Ver productos →</button>
          <a href={WA} target="_blank" rel="noreferrer" className="btn-hero-ghost">💬 WhatsApp</a>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Explorar</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
