import { useRef } from 'react';
import { PASOS } from '../constants/data';
import { gsap, useGSAP } from '../animations/gsap';
import '../styles/proceso.css';
import '../styles/sections.css';

export default function Proceso() {
  const containerRef = useRef(null);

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

    gsap.from('.proceso-step', {
      opacity: 0,
      y: 36,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.proceso-grid',
        start: 'top 88%',
        once: true,
      },
    });
  }, { scope: containerRef });

  return (
    <section className="proceso-section" id="proceso" ref={containerRef}>
      <div className="container">
        <div className="section-tag">Sin complicaciones</div>
        <h2 className="section-title">Así llega tu <em>pedido</em></h2>
        <p className="section-sub">Del mar a tu puerta en 4 pasos. Transparente, simple, confiable.</p>

        <div className="proceso-grid">
          {PASOS.map((paso) => (
            <div key={paso.n} className="proceso-step">
              <div className="paso-n">{paso.n}</div>
              <div className="paso-icon">{paso.icon}</div>
              <div className="paso-titulo">{paso.titulo}</div>
              <div className="paso-desc">{paso.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
