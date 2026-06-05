import { useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const features = [
  {
    icon: <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><path d="M20 6L24 14H34L26 20L29 30L20 24L11 30L14 20L6 14H16L20 6Z" stroke="#C9A96E" strokeWidth="1" fill="none" strokeLinejoin="round"/></svg>,
    title: 'Ingredientes Premium',
    description: 'Seleccionamos materias primas de los rincones más remotos del planeta: rosas de Bulgaria, oud de las Molucas, iris de Florencia. Solo lo mejor llega a nuestros frascos.',
  },
  {
    icon: <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="13" stroke="#C9A96E" strokeWidth="1"/><path d="M20 10v10l6 4" stroke="#C9A96E" strokeWidth="1.2" strokeLinecap="round"/><circle cx="20" cy="20" r="2" fill="#C9A96E"/></svg>,
    title: 'Larga Duración',
    description: 'Nuestras fórmulas de alta concentración garantizan una proyección excepcional y una estela que perdura hasta 12 horas en piel. La fragancia que permanece cuando el momento ya pasó.',
  },
  {
    icon: <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect x="12" y="14" width="16" height="20" rx="1" stroke="#C9A96E" strokeWidth="1"/><rect x="15" y="10" width="10" height="6" rx="0.5" stroke="#C9A96E" strokeWidth="1"/><line x1="20" y1="8" x2="20" y2="10" stroke="#C9A96E" strokeWidth="1.2" strokeLinecap="round"/><circle cx="20" cy="7" r="1.5" fill="#C9A96E"/></svg>,
    title: 'Diseño Exclusivo',
    description: 'Cada frasco es esculpido por artesanos vidrieros de Murano. La botella no es un recipiente, es la primera declaración de intenciones de una fragancia destinada a ser irrepetible.',
  },
  {
    icon: <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect x="8" y="16" width="24" height="18" rx="1" stroke="#C9A96E" strokeWidth="1"/><path d="M14 16V12a6 6 0 1112 0v4" stroke="#C9A96E" strokeWidth="1" strokeLinecap="round"/><circle cx="20" cy="25" r="3" stroke="#C9A96E" strokeWidth="1"/></svg>,
    title: 'Envíos Seguros',
    description: 'Packaging de regalo en madera lacada y tejido de seda. Envío certificado con seguro incluido a más de 50 países. Tu pedido llega como fue pensado: perfecto.',
  },
];

function FeatureCard({ feature, visible, delay }: {
  feature: (typeof features)[0];
  visible: boolean;
  delay: number;
}) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? 'rgba(201,169,110,0.06)' : 'var(--gray-800)',
        padding: 'clamp(32px, 4vw, 48px)',
        transition: 'background 0.4s ease, opacity 0.8s ease, transform 0.8s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}s`,
        cursor: 'default',
      }}
    >
      <div style={{
        marginBottom: '24px',
        transform: hover ? 'scale(1.1)' : 'scale(1)',
        transition: 'transform 0.4s ease',
        display: 'inline-block',
      }}>
        {feature.icon}
      </div>
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '22px',
        fontWeight: 400,
        color: 'var(--white)',
        marginBottom: '14px',
        letterSpacing: '0.5px',
      }}>{feature.title}</h3>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '13px',
        color: 'var(--gray-400)',
        lineHeight: 1.8,
        fontWeight: 300,
        letterSpacing: '0.3px',
      }}>{feature.description}</p>
      <div style={{
        width: hover ? '48px' : '0px',
        height: '1px',
        background: 'var(--gold)',
        marginTop: '24px',
        transition: 'width 0.5s ease',
      }} />
    </div>
  );
}

export default function WhyUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { visible } = useScrollReveal(sectionRef);

  return (
    <section
      style={{
        padding: 'clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)',
        background: 'var(--gray-800)',
        position: 'relative',
        overflow: 'hidden',
      }}
      ref={sectionRef}
    >
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(80px, 18vw, 240px)',
        fontWeight: 600,
        color: 'rgba(201,169,110,0.03)',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        letterSpacing: '10px',
        userSelect: 'none',
      }}>ÉCLIPSE</div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{
          textAlign: 'center',
          marginBottom: 'clamp(60px, 8vw, 100px)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.9s ease',
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <div style={{ height: '1px', width: '40px', background: 'var(--gold)' }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '5px', color: 'var(--gold)', fontWeight: 300, textTransform: 'uppercase' as const }}>La diferencia Éclipse</span>
            <div style={{ height: '1px', width: '40px', background: 'var(--gold)' }} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 300, color: 'var(--white)', lineHeight: 1.1 }}>
            Por qué <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>elegirnos</em>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1px',
          background: 'rgba(201,169,110,0.08)',
        }}>
          {features.map((feat, idx) => (
            <FeatureCard key={feat.title} feature={feat} visible={visible} delay={idx * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}
