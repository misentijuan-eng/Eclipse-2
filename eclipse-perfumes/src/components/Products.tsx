import { useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const products = [
  {
    id: 1,
    name: 'Noir Élégant',
    subtitle: 'Eau de Parfum',
    description: 'Una sinfonía oscura de oud ahumado, cuero de Córdoba y notas abisales de ámbar negro. Para quienes no temen ser recordados.',
    notes: 'Oud · Cuero · Ámbar · Vetiver',
    price: '$185',
    volume: '100ml',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
    tag: 'Best Seller',
  },
  {
    id: 2,
    name: 'Golden Essence',
    subtitle: 'Extrait de Parfum',
    description: 'La expresión más pura del lujo en forma de fragancia. Azafrán iraní, rosa de Taif y musgo blanco fundiéndose en una obra maestra olfativa.',
    notes: 'Azafrán · Rosa · Sándalo · Musgo',
    price: '$240',
    volume: '75ml',
    image: 'https://images.unsplash.com/photo-1588514727685-9f29cca3d0b3?w=600&q=80',
    tag: 'Exclusivo',
  },
  {
    id: 3,
    name: 'Midnight Desire',
    subtitle: 'Eau de Parfum',
    description: 'Jazmín egipcio en flor, tuberosa y almizcle cálido envuelven la noche en un misterio irresistible. La fragancia del momento presente.',
    notes: 'Jazmín · Tuberosa · Almizcle · Vainilla',
    price: '$165',
    volume: '100ml',
    image: 'https://images.unsplash.com/photo-1543422328-a1f978bc54e4?w=600&q=80',
    tag: 'Nuevo',
  },
];

export default function Products() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { visible } = useScrollReveal(sectionRef);

  return (
    <section
      id="colección"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)',
        background: 'var(--black)',
        position: 'relative',
      }}
    >
      {/* Section header */}
      <div style={{
        textAlign: 'center',
        marginBottom: 'clamp(60px, 8vw, 100px)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.9s ease',
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '20px',
        }}>
          <div style={{ height: '1px', width: '40px', background: 'var(--gold)' }} />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '10px',
            letterSpacing: '5px',
            color: 'var(--gold)',
            fontWeight: 300,
            textTransform: 'uppercase',
          }}>Colección Signature 2024</span>
          <div style={{ height: '1px', width: '40px', background: 'var(--gold)' }} />
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(36px, 5vw, 64px)',
          fontWeight: 300,
          letterSpacing: '-0.5px',
          color: 'var(--white)',
          lineHeight: 1.1,
        }}>
          Fragancias <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Destacadas</em>
        </h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(13px, 1.4vw, 16px)',
          color: 'var(--gray-400)',
          fontWeight: 300,
          marginTop: '20px',
          maxWidth: '500px',
          margin: '20px auto 0',
          lineHeight: 1.8,
          letterSpacing: '0.3px',
        }}>
          Cada fragancia es una obra de arte olfativa, concebida por los maestros perfumistas 
          más reconocidos del mundo.
        </p>
      </div>

      {/* Products grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {products.map((product, idx) => (
          <ProductCard
            key={product.id}
            product={product}
            visible={visible}
            delay={idx * 0.15}
          />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, visible, delay }: {
  product: typeof products[0];
  visible: boolean;
  delay: number;
}) {
  const [hover, setHover] = useState(false);
  const [added, setAdded] = useState(false);

  const handleBuy = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        background: hover ? 'var(--gray-800)' : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hover ? 'var(--gold)' : 'rgba(201,169,110,0.1)'}`,
        transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}s`,
        overflow: 'hidden',
        cursor: 'default',
      }}
    >
      {/* Tag */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        zIndex: 2,
        padding: '5px 12px',
        background: 'var(--gold)',
        color: 'var(--black)',
        fontFamily: 'var(--font-body)',
        fontSize: '9px',
        letterSpacing: '2px',
        fontWeight: 500,
        textTransform: 'uppercase',
      }}>
        {product.tag}
      </div>

      {/* Image */}
      <div style={{
        height: 'clamp(260px, 30vw, 360px)',
        overflow: 'hidden',
        position: 'relative',
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: hover ? 'scale(1.06)' : 'scale(1)',
            transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            filter: 'brightness(0.85) contrast(1.1)',
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 50%)',
        }} />
      </div>

      {/* Content */}
      <div style={{ padding: '32px 28px' }}>
        <div style={{ marginBottom: '16px' }}>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '9px',
            letterSpacing: '3px',
            color: 'var(--gold)',
            textTransform: 'uppercase',
            fontWeight: 300,
          }}>{product.subtitle} · {product.volume}</span>
        </div>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(24px, 3vw, 32px)',
          fontWeight: 400,
          color: 'var(--white)',
          marginBottom: '14px',
          letterSpacing: '0.5px',
        }}>{product.name}</h3>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '13px',
          color: 'var(--gray-400)',
          lineHeight: 1.75,
          fontWeight: 300,
          marginBottom: '20px',
          letterSpacing: '0.3px',
        }}>{product.description}</p>

        {/* Notes */}
        <div style={{
          padding: '12px 0',
          borderTop: '1px solid rgba(201,169,110,0.12)',
          borderBottom: '1px solid rgba(201,169,110,0.12)',
          marginBottom: '24px',
        }}>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '10px',
            letterSpacing: '2px',
            color: 'var(--gray-600)',
            textTransform: 'uppercase',
            fontWeight: 300,
          }}>Notas: </span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '13px',
            color: 'var(--gray-400)',
            fontStyle: 'italic',
          }}>{product.notes}</span>
        </div>

        {/* Price + Button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(26px, 3vw, 34px)',
              fontWeight: 500,
              color: 'var(--gold)',
              letterSpacing: '1px',
            }}>{product.price}</span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              color: 'var(--gray-600)',
              marginLeft: '6px',
              letterSpacing: '1px',
            }}>USD</span>
          </div>
          <button
            onClick={handleBuy}
            style={{
              padding: '12px 24px',
              background: added ? 'var(--gold-dark)' : hover ? 'var(--gold)' : 'transparent',
              border: `1px solid ${hover || added ? 'var(--gold)' : 'rgba(201,169,110,0.3)'}`,
              color: added || hover ? 'var(--black)' : 'var(--gold)',
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              letterSpacing: '2px',
              fontWeight: 400,
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            {added ? '✓ Añadido' : 'Comprar ahora'}
          </button>
        </div>
      </div>
    </div>
  );
}
