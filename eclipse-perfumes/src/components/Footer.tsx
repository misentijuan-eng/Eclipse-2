export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    {
      name: 'Instagram',
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>,
    },
    {
      name: 'Facebook',
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>,
    },
    {
      name: 'Pinterest',
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.852 0 1.265.64 1.265 1.408 0 .858-.546 2.141-.828 3.33-.236.995.499 1.806 1.476 1.806 1.772 0 3.137-1.867 3.137-4.562 0-2.387-1.715-4.054-4.163-4.054-2.836 0-4.5 2.126-4.5 4.322 0 .856.33 1.772.741 2.272a.3.3 0 01.069.286c-.076.312-.244.995-.277 1.134-.044.183-.146.221-.337.133-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>,
    },
    {
      name: 'Twitter',
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>,
    },
  ];

  const links = {
    'Colección': ['Noir Élégant', 'Golden Essence', 'Midnight Desire', 'Ediciones Limitadas', 'Sets de Regalo'],
    'Empresa': ['Nuestra Historia', 'Maestros Perfumistas', 'Sostenibilidad', 'Prensa', 'Contacto'],
    'Servicios': ['Envío Internacional', 'Devoluciones', 'Programa VIP', 'Personalización', 'Guía de Fragancias'],
  };

  return (
    <footer style={{
      background: '#050505',
      borderTop: '1px solid rgba(201,169,110,0.1)',
    }}>
      {/* Main footer */}
      <div style={{
        padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
        gap: 'clamp(40px, 5vw, 60px)',
      }}>
        {/* Brand column */}
        <div>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="#C9A96E" strokeWidth="1"/>
              <ellipse cx="16" cy="18" rx="6.5" ry="8.5" stroke="#C9A96E" strokeWidth="1"/>
              <rect x="13.5" y="7" width="5" height="3.5" rx="0.5" fill="#C9A96E"/>
              <circle cx="16" cy="6" r="1" fill="#C9A96E"/>
            </svg>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '20px',
              fontWeight: 400,
              letterSpacing: '3px',
              color: 'var(--white)',
            }}>ÉCLIPSE</span>
          </div>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            color: 'var(--gray-600)',
            lineHeight: 1.8,
            fontWeight: 300,
            marginBottom: '32px',
            maxWidth: '280px',
            letterSpacing: '0.3px',
          }}>
            Maison de Parfum fundada en París en 2004. 
            Creadores de fragancias que trascienden el tiempo 
            y definen la elegancia contemporánea.
          </p>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '16px' }}>
            {socials.map(social => (
              <a
                key={social.name}
                href="#"
                aria-label={social.name}
                style={{
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(201,169,110,0.2)',
                  color: 'var(--gray-600)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--gold)';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(201,169,110,0.05)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,169,110,0.2)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--gray-600)';
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(links).map(([category, items]) => (
          <div key={category}>
            <h4 style={{
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              letterSpacing: '3px',
              color: 'var(--gold)',
              textTransform: 'uppercase' as const,
              fontWeight: 400,
              marginBottom: '24px',
            }}>{category}</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {items.map(item => (
                <li key={item}>
                  <a
                    href="#"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '13px',
                      color: 'var(--gray-600)',
                      fontWeight: 300,
                      letterSpacing: '0.3px',
                      transition: 'color 0.3s ease',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-600)')}
                  >{item}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid rgba(201,169,110,0.08)',
        padding: '24px clamp(24px, 5vw, 80px)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: '11px',
          color: 'var(--gray-600)',
          fontWeight: 300,
          letterSpacing: '0.5px',
        }}>© {year} Éclipse Perfumes S.A.S. Todos los derechos reservados.</span>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {['Política de privacidad', 'Términos de uso', 'Cookies'].map(item => (
            <a
              key={item}
              href="#"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '11px',
                color: 'var(--gray-600)',
                fontWeight: 300,
                letterSpacing: '0.5px',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-600)')}
            >{item}</a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div:first-of-type {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          footer > div:first-of-type {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
