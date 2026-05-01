import { useRef } from 'react';
import { WHY } from '../constants/data';
import { gsap, useGSAP } from '../animations/gsap';
import '../styles/porque.css';
import '../styles/sections.css';

export default function PorQueNosotros() {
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

    gsap.from('.why-card', {
      opacity: 0,
      y: 36,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.why-grid',
        start: 'top 88%',
        once: true,
      },
    });
  }, { scope: containerRef });

  return (
    <section id="por-que-nosotros" ref={containerRef} style={{ background: 'var(--bg)' }}>
      <div className="container">
        <div className="section-tag">Nuestra diferencia</div>
        <h2 className="section-title">Por qué <em>elegirnos</em></h2>
        <p className="section-sub">No somos un supermercado. Somos de Tumaco y traemos lo mejor del Pacífico directo a ti.</p>

        <div className="why-grid">
          {WHY.map((w, i) => (
            <div key={i} className={`why-card${w.accent ? ' accent' : ''}`}>
              <div className="why-icon">{w.icon}</div>
              <div className="why-titulo">{w.titulo}</div>
              <div className="why-desc">{w.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
