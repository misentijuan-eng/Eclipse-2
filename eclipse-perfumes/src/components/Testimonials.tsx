import { useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const testimonials = [
  {
    id: 1,
    name: 'Valentina Rossi',
    role: 'Directora Creativa, Milán',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    quote: 'Noir Élégant redefinió mi concepto de fragancia. No es simplemente un perfume, es una segunda piel que llevo a cada presentación. Mis clientes siempre preguntan qué estoy usando.',
    rating: 5,
    perfume: 'Noir Élégant',
  },
  {
    id: 2,
    name: 'Alexandre Moreau',
    role: 'Arquitecto, París',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    quote: 'Golden Essence tiene algo que pocas fragancias logran: presencia sin ostentación. Es el tipo de elegancia que no grita, simplemente existe. Llevo tres años siendo fiel a ella.',
    rating: 5,
    perfume: 'Golden Essence',
  },
  {
    id: 3,
    name: 'Isabella Chen',
    role: 'Editora de Moda, Nueva York',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    quote: 'En veinte años cubriendo la industria del lujo, pocas marcas me han sorprendido tanto. Midnight Desire es pura poesía olfativa. La recomiendo en cada artículo que escribo.',
    rating: 5,
    perfume: 'Midnight Desire',
  },
  {
    id: 4,
    name: 'Sebastián Álvarez',
    role: 'CEO, Buenos Aires',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    quote: 'El packaging es una obra de arte en sí mismo. Recibir un pedido de Éclipse es una experiencia completa desde que abres la caja. Calidad que justifica cada centavo invertido.',
    rating: 5,
    perfume: 'Noir Élégant',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { visible } = useScrollReveal(sectionRef);
  const [active, setActive] = useState(0);

  return (
    <section
      id="testimonios"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)',
        background: 'var(--black)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '40%',
        height: '100%',
        background: 'radial-gradient(ellipse at right center, rgba(201,169,110,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: 'clamp(60px, 8vw, 100px)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.9s ease',
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <div style={{ height: '1px', width: '40px', background: 'var(--gold)' }} />
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              letterSpacing: '5px',
              color: 'var(--gold)',
              fontWeight: 300,
              textTransform: 'uppercase' as const,
            }}>Lo que dicen de nosotros</span>
            <div style={{ height: '1px', width: '40px', background: 'var(--gold)' }} />
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 300,
            color: 'var(--white)',
            lineHeight: 1.1,
          }}>
            Voces que nos <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>definen</em>
          </h2>
        </div>

        {/* Featured testimonial */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'clamp(200px, 25%, 300px) 1fr',
          gap: 'clamp(40px, 6vw, 80px)',
          alignItems: 'center',
          marginBottom: '60px',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.9s ease 0.2s',
        }}>
          {/* Avatar */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              inset: '-8px',
              border: '1px solid rgba(201,169,110,0.3)',
              borderRadius: '50%',
            }} />
            <div style={{
              position: 'absolute',
              inset: '-16px',
              border: '1px solid rgba(201,169,110,0.1)',
              borderRadius: '50%',
            }} />
            <img
              src={testimonials[active].avatar}
              alt={testimonials[active].name}
              style={{
                width: '100%',
                aspectRatio: '1',
                borderRadius: '50%',
                objectFit: 'cover',
                filter: 'grayscale(20%)',
                transition: 'all 0.5s ease',
              }}
            />
          </div>

          {/* Quote */}
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(48px, 8vw, 80px)',
              color: 'var(--gold)',
              lineHeight: 0.5,
              marginBottom: '20px',
              opacity: 0.4,
            }}>"</div>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(18px, 2.5vw, 26px)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: 'var(--white)',
              lineHeight: 1.6,
              marginBottom: '28px',
              letterSpacing: '0.3px',
            }}>{testimonials[active].quote}</p>

            {/* Stars */}
            <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
              {Array(5).fill(0).map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#C9A96E">
                  <path d="M7 1L8.5 5H13L9.5 7.5L11 12L7 9.5L3 12L4.5 7.5L1 5H5.5L7 1Z"/>
                </svg>
              ))}
            </div>

            <div>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                fontWeight: 500,
                color: 'var(--white)',
                letterSpacing: '1px',
              }}>{testimonials[active].name}</span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                color: 'var(--gold)',
                marginLeft: '12px',
                letterSpacing: '1px',
                fontWeight: 300,
              }}>· {testimonials[active].role}</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div style={{
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.9s ease 0.4s',
        }}>
          {testimonials.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => setActive(idx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 16px',
                background: idx === active ? 'rgba(201,169,110,0.1)' : 'transparent',
                border: `1px solid ${idx === active ? 'var(--gold)' : 'rgba(201,169,110,0.2)'}`,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              <img
                src={t.avatar}
                alt={t.name}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  filter: idx === active ? 'none' : 'grayscale(60%)',
                }}
              />
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '11px',
                color: idx === active ? 'var(--gold)' : 'var(--gray-400)',
                letterSpacing: '1px',
                fontWeight: 300,
                display: 'block',
              }}>{t.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #testimonios > div > div:nth-of-type(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
