import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { visible } = useScrollReveal(sectionRef);

  return (
    <section
      id="nosotros"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)',
        background: 'var(--black)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Vertical decorative text */}
      <div style={{
        position: 'absolute',
        right: 'clamp(20px, 4vw, 60px)',
        top: '50%',
        transform: 'translateY(-50%) rotate(90deg)',
        fontFamily: 'var(--font-body)',
        fontSize: '10px',
        letterSpacing: '6px',
        color: 'rgba(201,169,110,0.2)',
        textTransform: 'uppercase' as const,
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
      }}>Est. 2004 — Paris, France</div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(60px, 8vw, 120px)',
        alignItems: 'center',
      }}>
        {/* Image */}
        <div style={{
          position: 'relative',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(-40px)',
          transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}>
          {/* Decorative frame */}
          <div style={{
            position: 'absolute',
            top: '-16px',
            left: '-16px',
            right: '16px',
            bottom: '16px',
            border: '1px solid rgba(201,169,110,0.2)',
            zIndex: 0,
          }} />
          <img
            src="https://images.unsplash.com/photo-1595535873420-a599195b3f4a?w=800&q=80"
            alt="Éclipse Perfumes atelier"
            style={{
              width: '100%',
              height: 'clamp(350px, 45vw, 600px)',
              objectFit: 'cover',
              position: 'relative',
              zIndex: 1,
              filter: 'brightness(0.85) contrast(1.05)',
            }}
          />
          {/* Year badge */}
          <div style={{
            position: 'absolute',
            bottom: '-20px',
            right: '-20px',
            width: '120px',
            height: '120px',
            background: 'var(--gold)',
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
          }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '36px',
              fontWeight: 400,
              color: 'var(--black)',
              lineHeight: 1,
            }}>20</span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '9px',
              letterSpacing: '2px',
              color: 'var(--black)',
              textTransform: 'uppercase' as const,
              fontWeight: 400,
              marginTop: '4px',
            }}>Años</span>
          </div>
        </div>

        {/* Content */}
        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(40px)',
          transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ height: '1px', width: '40px', background: 'var(--gold)' }} />
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              letterSpacing: '5px',
              color: 'var(--gold)',
              fontWeight: 300,
              textTransform: 'uppercase' as const,
            }}>Nuestra historia</span>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4vw, 54px)',
            fontWeight: 300,
            color: 'var(--white)',
            lineHeight: 1.15,
            marginBottom: '32px',
            letterSpacing: '-0.5px',
          }}>
            Arte, ciencia y <br/>
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>pasión por el perfume</em>
          </h2>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            color: 'var(--gray-400)',
            lineHeight: 1.9,
            fontWeight: 300,
            marginBottom: '24px',
            letterSpacing: '0.3px',
          }}>
            Éclipse nació en 2004 en el corazón de París, de la visión de la perfumista 
            Isabelle Dumont y el artesano vidriero Marco Ferretti. Ambos compartían una 
            obsesión: crear fragancias que no siguieran tendencias, sino que las trascendieran.
          </p>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            color: 'var(--gray-400)',
            lineHeight: 1.9,
            fontWeight: 300,
            marginBottom: '32px',
            letterSpacing: '0.3px',
          }}>
            Cada composición nace de un viaje. Nuestro equipo recorre los mercados de especias 
            de Marruecos, los campos de rosas de Turquía y los bosques de sándalo de la India 
            en busca del ingrediente que completará una historia olfativa única. El resultado 
            son fragancias que evolucionan en la piel durante horas, revelando capas de 
            complejidad y carácter.
          </p>

          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(16px, 2vw, 20px)',
            fontStyle: 'italic',
            color: 'var(--gold)',
            lineHeight: 1.6,
            marginBottom: '40px',
            borderLeft: '2px solid var(--gold)',
            paddingLeft: '20px',
          }}>
            "No creamos perfumes. Creamos la firma invisible que defines cuando entras a una habitación."
          </p>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '11px',
            color: 'var(--gray-600)',
            letterSpacing: '2px',
            fontWeight: 300,
          }}>— Isabelle Dumont, Fundadora</p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #nosotros > div > div:last-of-type {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
