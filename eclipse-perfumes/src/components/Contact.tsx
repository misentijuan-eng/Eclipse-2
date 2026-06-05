import { useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { visible } = useScrollReveal(sectionRef);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  const inputStyle = (field: string) => ({
    width: '100%',
    padding: '16px 0',
    background: 'transparent',
    border: 'none',
    borderBottom: `1px solid ${focused === field ? 'var(--gold)' : 'rgba(201,169,110,0.2)'}`,
    color: 'var(--white)',
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    fontWeight: 300,
    letterSpacing: '0.5px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
  });

  const labelStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: '10px',
    letterSpacing: '3px',
    color: 'var(--gold)',
    textTransform: 'uppercase' as const,
    fontWeight: 300,
    display: 'block',
    marginBottom: '4px',
  };

  return (
    <section
      id="contacto"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)',
        background: 'var(--gray-800)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '50%',
        height: '50%',
        background: 'radial-gradient(ellipse at bottom left, rgba(201,169,110,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(60px, 8vw, 120px)',
        alignItems: 'start',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Left info */}
        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(-30px)',
          transition: 'all 0.9s ease',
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
            }}>Escríbenos</span>
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4.5vw, 58px)',
            fontWeight: 300,
            color: 'var(--white)',
            lineHeight: 1.1,
            marginBottom: '32px',
          }}>
            Comienza tu <br/>
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>viaje olfativo</em>
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            color: 'var(--gray-400)',
            lineHeight: 1.9,
            fontWeight: 300,
            marginBottom: '48px',
            maxWidth: '380px',
            letterSpacing: '0.3px',
          }}>
            Nuestros asesores de fragancia están disponibles para guiarte en la elección 
            perfecta, ya sea para ti o como un regalo de lujo que no se olvida.
          </p>

          {/* Contact info items */}
          {[
            { label: 'Atención al cliente', value: '+1 (800) ÉCLIPSE' },
            { label: 'Boutique París', value: '12 Rue du Faubourg Saint-Honoré' },
            { label: 'Email', value: 'hello@eclipseparfums.com' },
          ].map(item => (
            <div key={item.label} style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid rgba(201,169,110,0.1)' }}>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '9px',
                letterSpacing: '3px',
                color: 'var(--gold)',
                textTransform: 'uppercase' as const,
                fontWeight: 300,
                marginBottom: '6px',
              }}>{item.label}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                color: 'var(--white)',
                fontWeight: 300,
              }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(30px)',
          transition: 'all 0.9s ease 0.2s',
        }}>
          {submitted ? (
            <div style={{
              padding: '60px 40px',
              border: '1px solid var(--gold)',
              textAlign: 'center',
              animation: 'fadeIn 0.5s ease',
            }}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ margin: '0 auto 20px' }}>
                <circle cx="24" cy="24" r="22" stroke="#C9A96E" strokeWidth="1"/>
                <path d="M14 24L20 30L34 16" stroke="#C9A96E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '28px',
                fontWeight: 300,
                color: 'var(--gold)',
                marginBottom: '12px',
              }}>Mensaje enviado</h3>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                color: 'var(--gray-400)',
                fontWeight: 300,
                lineHeight: 1.7,
              }}>Nos pondremos en contacto contigo en menos de 24 horas.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <label htmlFor="name" style={labelStyle}>Nombre completo</label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Su nombre"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  style={{
                    ...inputStyle('name'),
                    caretColor: 'var(--gold)',
                  }}
                />
              </div>
              <div>
                <label htmlFor="email" style={labelStyle}>Correo electrónico</label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="su@email.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  style={{
                    ...inputStyle('email'),
                    caretColor: 'var(--gold)',
                  }}
                />
              </div>
              <div>
                <label htmlFor="message" style={labelStyle}>Mensaje</label>
                <textarea
                  id="message"
                  required
                  placeholder="Cuéntenos cómo podemos ayudarle..."
                  rows={5}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  style={{
                    ...inputStyle('message'),
                    resize: 'none',
                  }}
                />
              </div>
              <button
                type="submit"
                style={{
                  padding: '18px 48px',
                  background: 'var(--gold)',
                  border: 'none',
                  color: 'var(--black)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '11px',
                  letterSpacing: '3px',
                  fontWeight: 400,
                  textTransform: 'uppercase' as const,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  alignSelf: 'flex-start',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--gold-light)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'var(--gold)')}
              >
                Enviar mensaje
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        #contacto > div > div {
          flex: 1;
        }
        @media (max-width: 768px) {
          #contacto > div {
            grid-template-columns: 1fr !important;
          }
        }
        input::placeholder, textarea::placeholder {
          color: rgba(160,160,154,0.4);
          font-family: var(--font-body);
          font-size: 13px;
        }
      `}</style>
    </section>
  );
}
