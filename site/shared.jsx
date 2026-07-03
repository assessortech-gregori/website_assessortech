// V1 — Editorial Confidence
// Stripe-like: papel dominante, serif editorial pontual, animações sutis,
// muito respiro, hierarquia tipográfica forte.

const tokens = {
  paper: '#FAFAF7',
  ink: '#0E1116',
  inkSoft: 'rgba(14,17,22,.66)',
  inkMuted: 'rgba(14,17,22,.45)',
  rule: 'rgba(14,17,22,.10)',
  primary: '#3374BB',
  primaryDeep: '#1F4F87',
  accent: '#97C93B',
  card: '#FFFFFF',
  sans: '"Inter Tight", "Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  serif: '"Lora", "Times New Roman", serif',
  serifNumber: '"Crimson Pro", "Times New Roman", serif',
  mono: '"Geist Mono", "JetBrains Mono", ui-monospace, monospace'
};

// Utilitários compartilhados pelas três páginas:
// Reveals on scroll, count-up de números, logo, etc.

const useReveal = (threshold = 0.15) => {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, shown];
};

function Reveal({ children, delay = 0, y = 24, as = 'div', style, className }) {
  const [ref, shown] = useReveal();
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : `translateY(${y}px)`,
        transition: `opacity .9s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform .9s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

function CountUp({ to, duration = 1400, suffix = '', prefix = '' }) {
  const [ref, shown] = useReveal(0.4);
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    if (!shown) return;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setV(to * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, to, duration]);
  const display = Number.isInteger(to) ? Math.round(v) : v.toFixed(1);
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

// Logo PNG oficial
function AssessorLogo({ size = 28 }) {
  return <img src="site/img/logo.png" alt="AssessorTech" width={size} height={size} style={{ display: 'block' }} />;
}

Object.assign(window, { tokens, useReveal, Reveal, CountUp, AssessorLogo });
