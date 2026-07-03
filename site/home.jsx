// Página principal (home) — todas as seções + wrapper Home.
// Composto na ordem: Hero → Manifesto (Sobre nós) → Clientes → Conexões →
// Diferenciais → Metodologia → Benefícios → Segmentos → Contato.
// Ritmo de cor: paper → card → paper → card → paper → card → ink → paper → card.

// ─── HERO ────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="top" style={{
      padding: 'clamp(40px, 6vw, 64px) clamp(20px, 5vw, 56px) clamp(72px, 12vw, 120px)',
      position: 'relative',
      overflow: 'hidden',
      background: tokens.card,
      fontFamily: tokens.sans
    }}>
      {/* Grid de fundo discreto */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(to right, rgba(14,17,22,.03) 1px, transparent 1px),
                          linear-gradient(to bottom, rgba(14,17,22,.03) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
        backgroundPosition: 'center top',
        WebkitMaskImage: 'linear-gradient(180deg, black, black 60%, transparent 100%)',
        maskImage: 'linear-gradient(180deg, black, black 60%, transparent 100%)'
      }} />

      <style>{`
        @keyframes heroLineUp { to { transform: translateY(0); } }
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-word { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
        .hero-word > span {
          display: inline-block;
          transform: translateY(110%);
          animation: heroLineUp 1.1s cubic-bezier(.2,.8,.2,1) forwards;
        }
        .hero-fade { opacity: 0; animation: heroFadeUp 1s .9s forwards; }
        .hero-br { display: none; }
        @media (min-width: 769px) { .hero-br { display: inline; } }

        .projetos-cta {
          background: ${tokens.primary};
          color: #fff;
          border: none;
          transition: transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s, background .2s;
        }

        @keyframes cueBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
        .hero-scroll-cue { animation: cueBob 1.6s ease-in-out infinite; }
        .hero-scroll-cue svg:nth-child(2) { margin-top: -5px; opacity: .5; }
      `}</style>

      <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative' }}>
        <h1 style={{
          margin: 0,
          fontSize: 'clamp(64px, 8.5vw, 132px)',
          lineHeight: 0.92,
          letterSpacing: '-0.04em',
          fontWeight: 500,
          color: tokens.ink
        }}>
          {[
            { t: 'Inteligência' },
            { t: 'de' },
            { t: 'dados', br: true },
            { t: 'com' },
            { t: 'experiência', italic: true, br: true },
            { t: 'de' },
            { t: 'negócio.' },
          ].map((w, i) => (
            <React.Fragment key={i}>
              <span className="hero-word">
                <span style={{
                  animationDelay: `${0.15 + i * 0.09}s`,
                  ...(w.italic ? { fontFamily: tokens.serif, fontStyle: 'italic', color: tokens.primary, fontWeight: 500 } : {})
                }}>{w.t}</span>
              </span>{' '}
              {w.br && <br className="hero-br" />}
            </React.Fragment>
          ))}
        </h1>

        <div className="hero-fade" style={{
          marginTop: 'clamp(32px, 5vw, 56px)',
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 'clamp(28px, 6vw, 80px)',
          alignItems: 'end'
        }}>
          <p style={{
            fontSize: 'clamp(15px, 3.8vw, 22px)', lineHeight: 1.45, color: tokens.inkSoft,
            maxWidth: 620, margin: 0, letterSpacing: '-0.005em'
          }}>
            Traduzimos a regra do seu negócio em dashboards e indicadores que apoiam decisão.
            Independente do sistema, buscamos os dados e devolvemos o número que importa.
            Sem projetos longos, em pequenas entregas constantes.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <a href="projetos.html" className="projetos-cta" style={{
              fontSize: 17, fontWeight: 500,
              padding: '17px 30px', borderRadius: 999,
              textDecoration: 'none'
            }}
            onMouseEnter={(e) => {e.currentTarget.style.transform = 'translateY(-4px)';e.currentTarget.style.boxShadow = '0 14px 28px -10px rgba(51,116,187,.55)';e.currentTarget.style.background = tokens.primaryDeep;}}
            onMouseLeave={(e) => {e.currentTarget.style.transform = 'translateY(0)';e.currentTarget.style.boxShadow = 'none';e.currentTarget.style.background = tokens.primary;}}>
              Nossos projetos</a>
            <a href="#contato" style={{
              fontSize: 17, fontWeight: 500,
              padding: '17px 30px', borderRadius: 999,
              background: 'transparent', color: tokens.ink,
              textDecoration: 'none',
              border: `1px solid ${tokens.rule}`,
              transition: 'transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s, background .15s, border-color .15s'
            }}
            onMouseEnter={(e) => {e.currentTarget.style.transform = 'translateY(-4px)';e.currentTarget.style.background = tokens.card;e.currentTarget.style.borderColor = 'rgba(14,17,22,.28)';e.currentTarget.style.boxShadow = '0 14px 28px -12px rgba(14,17,22,.28)';}}
            onMouseLeave={(e) => {e.currentTarget.style.transform = 'translateY(0)';e.currentTarget.style.background = 'transparent';e.currentTarget.style.borderColor = tokens.rule;e.currentTarget.style.boxShadow = 'none';}}>
              Falar com a gente</a>
          </div>
        </div>

        <a href="#sobre" className="hero-scroll-cue" aria-label="Rolar para ver mais" style={{
          display: 'none', margin: '30px auto 0', width: 'fit-content',
          flexDirection: 'column', alignItems: 'center', gap: 1,
          color: tokens.primary, textDecoration: 'none'
        }}>
          <svg width="32" height="18" viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 3l8 7 8-7" /></svg>
          <svg width="32" height="18" viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 3l8 7 8-7" /></svg>
        </a>
      </div>
    </section>);

}

function HeroMockup() {
  // Mockup honesto de dashboard: barras + linha + KPIs
  const bars = [40, 58, 44, 49, 62, 54, 66, 69, 88, 100, 83, 92];
  return (
    <div className="dash-mock" style={{
      background: tokens.card,
      borderRadius: 14,
      border: `1px solid ${tokens.rule}`,
      boxShadow: '0 1px 0 rgba(0,0,0,.02), 0 24px 56px -20px rgba(14,17,22,.18)',
      padding: 'clamp(20px, 3vw, 28px)',
      maxWidth: 1240,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 'clamp(16px, 3vw, 24px)',
      fontFamily: tokens.sans
    }}>
      {/* KPI 1 */}
      <div style={{ borderRight: `1px solid ${tokens.rule}`, paddingRight: 24 }}>
        <div style={{ fontSize: 12, color: tokens.inkMuted, fontFamily: tokens.mono, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Receita · YTD</div>
        <div className="dash-kpi-num" style={{ fontSize: 42, letterSpacing: '-0.03em', fontWeight: 600, marginTop: 6, color: tokens.ink }}>
          R$ <CountUp to={48.2} suffix="M" duration={3000} />
        </div>
        <div style={{ display: 'inline-block', fontSize: 13, color: tokens.accent === '#97C93B' ? '#5e8a1f' : tokens.accent, marginTop: 8, fontWeight: 600, background: 'rgba(151,201,59,.16)', padding: '4px 10px', borderRadius: 999 }}>
          ↑ 12,4% vs. ano anterior
        </div>
        <svg viewBox="0 0 240 60" style={{ width: '100%', marginTop: 18 }}>
          <path d="M0,55 C3.64,52.65 14.55,41.42 21.82,40.9 C29.09,40.38 36.37,50.69 43.64,51.87 C50.91,53.05 58.18,50.3 65.45,47.95 C72.72,45.6 80,38.42 87.27,37.77 C94.54,37.12 101.82,44.55 109.09,44.03 C116.36,43.51 123.64,36.59 130.91,34.63 C138.18,32.67 145.46,35.15 152.73,32.28 C160,29.41 167.28,21.45 174.55,17.4 C181.82,13.35 189.09,7.35 196.36,8 C203.63,8.65 210.91,20.27 218.18,21.32 C225.45,22.37 236.36,15.45 240,14.27"
          fill="none" stroke={tokens.primary} strokeWidth="2" />
          <path d="M0,55 C3.64,52.65 14.55,41.42 21.82,40.9 C29.09,40.38 36.37,50.69 43.64,51.87 C50.91,53.05 58.18,50.3 65.45,47.95 C72.72,45.6 80,38.42 87.27,37.77 C94.54,37.12 101.82,44.55 109.09,44.03 C116.36,43.51 123.64,36.59 130.91,34.63 C138.18,32.67 145.46,35.15 152.73,32.28 C160,29.41 167.28,21.45 174.55,17.4 C181.82,13.35 189.09,7.35 196.36,8 C203.63,8.65 210.91,20.27 218.18,21.32 C225.45,22.37 236.36,15.45 240,14.27 L240,60 L0,60 Z"
          fill={tokens.primary} fillOpacity="0.08" />
        </svg>
      </div>
      {/* Bar chart */}
      <div style={{ borderRight: `1px solid ${tokens.rule}`, paddingRight: 24, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 12, color: tokens.inkMuted, fontFamily: tokens.mono, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Margem por Mês</div>
        <div className="dash-bars" style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 130, marginTop: 'auto' }}>
          {bars.map((h, i) =>
          <div key={i} style={{
            flex: 1,
            height: `${h}%`,
            background: i === 9 ? tokens.primary : i === 11 ? tokens.accent : 'rgba(51,116,187,.18)',
            borderRadius: '3px 3px 0 0',
            transition: 'opacity .2s'
          }} />
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 10, color: tokens.inkMuted, fontFamily: tokens.mono }}>
          <span>JAN</span><span>ABR</span><span>JUL</span><span>OUT</span><span>DEZ</span>
        </div>
      </div>
      {/* Lista */}
      <div>
        <div style={{ fontSize: 12, color: tokens.inkMuted, fontFamily: tokens.mono, letterSpacing: '0.06em', textTransform: 'uppercase' }}>INDICADORES</div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>
          {[
          ['Receita – mês atual', 'R$ 5,1M', 'up'],
          ['Ticket médio', 'R$ 2.581', 'up'],
          ['Margem bruta', '38,4%', 'up'],
          ['Clientes ativos', '1.248', 'flat'],
          ['Novos clientes', '67', 'flat']].
          map(([label, val, dir]) =>
          <div key={label} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '10px 0', borderBottom: `1px solid ${tokens.rule}`,
            fontSize: 14
          }}>
              <span style={{ color: tokens.inkSoft }}>{label}</span>
              <span style={{
              fontFamily: tokens.mono, color: label === 'Margem bruta' ? '#5e8a1f' : tokens.ink,
              fontSize: 13, fontWeight: 500
            }}>{val}</span>
            </div>
          )}
        </div>
      </div>
    </div>);

}

// ─── CONEXÕES (sistemas que integramos) ──────────────────────────
function Conexoes() {
  // Sistemas que integramos. Todos com logo em site/img/sistemas/logo-<slug>.png.
  const sistemas = [
    { nome: 'Senior',          slug: 'senior',      logo: true },
    { nome: 'Promob',          slug: 'promob',      logo: true },
    { nome: 'Focco',           slug: 'focco',       logo: true },
    { nome: 'TOTVS Protheus',  slug: 'protheus',    logo: true },
    { nome: 'TOTVS Datasul',   slug: 'datasul',     logo: true },
    { nome: 'Metadados',       slug: 'metadados',   logo: true },
    { nome: 'Domínio',         slug: 'dominio',     logo: true },
    { nome: 'JB Software',     slug: 'jb-software', logo: true },
    { nome: 'Bling',           slug: 'bling',       logo: true },
    { nome: 'Ahead',           slug: 'ahead',       logo: true },
    { nome: 'TDS',             slug: 'tds',         logo: true },
    { nome: 'AT Info',         slug: 'atinfo',      logo: true },
    { nome: 'Teknisa',         slug: 'teknisa',     logo: true },
    { nome: 'Decisão',         slug: 'decisao',     logo: true },
    { nome: 'Softbyte',        slug: 'softbyte',    logo: true },
    { nome: 'CRM Simples',     slug: 'crm-simples', logo: true },
    { nome: 'Ploomes',         slug: 'ploomes',     logo: true },
    { nome: 'Otimizy',         slug: 'otimizy',     logo: true },
    { nome: 'Movidesk',        slug: 'movidesk',    logo: true },
    { nome: '+ outros',        slug: 'mais',        mais: true },
  ];

  return (
    <section id="conexoes" style={{
      padding: 'clamp(80px, 12vw, 120px) clamp(20px, 5vw, 56px)',
      background: tokens.card,
      borderTop: `1px solid ${tokens.rule}`,
      borderBottom: `1px solid ${tokens.rule}`,
      fontFamily: tokens.sans
    }}>
      <style>{`
        .sys-cell { position: relative; transition: background .2s ease; }
        .sys-cell::after { content: ''; position: absolute; left: 0; bottom: 0; height: 2px; width: 0; background: ${tokens.accent}; transition: width .35s cubic-bezier(.2,.8,.2,1); }
        .sys-cell:hover { background: ${tokens.paper}; }
        .sys-cell:hover::after { width: 100%; }
        .sys-cell img { max-height: 52px; max-width: 78%; width: auto; height: auto; object-fit: contain; transition: transform .25s ease; }
        .sys-cell:hover img { transform: scale(1.14); }
        .sys-name { font-family: ${tokens.mono}; font-size: 14px; letter-spacing: -0.01em; color: ${tokens.inkMuted}; text-align: center; transition: color .2s ease; }
        .sys-cell:hover .sys-name { color: ${tokens.ink}; }
        .sys-cell--mais::after { display: none; }
        .sys-mais { font-family: ${tokens.mono}; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: ${tokens.inkMuted}; text-align: center; }
      `}</style>

      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <div style={{ fontSize: 12, color: tokens.inkMuted, fontFamily: tokens.mono, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Conexões
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 'clamp(20px, 4vw, 48px)', flexWrap: 'wrap', marginTop: 14 }}>
            <p style={{ fontSize: 'clamp(17px, 4.2vw, 22px)', lineHeight: 1.35, margin: 0, color: tokens.ink, letterSpacing: '-0.01em', overflowWrap: 'break-word', maxWidth: 640 }}>
              Qualquer sistema. Qualquer fonte.{' '}
              <span style={{ color: tokens.inkSoft }}>Garimpamos o dado onde ele estiver.</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="sys-grid" style={{
            marginTop: 'clamp(40px, 6vw, 64px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
            borderTop: `1px solid ${tokens.rule}`,
            borderLeft: `1px solid ${tokens.rule}`
          }}>
            {sistemas.map((s, i) => (
              <div key={i} className={s.mais ? "sys-cell sys-cell--mais" : "sys-cell"} title={s.nome} style={{
                borderRight: `1px solid ${tokens.rule}`,
                borderBottom: `1px solid ${tokens.rule}`,
                height: 'clamp(96px, 12vw, 124px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '16px 20px'
              }}>
                {s.mais
                  ? <span className="sys-mais">+ outros sistemas</span>
                  : s.logo
                    ? <img src={`site/img/sistemas/logo-${s.slug}.png`} alt={s.nome} />
                    : <span className="sys-name">{s.nome}</span>}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div style={{ marginTop: 'clamp(28px, 4vw, 40px)', display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' }}>
            <p style={{ margin: 0, fontSize: 'clamp(14px, 3vw, 16px)', lineHeight: 1.4, color: tokens.inkSoft, letterSpacing: '-0.005em' }}>
              Não achou o seu aqui? Não tem problema,
            </p>
            <a href="#contato" style={{ fontSize: 'clamp(14px, 3vw, 16px)', fontWeight: 500, color: tokens.primary, textDecoration: 'none', letterSpacing: '-0.005em', borderBottom: `1px solid ${tokens.primary}`, paddingBottom: 1 }}>
              fale com a gente
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// V1 — meio: prova social (clientes), manifesto, diferenciais

function Clientes() {
  // 19 logos em site/img/clientes/. Os arquivos têm prefixo "logo-" (ex: logo-chandon.png).
  // Pra adicionar/remover/reordenar: edite só este array.
  const logos = [
    { slug: 'giordani',      nome: 'Giordani Turismo' },
    { slug: 'chandon',       nome: 'Chandon' },
    { slug: 'tecnovin',      nome: 'Tecnovin' },
    { slug: 'alumiconte',    nome: 'Alumiconte' },
    { slug: 'caderode',      nome: 'Caderode' },
    { slug: 'robopac',       nome: 'Robopac' },
    { slug: 'bepo',          nome: 'Bepo' },
    { slug: 'ultragaz',      nome: 'Ultragaz' },
    { slug: 'neogas',        nome: 'NEOgas' },
    { slug: 'gebb-work',     nome: 'Gebb Work' },
    { slug: 'toli',          nome: 'Toli Distribuidora' },
    { slug: 'ramarim',       nome: 'Calçados Ramarim' },
    { slug: 'rexfort',       nome: 'Rexfort' },
    { slug: 'jopemar',       nome: 'Jopemar' },
    { slug: 'express',       nome: 'Express Restaurantes' },
    { slug: 'fva',           nome: 'FVA' },
    { slug: 'sular',         nome: 'Sular Móveis' },
    { slug: 'irapuru',       nome: 'Irapuru Transportes' },
    { slug: 'control-tech',  nome: 'Control Tech' },
  ];

  // Duplica a lista pra criar o efeito de loop infinito sem corte visual
  const logosLoop = [...logos, ...logos];

  const maskRef = React.useRef(null);
  const trackRef = React.useRef(null);

  React.useEffect(() => {
    const mask = maskRef.current;
    const track = trackRef.current;
    if (!mask || !track) return;
    const items = Array.from(track.querySelectorAll('.logo-item'));
    const STEPS = [[0, 1.20, 6]];   // [distância em vizinhos, escala, z]
    const DRAG_SENS = 0.275;         // sensibilidade do arrasto
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const AUTO = reduce ? 0 : 0.4;   // px/frame do autoplay

    let offset = 0, velocity = 0, half = 0;
    let dragging = false, inBand = false;
    let startX = 0, startOffset = 0, lastX = 0, raf = 0;

    const measure = () => { half = track.scrollWidth / 2; };
    const resetScale = () => items.forEach((it) => { it.style.transform = 'scale(1)'; it.style.zIndex = ''; it.classList.remove('is-active'); });
    const scaleAround = (item) => {
      resetScale();
      item.classList.add('is-active');
      const idx = items.indexOf(item);
      STEPS.forEach(([d, s, z]) => {
        [idx - d, idx + d].forEach((i) => {
          if (i < 0 || i >= items.length) return;
          items[i].style.transform = `scale(${s})`;
          items[i].style.zIndex = z;
        });
      });
    };
    const render = () => {
      if (half > 0) { while (offset <= -half) offset += half; while (offset > 0) offset -= half; }
      track.style.transform = `translate3d(${offset.toFixed(2)}px,0,0)`;
    };
    const tick = () => {
      if (dragging) { /* conduzido pelo ponteiro */ }
      else if (Math.abs(velocity) > 0.15) { offset += velocity; velocity *= 0.93; }
      else { velocity = 0; if (!inBand) offset -= AUTO; }
      render();
      raf = requestAnimationFrame(tick);
    };

    const enterHandlers = items.map((it) => {
      const h = () => { if (!dragging) scaleAround(it); };
      it.addEventListener('mouseenter', h);
      return [it, h];
    });
    const onLeave = () => { inBand = false; resetScale(); };
    const onMove = (e) => {
      const r = track.getBoundingClientRect();
      const now = e.clientY >= r.top && e.clientY <= r.bottom;
      if (inBand && !now) resetScale();   // saiu pra área branca → encolhe
      inBand = now;
      if (!dragging) return;
      offset = startOffset + (e.clientX - startX) * DRAG_SENS;
      velocity = (e.clientX - lastX) * DRAG_SENS;
      lastX = e.clientX;
      render();
    };
    const onDown = (e) => {
      e.preventDefault();
      dragging = true; mask.classList.add('dragging'); resetScale();
      startX = e.clientX; startOffset = offset; lastX = e.clientX; velocity = 0;
      mask.setPointerCapture(e.pointerId);
    };
    const onUp = () => { dragging = false; mask.classList.remove('dragging'); };
    const noDrag = (e) => e.preventDefault();

    mask.addEventListener('pointerleave', onLeave);
    mask.addEventListener('pointermove', onMove);
    mask.addEventListener('pointerdown', onDown);
    mask.addEventListener('pointerup', onUp);
    mask.addEventListener('pointercancel', onUp);
    mask.addEventListener('dragstart', noDrag);
    mask.addEventListener('selectstart', noDrag);
    track.querySelectorAll('img').forEach((img) => { if (!img.complete) img.addEventListener('load', measure, { once: true }); });
    window.addEventListener('load', measure);
    window.addEventListener('resize', measure);

    measure();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      enterHandlers.forEach(([it, h]) => it.removeEventListener('mouseenter', h));
      mask.removeEventListener('pointerleave', onLeave);
      mask.removeEventListener('pointermove', onMove);
      mask.removeEventListener('pointerdown', onDown);
      mask.removeEventListener('pointerup', onUp);
      mask.removeEventListener('pointercancel', onUp);
      mask.removeEventListener('dragstart', noDrag);
      mask.removeEventListener('selectstart', noDrag);
      window.removeEventListener('load', measure);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <div id="clientes" style={{
      marginTop: '40px',
      fontFamily: tokens.sans
    }}>
      <style>{`
        .logos-mask {
          position: relative;
          overflow: hidden;
          cursor: grab;
          touch-action: none;
          padding: 28px 0;
          -webkit-user-select: none;
          user-select: none;
          -webkit-touch-callout: none;
        }
        .logos-mask.dragging { cursor: grabbing; }
        /* fades laterais via overlay (composição barata — não repinta no arrasto) */
        .logos-mask::before, .logos-mask::after {
          content: "";
          position: absolute;
          top: 0; bottom: 0;
          width: 60px;
          z-index: 2;
          pointer-events: none;
        }
        .logos-mask::before { left: 0;  background: linear-gradient(90deg, ${tokens.paper}, rgba(250,250,247,0)); }
        .logos-mask::after  { right: 0; background: linear-gradient(270deg, ${tokens.paper}, rgba(250,250,247,0)); }
        .logos-track {
          display: flex;
          gap: clamp(40px, 5vw, 72px);
          align-items: center;
          width: max-content;
          will-change: transform;
        }
        .logo-item {
          flex-shrink: 0;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          transform-origin: center center;
          transition: transform .96s cubic-bezier(.2,.75,.2,1);
        }
        .logo-item img {
          max-height: 100%;
          max-width: 150px;
          width: auto;
          height: auto;
          display: block;
          object-fit: contain;
          filter: grayscale(1);
          opacity: 0.6;
          transition: filter .5s ease, opacity .5s ease;
          pointer-events: none;
          -webkit-user-drag: none;
          user-select: none;
        }
        .logo-item.is-active img { filter: grayscale(0); opacity: 1; }
      `}</style>

      <Reveal>
        <p style={{ margin: '0 0 clamp(24px, 3.5vw, 36px)', fontSize: 19, lineHeight: 1.55, color: tokens.inkSoft }}>
          Empresas que confiam em nosso trabalho:
        </p>
      </Reveal>

      <div className="logos-mask" ref={maskRef}>
        <div className="logos-track" ref={trackRef}>
          {logosLoop.map((logo, i) => (
            <div key={`${logo.slug}-${i}`} className="logo-item" title={logo.nome}>
              <img src={`site/img/clientes/logo-${logo.slug}.png`} alt={logo.nome} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Manifesto() {
  const kpis = [
    { number: 100, suffix: '+', label: 'Clientes atendidos' },
    { number: 30, suffix: '+', label: 'Sistemas integrados' },
  ];
  const strong = (t) => <strong style={{ fontWeight: 600, color: tokens.ink }}>{t}</strong>;
  return (
    <section id="sobre" style={{
      padding: 'clamp(96px, 14vw, 160px) clamp(20px, 5vw, 56px) clamp(80px, 12vw, 140px)',
      background: tokens.paper,
      borderTop: `1px solid ${tokens.rule}`,
      borderBottom: `1px solid ${tokens.rule}`,
      fontFamily: tokens.sans
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <div style={{ fontSize: 12, color: tokens.inkMuted, fontFamily: tokens.mono, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Sobre nós
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h2 style={{
            margin: '24px 0 0',
            fontSize: 'clamp(40px, 5.6vw, 84px)',
            lineHeight: 1.02, letterSpacing: '-0.03em', fontWeight: 500, color: tokens.ink, maxWidth: 1100
          }}>
            Sua empresa tem dados.<br />
            A gente <span style={{ fontFamily: tokens.serif, fontStyle: 'italic', fontWeight: 500, color: tokens.primary }}>traduz</span>{' '}
            em decisões que geram <span style={{ textDecoration: 'underline', textDecorationColor: tokens.accent, textDecorationThickness: 6, textUnderlineOffset: 8 }}>resultados</span>.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <div style={{ marginTop: 'clamp(40px, 6vw, 64px)', position: 'relative' }}>
            <HeroMockup />
          </div>
        </Reveal>
        <Reveal delay={280}>
          <div className="sobre-grid" style={{
            marginTop: 'clamp(40px, 6vw, 64px)',
            display: 'grid', gridTemplateColumns: '1.5fr 1fr',
            gap: 'clamp(32px, 6vw, 80px)', alignItems: 'start'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 660 }}>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: tokens.inkSoft }}>
                Desde 2019, atuamos como parceira estratégica no desenvolvimento de soluções em {strong('Business Intelligence')}, com o propósito de {strong('transformar dados em inteligência de negócios')}.
              </p>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: tokens.inkSoft }}>
                Nosso trabalho apoia a tomada de decisão, proporciona uma gestão mais ágil, aumenta a eficiência operacional, otimiza recursos e fortalece a competitividade das organizações.
              </p>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: tokens.inkSoft }}>
                Contamos com uma equipe especializada que desenvolve projetos personalizados para transformar dados em {strong('insights estratégicos')} e entregar {strong('resultados concretos')}.
              </p>
            </div>
            <div className="sobre-kpis" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(22px, 3vw, 34px)' }}>
              {kpis.map((k) => (
                <div key={k.label} style={{
                  paddingLeft: 18,
                  borderLeft: `3px solid ${tokens.accent}`,
                }}>
                  <Stat number={k.number} suffix={k.suffix} label={k.label} />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Clientes />
      </div>
    </section>);

}

function Stat({ number, label, suffix = '' }) {
  return (
    <div>
      <div style={{ fontSize: 'clamp(34px, 6.5vw, 64px)', lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 500, color: tokens.ink, fontFamily: tokens.sans }}>
        {typeof number === 'number' ? <CountUp to={number} suffix={suffix} /> : number}
      </div>
      <div style={{ marginTop: 'clamp(6px, 1.2vw, 10px)', fontSize: 'clamp(11px, 2vw, 14px)', color: tokens.inkSoft }}>{label}</div>
    </div>);

}

function Diferenciais() {
  const items = [
  {
    n: '01', title: 'Bagagem de negócio,\nnão só de código.',
    body: 'Nossos sócios vieram da contabilidade e da implantação de sistemas antes de entrar em BI. Falamos DRE, plano de contas, regime tributário, fechamento. Você não precisa traduzir o problema pra gente.',
    tag: 'POSTURA'
  },
  {
    n: '02', title: 'Conhecimento real\nde regra industrial.',
    body: 'Atendemos indústrias de vários ramos e sabemos como o chão de fábrica, o financeiro e o fiscal se conectam. A gente entende o que o número significa antes de modelar.',
    tag: 'POSTURA'
  },
  {
    n: '03', title: 'Pequenas entregas,\nconstantes.',
    body: 'A gente entrega em ciclos curtos. O resultado aparece em semanas, não em meses. Você valida no caminho, sem chegar no fim do projeto e descobrir que precisa mudar tudo.',
    tag: 'RITMO'
  },
  {
    n: '04', title: 'Atendimento direto\ncom quem executa.',
    body: 'Sem camadas de gerente de conta. Solução desenhada conforme a necessidade da sua operação. Se precisar, vamos até você.',
    tag: 'PROXIMIDADE'
  }];

  return (
    <section id="diferenciais" style={{
      padding: 'clamp(80px, 12vw, 120px) clamp(20px, 5vw, 56px)',
      background: tokens.paper,
      borderTop: `1px solid ${tokens.rule}`,
      borderBottom: `1px solid ${tokens.rule}`,
      fontFamily: tokens.sans
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'clamp(40px, 6vw, 64px)', gap: 'clamp(24px, 4vw, 40px)', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 12, color: tokens.inkMuted, fontFamily: tokens.mono, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                O que nos torna únicos
              </div>
              <h2 style={{ margin: '20px 0 0', fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 500, color: tokens.ink }}>
                Diferenciais que<br />são <span style={{ fontFamily: tokens.serif, fontStyle: 'italic', fontWeight: 500, color: "rgb(51, 116, 187)" }}>postura</span>, não tópicos.
              </h2>
            </div>
          </div>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, borderTop: `1px solid ${tokens.rule}`, borderLeft: `1px solid ${tokens.rule}` }}>
          {items.map((it, i) => <DiffCard key={it.n} {...it} delay={i * 80} />)}
        </div>
      </div>
    </section>);

}

function DiffCard({ n, title, body, tag, delay }) {
  const [hover, setHover] = React.useState(false);
  return (
    <Reveal delay={delay} style={{ height: '100%' }}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          padding: 'clamp(32px, 5vw, 48px) clamp(24px, 4vw, 40px) clamp(28px, 5vw, 44px)',
          borderRight: `1px solid ${tokens.rule}`,
          borderBottom: `1px solid ${tokens.rule}`,
          background: hover ? tokens.card : tokens.paper,
          transition: 'background .2s',
          position: 'relative',
          minHeight: 380,
          height: '100%',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
        }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{
            fontFamily: tokens.serifNumber, fontStyle: 'italic', fontWeight: 500,
            fontSize: 64, lineHeight: 1, color: hover ? tokens.primary : tokens.inkMuted,
            transition: 'color .25s'
          }}>{n}</div>
        </div>
        <div>
          <h3 style={{
            margin: '40px 0 16px', fontSize: 28, lineHeight: 1.1,
            letterSpacing: '-0.02em', fontWeight: 500, color: tokens.ink, whiteSpace: 'pre-line'
          }}>{title}</h3>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: tokens.inkSoft }}>{body}</p>
        </div>
      </div>
    </Reveal>);

}

// V1 — metodologia (com fluxo visual) + benefícios + segmentos (com ícones)

// ─── METODOLOGIA ───────────────────────────────────────────────
function Metodologia() {
  const steps = [
    { n: '01', title: 'Levantamento', body: 'Compreendemos os objetivos e desafios da sua empresa.', icon: 'discover' },
    { n: '02', title: 'Modelagem', body: 'Estruturamos e organizamos as informações. Limpeza, transformação e modelagem dos dados onde quer que estejam.', icon: 'model' },
    { n: '03', title: 'Desenvolvimento', body: 'Dashboards e relatórios visuais, intuitivos, desenhados para o seu fluxo de decisão.', icon: 'build' },
    { n: '04', title: 'Validação', body: 'Ajustes em conjunto com a equipe do cliente. Iteração rápida até fazer sentido pra quem vai usar.', icon: 'validate' },
    { n: '05', title: 'Suporte contínuo', body: 'Acompanhamento, evolução e aderência da solução ao longo do tempo. A gente fica.', icon: 'support' },
  ];
  return (
    <section id="metodologia" style={{ padding: 'clamp(96px, 14vw, 160px) clamp(20px, 5vw, 56px) clamp(80px, 12vw, 140px)', background: tokens.card, fontFamily: tokens.sans }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <div style={{ fontSize: 12, color: tokens.inkMuted, fontFamily: tokens.mono, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Metodologia</div>
          <h2 style={{ margin: '20px 0 0', fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 500, color: tokens.ink, maxWidth: 900 }}>
            Cinco passos.<br />Repetidos com <span style={{ fontFamily: tokens.serif, fontStyle: 'italic', fontWeight: 500, color: tokens.primary }}>cuidado</span>{' '}em cada projeto.
          </h2>
        </Reveal>

        {/* Lista detalhada */}
        <div style={{ marginTop: 'clamp(48px, 8vw, 80px)', display: 'grid', gridTemplateColumns: '220px 1fr', gap: 0 }}>
          {steps.map((s, i) => <Step key={s.n} {...s} first={i === 0} last={i === steps.length - 1} delay={i * 60} />)}
        </div>
      </div>
    </section>
  );
}

function FlowIcon({ name, color, size = 28 }) {
  const s = { width: size, height: size, fill: 'none', stroke: color, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'discover': // 01 · A · conversa / balão
      return <svg {...s} viewBox="0 0 32 32"><path d="M4 8h17a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-9l-8 6V8z" /><path d="M9 12h10M9 16h7" /></svg>;
    case 'model': // 02 · D · camadas
      return <svg {...s} viewBox="0 0 32 32"><path d="M16 4l12 6-12 6L4 10z" /><path d="M4 16l12 6 12-6M4 22l12 6 12-6" /></svg>;
    case 'build': // 03 · A · tags / código
      return <svg {...s} viewBox="0 0 32 32"><path d="M11 8l-7 8 7 8M21 8l7 8-7 8M18 6l-4 20" /></svg>;
    case 'validate': // 04 · A · check simples em círculo
      return <svg {...s} viewBox="0 0 32 32"><circle cx="16" cy="16" r="11" /><path d="M11 16l4 4 6-8" /></svg>;
    case 'support': // 05 · A · headset suporte
      return <svg {...s} viewBox="0 0 32 32"><path d="M5 18v-2a11 11 0 0 1 22 0v2" /><rect x="3" y="18" width="6" height="8" rx="1.5" /><rect x="23" y="18" width="6" height="8" rx="1.5" /></svg>;
    default:
      return null;
  }
}

function Step({ n, title, body, icon, first, last, delay }) {
  return (
    <React.Fragment>
      <Reveal delay={delay} style={{ position: 'relative' }}>
        {!first && (
          <div className="step-chev" style={{
            display: 'flex', flexDirection: 'column', gap: 2,
            alignItems: 'flex-start',
            paddingLeft: 4,
            paddingTop: 20,
            color: tokens.primary,
          }}>
            <style>{`
              @keyframes chevCascade {
                0%, 100% { opacity: 0.25; }
                20% { opacity: 1; }
                60% { opacity: 0.25; }
              }
              .step-chev svg {
                animation: chevCascade 1.8s ease-in-out infinite;
                animation-delay: 0.25s;
              }
              .step-chev svg:nth-child(2) {
                animation-delay: 0s;
              }
            `}</style>
            <svg width="26" height="11" viewBox="0 0 24 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2l9 6 9-6" /></svg>
            <svg width="26" height="11" viewBox="0 0 24 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2l9 6 9-6" /></svg>
          </div>
        )}
        <div style={{
          paddingTop: first ? 38 : 14,
          display: 'flex', alignItems: 'center', gap: 16,
        }}>
          <div style={{
            fontFamily: tokens.serifNumber, fontStyle: 'italic', fontWeight: 500,
            fontSize: 64, lineHeight: 1, color: tokens.primary, letterSpacing: '-0.02em',
            width: 80, textAlign: 'left', flexShrink: 0,
          }}>{n}</div>
          <div style={{
            width: 44, height: 44, borderRadius: 10,
            background: `${tokens.primary}10`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <FlowIcon name={icon} color={tokens.primary} size={22} />
          </div>
        </div>
      </Reveal>
      <Reveal delay={delay + 40}>
        <div style={{
          padding: '32px 0 44px',
          borderTop: `1px solid ${tokens.rule}`,
          borderBottom: last ? `1px solid ${tokens.rule}` : 'none',
          display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 'clamp(24px, 4vw, 64px)', alignItems: 'baseline',
        }}>
          <h3 style={{ margin: 0, fontSize: 36, lineHeight: 1.05, letterSpacing: '-0.02em', fontWeight: 500, color: tokens.ink }}>{title}</h3>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: tokens.inkSoft, maxWidth: 560 }}>{body}</p>
        </div>
      </Reveal>
    </React.Fragment>
  );
}

// ─── BENEFÍCIOS ────────────────────────────────────────────────
function BenIcon({ name, color = '#97C93B' }) {
  const s = { width: 22, height: 22, fill: 'none', stroke: color, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'sun': // decisão clara — sol/raio
      return (
        <svg {...s} viewBox="0 0 24 24">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>);
    case 'clock': // tempo de volta — relógio
      return (
        <svg {...s} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>);
    case 'pulse': // visão do todo — gráfico/pulso
      return (
        <svg {...s} viewBox="0 0 24 24">
          <path d="M3 12h4l3-8 4 16 3-8h4" />
        </svg>);
    default: return null;
  }
}

function Beneficios() {
  const items = [
    {
      icon: 'sun',
      title: 'Decisão sem achismo.',
      body: <>Quando o número certo está na tela, a reunião muda. Pare de discutir <em>qual</em> dado é o real e comece a discutir <em>o que</em> fazer com ele.</>,
    },
    {
      icon: 'clock',
      title: 'Tempo de volta.',
      body: 'O time deixa de fechar planilha à mão toda semana. O relatório se atualiza sozinho, e as horas livres viram análise de verdade.',
    },
    {
      icon: 'pulse',
      title: 'Visão do todo.',
      body: 'Vendas, estoque, financeiro, produção — tudo conversando entre si. Em vez de comparar planilhas que não fecham, você enxerga o negócio inteiro.',
    },
  ];
  return (
    <section style={{ padding: 'clamp(80px, 12vw, 120px) clamp(20px, 5vw, 56px)', background: tokens.ink, color: tokens.paper, fontFamily: tokens.sans }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <div style={{ fontSize: 12, color: 'rgba(250,250,247,.5)', fontFamily: tokens.mono, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Benefícios para o seu negócio
          </div>
          <h2 style={{ margin: '20px 0 0', fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1.02, letterSpacing: '-0.03em', fontWeight: 500, maxWidth: 1000 }}>
            Mais do que relatório.<br />
            <span style={{ color: 'rgba(250,250,247,.55)' }}>Inteligência estratégica</span>{' '}para decidir.
          </h2>
        </Reveal>
        <div style={{ marginTop: 'clamp(48px, 8vw, 80px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'clamp(16px, 3vw, 32px)' }}>
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 100}>
              <div style={{
                padding: 'clamp(32px, 5vw, 40px) clamp(24px, 4vw, 32px) clamp(28px, 5vw, 36px)',
                border: '1px solid rgba(250,250,247,.12)',
                borderRadius: 8,
                background: 'rgba(250,250,247,.03)',
                height: '100%',
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 8,
                  background: 'rgba(151, 201, 59, 0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 28,
                }}>
                  <BenIcon name={it.icon} color={tokens.accent} />
                </div>
                <h3 style={{ margin: '0 0 14px', fontSize: 26, letterSpacing: '-0.02em', fontWeight: 500 }}>{it.title}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: 'rgba(250,250,247,.7)' }}>{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SEGMENTOS (grade com ícones) ──────────────────────────────
function Segmentos() {
  const segs = [
    { name: 'Alimentação', icon: 'food' },
    { name: 'Bebidas', icon: 'beverage' },
    { name: 'Metalúrgica', icon: 'metal' },
    { name: 'Moveleira', icon: 'furniture' },
    { name: 'Química', icon: 'chemistry' },
    { name: 'Serviços', icon: 'services' },
    { name: 'Transportes', icon: 'transport' },
    { name: 'Varejo', icon: 'retail' },
  ];
  return (
    <section id="segmentos" style={{ padding: 'clamp(96px, 14vw, 140px) clamp(20px, 5vw, 56px) clamp(80px, 12vw, 120px)', background: tokens.card, borderTop: `1px solid ${tokens.rule}`, borderBottom: `1px solid ${tokens.rule}`, fontFamily: tokens.sans }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div style={{ fontSize: 12, color: tokens.inkMuted, fontFamily: tokens.mono, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Segmentos atendidos</div>
              <h2 style={{ margin: '20px 0 0', fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 500, color: tokens.ink, maxWidth: 900 }}>
                Onde a gente <span style={{ fontFamily: tokens.serif, fontStyle: 'italic', fontWeight: 500, color: tokens.primary }}>já entrega</span> resultado.
              </h2>
            </div>
            <p style={{ fontSize: 16, color: tokens.inkSoft, maxWidth: 380, margin: 0, lineHeight: 1.5 }}>
              Indústrias e operações onde já estruturamos BI.
            </p>
          </div>
        </Reveal>
        <div style={{
          marginTop: 'clamp(40px, 6vw, 64px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 'clamp(8px, 1.5vw, 16px)',
        }}>
          {segs.map((s, i) => <SegCard key={s.name} {...s} delay={i * 50} />)}
        </div>
      </div>
    </section>
  );
}

function SegCard({ name, icon, delay }) {
  const [hover, setHover] = React.useState(false);
  return (
    <Reveal delay={delay}>
      <a
        href="#contato"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          textDecoration: 'none',
          color: 'inherit',
          padding: 'clamp(20px, 4vw, 36px) clamp(14px, 3vw, 28px) clamp(20px, 4vw, 32px)',
          border: `1px solid ${tokens.rule}`,
          borderRadius: 12,
          background: hover ? `${tokens.primary}10` : tokens.card,
          transition: 'all .25s',
          cursor: 'pointer',
          display: 'flex', flexDirection: 'column', gap: 'clamp(14px, 3vw, 28px)',
          minHeight: 'clamp(140px, 30vw, 200px)',
          transform: hover ? 'translateY(-3px)' : 'translateY(0)',
          boxShadow: hover ? '0 10px 28px -12px rgba(14,17,22,.18)' : 'none',
          position: 'relative', overflow: 'hidden',
        }}>
        <div style={{
          width: 'clamp(40px, 8vw, 56px)', height: 'clamp(40px, 8vw, 56px)', borderRadius: 10,
          background: hover ? tokens.primary : `${tokens.primary}10`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background .25s',
        }}>
          <SegIcon name={icon} color={hover ? '#fff' : tokens.primary} size={28} />
        </div>
        <div>
          <div style={{
            fontSize: 'clamp(16px, 3.5vw, 22px)', lineHeight: 1.15, letterSpacing: '-0.015em', fontWeight: 500,
            color: tokens.ink,
          }}>{name}</div>
          <div style={{
            fontSize: 13, color: tokens.inkMuted, marginTop: 6, fontFamily: tokens.mono,
            opacity: hover ? 1 : 0, transform: hover ? 'translateY(0)' : 'translateY(4px)',
            transition: 'all .25s',
          }}>conversar →</div>
        </div>
      </a>
    </Reveal>
  );
}

function SegIcon({ name, color, size = 28 }) {
  const s = { width: size, height: size, fill: 'none', stroke: color, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'food': // garfo tipo tridente (3 pontas, base em meia-lua) + faca monoline
      return (
        <svg {...s} viewBox="0 0 32 32">
          {/* Garfo — 3 pontas conectadas por meia-lua na base, cabo descendo */}
          <path d="M8 4v6" />
          <path d="M11.5 4v6" />
          <path d="M15 4v6" />
          <path d="M8 10a3.5 3.5 0 0 0 7 0" />
          <path d="M11.5 10v18" />
          {/* Faca — monoline curva (lâmina + cabo numa linha só) */}
          <path d="M23 4c-2 3-3 6-3 9 0 1.5.7 2.5 2 2.5h.5v12.5" />
        </svg>);

    case 'beverage': // copo (segmento Bebidas)
      return <svg {...s} viewBox="0 0 32 32"><path d="M9 6h14l-2 20H11L9 6z" /><path d="M10 12h12" /></svg>;
    case 'metal': // engrenagem clássica — 8 dentes + furo central alinhado
      return (
        <svg {...s} viewBox="0 0 32 32">
          <path d="M14 2h4v3l3 1.2 2.1-2.1 2.8 2.8L23.8 9l1.2 3h3v4h-3l-1.2 3 2.1 2.1-2.8 2.8-2.1-2.1L18 23v3h-4v-3l-3-1.2-2.1 2.1-2.8-2.8L8.2 19 7 16H4v-4h3l1.2-3-2.1-2.1 2.8-2.8L11 7.2l3-1.2z" />
          <circle cx="16" cy="14" r="3.5" />
        </svg>);

    case 'furniture': // C · cama/sofá
      return (
        <svg {...s} viewBox="0 0 32 32">
          <path d="M4 18v-4c0-2 2-4 4-4h16c2 0 4 2 4 4v4" />
          <path d="M2 18h28v6H2zM6 24v3M26 24v3" />
        </svg>);

    case 'chemistry': // A · Erlenmeyer
      return (
        <svg {...s} viewBox="0 0 32 32">
          <path d="M12 4h8v8l6 14c1 2 0 4-2 4H8c-2 0-3-2-2-4l6-14V4z" />
          <path d="M9 20h14" />
        </svg>);

    case 'services': // aperto de mãos limpo — dois antebraços horizontais que se encontram
      return (
        <svg {...s} viewBox="0 0 32 32">
          {/* mão esquerda */}
          <path d="M3 13l5-3 6 2 3 3" />
          <path d="M3 13v4l5 3" />
          {/* mão direita */}
          <path d="M29 13l-5-3-6 2-3 3" />
          <path d="M29 13v4l-5 3" />
          {/* aperto central */}
          <path d="M11 15l4 3 6-3" />
        </svg>);

    case 'transport':
      return <svg {...s} viewBox="0 0 32 32"><rect x="3" y="10" width="14" height="11" rx="1" /><path d="M17 13h6l4 4v4h-10v-8z" /><circle cx="9" cy="23" r="2.5" /><circle cx="22" cy="23" r="2.5" /></svg>;
    case 'retail':
      return <svg {...s} viewBox="0 0 32 32"><path d="M7 11h18l-2 16H9L7 11z" /><path d="M12 11V7a4 4 0 0 1 8 0v4" /></svg>;
    default:
      return null;
  }
}

function Contato() {
  return (
    <section id="contato" style={{ padding: 'clamp(96px, 14vw, 140px) clamp(20px, 5vw, 56px) clamp(72px, 10vw, 100px)', fontFamily: tokens.sans }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <div style={{ fontSize: 12, color: tokens.inkMuted, fontFamily: tokens.mono, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Contato</div>
          <h2 style={{ margin: '20px 0 0', fontSize: 'clamp(40px, 9vw, 120px)', lineHeight: 0.95, letterSpacing: '-0.04em', fontWeight: 500, color: tokens.ink, maxWidth: 1200 }}>
            Conta o problema.<br />
            A gente responde{' '}<span style={{ fontFamily: tokens.serif, fontStyle: 'italic', fontWeight: 500, color: tokens.primary }}>rápido</span>.
          </h2>
        </Reveal>
        <div style={{ marginTop: 'clamp(48px, 8vw, 80px)', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 'clamp(32px, 6vw, 80px)', alignItems: 'stretch' }}>
          <Reveal delay={120} style={{ display: 'flex' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
              <ContactCard label="E-mail" value="contato@assessortech.com.br" href="mailto:contato@assessortech.com.br" icon="mail" />
              <ContactCard label="Telefone" value="54 3196 8474" href="tel:+555431968474" icon="phone" />
              <ContactCard label="WhatsApp" value="Conversar agora" href="https://api.whatsapp.com/send?1=pt_BR&phone=555431968474" icon="whatsapp" />
              <ContactCard label="Endereço" value={<>Rua Rio Branco, 1620, Sala 22 · Bairro Aparecida · Flores da Cunha · RS</>} href="https://www.google.com/maps/search/?api=1&query=-29.0305745,-51.1887997&query_place_id=ChIJVa8D6Q2aHpURYL0sZNKPqUw" icon="map" />
            </div>
          </Reveal>
          <Reveal delay={200} style={{ display: 'flex' }}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>);

}

function ContactIcon({ name, color, size = 20 }) {
  const s = { width: size, height: size, fill: 'none', stroke: color, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'mail':
      return <svg {...s} viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>;
    case 'phone':
      return <svg {...s} viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>;
    case 'whatsapp':
      // ícone WhatsApp filled (mantemos como path com fill)
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-label="WhatsApp">
          <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26L3.474 19.5l3.18-1.307zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.521.074-.794.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
        </svg>
      );
    case 'map':
      return <svg {...s} viewBox="0 0 24 24"><path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z" /><circle cx="12" cy="9" r="2.5" /></svg>;
    default:
      return null;
  }
}

function ContactCard({ label, value, href, icon }) {
  const [hover, setHover] = React.useState(false);
  const Tag = href ? 'a' : 'div';
  return (
    <Tag
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      target={href && href.startsWith('http') ? '_blank' : undefined}
      rel={href && href.startsWith('http') ? 'noopener noreferrer' : undefined}
      style={{
        flex: 1,
        padding: '20px 24px',
        border: `1px solid ${hover ? tokens.accent : tokens.rule}`,
        borderRadius: 8,
        background: hover ? tokens.card : tokens.paper,
        color: tokens.ink,
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        transition: 'all .2s',
        cursor: href ? 'pointer' : 'default',
        transform: hover && href ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hover ? `0 8px 22px -10px ${tokens.accent}55` : 'none',
        position: 'relative',
      }}>
      {icon && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          width: 36, height: 36, borderRadius: 999,
          background: 'transparent', flexShrink: 0,
          transition: 'color .2s',
        }}>
          <ContactIcon name={icon} color={hover ? tokens.accent : tokens.inkMuted} size={20} />
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, flex: 1 }}>
        <div style={{
          fontSize: 11, fontFamily: tokens.mono, letterSpacing: '0.08em', textTransform: 'uppercase',
          color: tokens.inkMuted,
        }}>{label}</div>
        <div style={{
          fontSize: 16, lineHeight: 1.35, letterSpacing: '-0.01em',
          color: 'inherit', fontWeight: 500,
        }}>
          {value}
        </div>
      </div>
    </Tag>);

}

// Web3Forms access key — endpoint público, OK ficar exposto.
const WEB3FORMS_KEY = '2adf276b-1996-44b2-9bb3-645d14bb9f6f';

function ContactForm() {
  const [status, setStatus] = React.useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = React.useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMsg(json.message || 'Não foi possível enviar. Tente novamente.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg('Falha de conexão. Tente novamente em instantes.');
    }
  };

  if (status === 'success') {
    return (
      <div style={{
        flex: 1,
        padding: 32, background: tokens.card, border: `1px solid ${tokens.rule}`, borderRadius: 8,
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start',
        gap: 16
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 999,
          background: `${tokens.accent}25`,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5e8a1f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 style={{
          margin: 0, fontSize: 26, fontWeight: 500, color: tokens.ink, letterSpacing: '-0.02em'
        }}>Mensagem enviada.</h3>
        <p style={{ margin: 0, color: tokens.inkSoft, fontSize: 16, lineHeight: 1.5 }}>
          Recebemos seu contato e respondemos em breve. Obrigado.
        </p>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        flex: 1,
        padding: 32, background: tokens.card, border: `1px solid ${tokens.rule}`, borderRadius: 8,
        display: 'flex', flexDirection: 'column', gap: 20
      }}>
      {/* Web3Forms */}
      <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
      <input type="hidden" name="subject" value="Novo contato pelo site · AssessorTech" />
      <input type="hidden" name="from_name" value="Site AssessorTech" />
      {/* Honeypot anti-bot */}
      <input type="checkbox" name="botcheck" tabIndex={-1} style={{ display: 'none' }} />

      <FormField label="Nome" name="nome" placeholder="Como podemos te chamar?" required />
      <FormField label="Empresa" name="empresa" placeholder="Nome da sua empresa" />
      <FormField label="E-mail" name="email" placeholder="seuemail@empresa.com.br" type="email" required />
      <FormField label="Conta pra gente" name="mensagem" placeholder="Como podemos ajudar sua empresa?" textarea required />

      {status === 'error' && (
        <div style={{
          padding: '12px 16px',
          background: 'rgba(179,67,58,.08)',
          border: '1px solid rgba(179,67,58,.25)',
          borderRadius: 6,
          fontSize: 14,
          color: '#b3433a',
          lineHeight: 1.4
        }}>
          {errorMsg}
        </div>
      )}

      <button type="submit"
        disabled={sending}
        style={{
          marginTop: 8, padding: '14px 22px',
          background: sending ? tokens.inkMuted : tokens.ink,
          color: tokens.paper,
          border: 'none', borderRadius: 999, fontSize: 15, fontWeight: 500, fontFamily: tokens.sans,
          cursor: sending ? 'wait' : 'pointer', transition: 'background .15s'
        }}
        onMouseEnter={(e) => { if (!sending) e.currentTarget.style.background = tokens.primary; }}
        onMouseLeave={(e) => { if (!sending) e.currentTarget.style.background = tokens.ink; }}>
        {sending ? 'Enviando…' : 'Enviar mensagem'}
      </button>
    </form>);

}

function FormField({ label, name, placeholder, type = 'text', textarea, required }) {
  const [focus, setFocus] = React.useState(false);
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{
        fontSize: 12, fontFamily: tokens.mono, letterSpacing: '0.06em', textTransform: 'uppercase',
        color: focus ? tokens.primary : tokens.inkMuted, transition: 'color .15s'
      }}>
        {label}{required && <span style={{ color: tokens.primary, marginLeft: 4 }}>*</span>}
      </span>
      <Tag
        name={name}
        type={textarea ? undefined : type}
        placeholder={placeholder}
        required={required}
        rows={textarea ? 4 : undefined}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          padding: '12px 0',
          border: 'none', borderBottom: `1px solid ${focus ? tokens.primary : tokens.rule}`,
          background: 'transparent', outline: 'none',
          fontSize: 16, color: tokens.ink, fontFamily: tokens.sans,
          resize: textarea ? 'vertical' : 'none',
          transition: 'border-color .15s'
        }} />
    </label>);

}

// ─── Página inteira V1 ──────────────────────────────────────────
function Home() {
  return (
    <div data-screen-label="AssessorTech" style={{
      background: tokens.paper, color: tokens.ink, fontFamily: tokens.sans,
      minHeight: '100vh', overflowX: 'clip', position: 'relative'
    }}>
      <Nav />
      <Hero />
      <Manifesto />
      <Conexoes />
      <Diferenciais />
      <Metodologia />
      <Beneficios />
      <Segmentos />
      <Contato />
      <Footer />
    </div>);

}

Object.assign(window, {
  Home,
  Hero, HeroMockup,
  Conexoes,
  Clientes,
  Manifesto, Stat,
  Diferenciais, DiffCard,
  Metodologia, FlowIcon, Step,
  Beneficios, BenIcon,
  Segmentos, SegCard, SegIcon,
  Contato, ContactIcon, ContactCard, ContactForm, FormField,
});
