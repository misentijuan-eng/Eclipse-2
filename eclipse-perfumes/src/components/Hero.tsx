import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
    });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'var(--black)',
      }}
    >
      {/* Background gradient */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 80% 70% at 60% 50%, rgba(201,169,110,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Decorative lines */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(201,169,110,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.04) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
        pointerEvents: 'none',
      }} />

      {/* Perfume image — large decorative right side */}
      <div style={{
        position: 'absolute',
        right: '-5%',
        top: '50%',
        transform: `translate(0, -50%) perspective(1000px) rotateY(${-mousePos.x * 0.3}deg) rotateX(${mousePos.y * 0.2}deg)`,
        width: 'clamp(280px, 45vw, 650px)',
        opacity: visible ? 0.9 : 0,
        transition: 'opacity 1.4s ease 0.4s, transform 0.1s ease',
        pointerEvents: 'none',
      }}>
        <img
          src="https://images.unsplash.com/photo-1541643600914-78b084683702?w=900&q=85&auto=format"
          alt="Éclipse Perfumes — Fragancia de lujo"
          style={{
            width: '100%',
            height: 'auto',
            objectFit: 'contain',
            filter: 'drop-shadow(0 30px 80px rgba(201,169,110,0.25))',
            mixBlendMode: 'luminosity',
          }}
        />
      </div>

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '700px',
        padding: '0 24px',
        marginLeft: 'clamp(24px, 10vw, 120px)',
      }}>
        {/* Pre-title */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '32px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.1s',
        }}>
          <div style={{ height: '1px', width: '48px', background: 'var(--gold)' }} />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '10px',
            letterSpacing: '5px',
            color: 'var(--gold)',
            fontWeight: 300,
            textTransform: 'uppercase',
          }}>Maison de Parfum · Desde 2004</span>
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(44px, 7vw, 88px)',
          fontWeight: 300,
          lineHeight: 1.05,
          letterSpacing: '-1px',
          color: 'var(--white)',
          marginBottom: '24px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.25s',
        }}>
          Descubre la esencia<br />
          <em style={{ color: 'var(--gold)', fontStyle: 'italic', fontWeight: 300 }}>de la exclusividad</em>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(14px, 1.6vw, 18px)',
          fontWeight: 300,
          lineHeight: 1.8,
          color: 'var(--gray-400)',
          marginBottom: '48px',
          maxWidth: '520px',
          letterSpacing: '0.5px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s',
        }}>
          Fragancias diseñadas para dejar una impresión inolvidable. 
          Cada frasco encierra una historia de artesanía, rareza y belleza atemporal.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.55s',
        }}>
          <CTAButton
            href="#colección"
            primary
            label="Explorar colección"
          />
          <CTAButton
            href="#nosotros"
            primary={false}
            label="Nuestra historia"
          />
        </div>

        {/* Scroll indicator */}
        <div style={{
          marginTop: '80px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          opacity: visible ? 0.5 : 0,
          transition: 'opacity 1s ease 1.2s',
        }}>
          <div style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, transparent, var(--gold))',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }} />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '10px',
            letterSpacing: '3px',
            color: 'var(--gold)',
            textTransform: 'uppercase',
            fontWeight: 300,
          }}>Scroll</span>
        </div>
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.1); }
        }
        @media (max-width: 768px) {
          #hero > div:first-of-type + div + div {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}

function CTAButton({ href, primary, label }: { href: string; primary: boolean; label: string }) {
  const [hover, setHover] = useState(false);

  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        padding: primary ? '16px 36px' : '15px 35px',
        fontFamily: 'var(--font-body)',
        fontSize: '11px',
        letterSpacing: '3px',
        fontWeight: 400,
        textTransform: 'uppercase',
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        background: primary
          ? hover ? 'var(--gold-light)' : 'var(--gold)'
          : 'transparent',
        color: primary ? 'var(--black)' : hover ? 'var(--gold)' : 'var(--white)',
        border: primary ? 'none' : `1px solid ${hover ? 'var(--gold)' : 'rgba(255,255,255,0.3)'}`,
        textDecoration: 'none',
      }}
    >
      {label}
      {primary && (
        <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
          <path d="M0 4H14M11 1L14 4L11 7" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        </svg>
      )}
    </a>
  );
}
