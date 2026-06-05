import { useRef, useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const stats = [
  { value: 10000, suffix: '+', label: 'Clientes Satisfechos', decimals: 0 },
  { value: 50, suffix: '', label: 'Países Alcanzados', decimals: 0 },
  { value: 100000, suffix: '+', label: 'Perfumes Vendidos', decimals: 0 },
  { value: 20, suffix: ' años', label: 'De Excelencia', decimals: 0 },
];

function useCounter(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

function StatItem({ stat, active, delay }: { stat: (typeof stats)[0]; active: boolean; delay: number }) {
  const count = useCounter(stat.value, 2000, active);

  const formatNumber = (n: number) => {
    if (n >= 1000) return (n / 1000).toFixed(0) + 'K';
    return n.toString();
  };

  return (
    <div style={{
      textAlign: 'center',
      padding: 'clamp(32px, 5vw, 60px) clamp(24px, 3vw, 40px)',
      borderRight: '1px solid rgba(201,169,110,0.1)',
      opacity: active ? 1 : 0,
      transform: active ? 'translateY(0)' : 'translateY(20px)',
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(48px, 6vw, 80px)',
        fontWeight: 300,
        color: 'var(--gold)',
        lineHeight: 1,
        letterSpacing: '-2px',
        marginBottom: '12px',
      }}>
        {stat.value >= 1000 ? formatNumber(count) : count}{stat.suffix}
      </div>
      <div style={{
        fontFamily: 'var(--font-body)',
        fontSize: '11px',
        letterSpacing: '3px',
        color: 'var(--gray-400)',
        textTransform: 'uppercase' as const,
        fontWeight: 300,
      }}>{stat.label}</div>
    </div>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { visible } = useScrollReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'linear-gradient(135deg, var(--gray-800) 0%, #1a1a12 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Gold accent line top */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
      }} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {stats.map((stat, idx) => (
          <StatItem key={stat.label} stat={stat} active={visible} delay={idx * 0.15} />
        ))}
      </div>

      {/* Gold accent line bottom */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
      }} />
    </section>
  );
}
