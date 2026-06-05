import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Colección', 'Nosotros', 'Testimonios', 'Contacto'];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: scrolled ? '16px 48px' : '28px 48px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: scrolled ? 'rgba(10,10,10,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(201,169,110,0.15)' : '1px solid transparent',
      transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    }}>
      {/* Logo */}
      <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="14" stroke="#C9A96E" strokeWidth="1"/>
          <ellipse cx="16" cy="18" rx="6.5" ry="8.5" stroke="#C9A96E" strokeWidth="1"/>
          <rect x="13.5" y="7" width="5" height="3.5" rx="0.5" fill="#C9A96E"/>
          <circle cx="16" cy="6" r="1" fill="#C9A96E"/>
        </svg>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '22px',
          fontWeight: 400,
          letterSpacing: '3px',
          color: 'var(--white)',
        }}>ÉCLIPSE</span>
      </a>

      {/* Desktop Links */}
      <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }} className="desktop-nav">
        {links.map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              letterSpacing: '3px',
              fontWeight: 300,
              color: 'var(--gray-400)',
              transition: 'color 0.3s ease',
              textTransform: 'uppercase',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-400)')}
          >
            {link}
          </a>
        ))}
        <a
          href="#contacto"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '10px',
            letterSpacing: '3px',
            fontWeight: 400,
            color: 'var(--black)',
            background: 'var(--gold)',
            padding: '10px 22px',
            textTransform: 'uppercase',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'var(--gold-light)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'var(--gold)';
          }}
        >
          Boutique
        </a>
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="mobile-menu-btn"
        style={{
          display: 'none',
          flexDirection: 'column',
          gap: '5px',
          padding: '8px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
        }}
        aria-label="Menu"
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block',
            width: '24px',
            height: '1px',
            background: 'var(--gold)',
            transition: 'all 0.3s ease',
            transform: menuOpen
              ? i === 0 ? 'rotate(45deg) translateY(6px)' : i === 2 ? 'rotate(-45deg) translateY(-6px)' : 'scaleX(0)'
              : 'none',
          }} />
        ))}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(10,10,10,0.98)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '40px',
          zIndex: 999,
        }}>
          <button onClick={() => setMenuOpen(false)} style={{
            position: 'absolute',
            top: '28px',
            right: '28px',
            color: 'var(--gold)',
            fontSize: '28px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            lineHeight: 1,
          }}>×</button>
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '32px',
                fontWeight: 300,
                letterSpacing: '4px',
                color: 'var(--white)',
              }}
            >{link}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        nav { padding-left: 24px !important; padding-right: 24px !important; }
        @media (min-width: 769px) {
          nav { padding-left: 48px !important; padding-right: 48px !important; }
        }
      `}</style>
    </nav>
  );
}
