import { useState, useRef, useCallback } from 'react';
import { PRODUCTOS } from '../constants/data';
import { gsap, useGSAP } from '../animations/gsap';
import ModalPedido from './ModalPedido';
import '../styles/productos.css';
import '../styles/sections.css';

function formatPrice(n) {
  return `$${(n / 1000).toFixed(0)}.000`;
}

export default function Productos({ secRef }) {
  const [selected, setSelected] = useState(null);
  const containerRef = useRef(null);

  // Merge la ref local (scope GSAP) con la ref externa (scroll-to)
  const setRef = useCallback((el) => {
    containerRef.current = el;
    if (secRef) secRef.current = el;
  }, [secRef]);

  useGSAP(() => {
    gsap.from(['.section-tag', '.section-title', '.section-sub'], {
      opacity: 0,
      y: 28,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.section-tag',
        start: 'top 88%',
        once: true,
      },
    });

    gsap.from('.producto-card', {
      opacity: 0,
      y: 36,
      duration: 0.7,
      stagger: 0.09,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.productos-grid',
        start: 'top 88%',
        once: true,
      },
    });
  }, { scope: containerRef });

  return (
    <>
      <section id="productos" ref={setRef} style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div className="section-tag">Lo que traemos del mar</div>
          <h2 className="section-title">Nuestros <em>productos</em></h2>
          <p className="section-sub">Todos frescos, todos por kilo. El precio incluye el envío a cualquier punto de Bogotá.</p>

          <div className="productos-grid">
            {PRODUCTOS.map((p) => (
              <div key={p.id} className="producto-card" onClick={() => setSelected(p)}>
                <div className="producto-img" style={{ background: p.bg }}>
                  <span style={{ fontSize: 72 }}>{p.emoji}</span>
                  {p.badge && <div className="producto-badge">{p.badge}</div>}
                </div>
                <div className="producto-body">
                  <div className="producto-nombre">{p.nombre}</div>
                  <div className="producto-desc">{p.desc}</div>
                  <div className="producto-footer">
                    <div>
                      <div className="producto-precio">{formatPrice(p.precio)}</div>
                      <div className="producto-unit">{p.unidad} · envío incluido</div>
                    </div>
                    <button
                      className="btn-pedir"
                      onClick={e => { e.stopPropagation(); setSelected(p); }}
                    >
                      Pedir →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selected && <ModalPedido producto={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
