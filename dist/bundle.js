// AssessorTech site — bundle de produção
// Gerado a partir dos .jsx em site/. Não editar à mão.


// ─── site/shared.jsx ─────────────────────────────────────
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
const useReveal = (threshold = 0.15) => {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true);
        obs.disconnect();
      }
    }, {
      threshold
    });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, shown];
};
function Reveal({
  children,
  delay = 0,
  y = 24,
  as = 'div',
  style,
  className
}) {
  const [ref, shown] = useReveal();
  const Tag = as;
  return React.createElement(Tag, {
    ref: ref,
    className: className,
    style: {
      opacity: shown ? 1 : 0,
      transform: shown ? 'translateY(0)' : `translateY(${y}px)`,
      transition: `opacity .9s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform .9s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      ...style
    }
  }, children);
}
function CountUp({
  to,
  duration = 1400,
  suffix = '',
  prefix = ''
}) {
  const [ref, shown] = useReveal(0.4);
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    if (!shown) return;
    const start = performance.now();
    let raf;
    const tick = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setV(to * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, to, duration]);
  const display = Number.isInteger(to) ? Math.round(v) : v.toFixed(1);
  return React.createElement("span", {
    ref: ref
  }, prefix, display, suffix);
}
function AssessorLogo({
  size = 28
}) {
  return React.createElement("img", {
    src: "site/img/logo.png",
    alt: "AssessorTech",
    width: size,
    height: size,
    style: {
      display: 'block'
    }
  });
}
Object.assign(window, {
  tokens,
  useReveal,
  Reveal,
  CountUp,
  AssessorLogo,
});

// ─── site/nav.jsx ─────────────────────────────────────
function Nav({
  page = 'home'
}) {
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const navRef = React.useRef(null);
  const [navH, setNavH] = React.useState(0);
  React.useEffect(() => {
    const measure = () => { if (navRef.current) setNavH(navRef.current.offsetHeight); };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [scrolled, menuOpen]);
  React.useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y > last && y > 120) setHidden(true);else if (y < last) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  React.useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [menuOpen]);
  const links = ['Diferenciais', 'Metodologia', 'Segmentos', 'Contato'];
  const onHome = page === 'home';
  const onProjetos = page === 'projetos';
  const homeBase = onHome ? '' : 'index.html';
  const logoHref = onHome ? '#top' : 'index.html#top';
  const closeMenu = () => setMenuOpen(false);
  return React.createElement(React.Fragment, null, React.createElement("nav", {
    ref: navRef,
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '14px clamp(18px, 5vw, 56px)',
      background: (scrolled && !menuOpen) ? 'rgba(255,255,255,.85)' : tokens.card,
      backdropFilter: (scrolled && !menuOpen) ? 'saturate(160%) blur(14px)' : 'none',
      WebkitBackdropFilter: (scrolled && !menuOpen) ? 'saturate(160%) blur(14px)' : 'none',
      borderBottom: (scrolled || menuOpen) ? `1px solid ${tokens.rule}` : '1px solid transparent',
      transform: hidden && !menuOpen ? 'translateY(-100%)' : 'translateY(0)',
      transition: 'transform .3s cubic-bezier(.2,.7,.2,1), background .25s ease, border-color .25s ease, backdrop-filter .25s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontFamily: tokens.sans
    }
  }, React.createElement("a", {
    href: logoHref,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      textDecoration: 'none',
      color: tokens.accent
    }
  }, React.createElement(AssessorLogo, {
    size: 26,
    primary: tokens.primary,
    accent: tokens.accent
  }), React.createElement("span", {
    style: {
      fontSize: 16,
      letterSpacing: '-0.01em',
      fontWeight: 500
    }
  }, "AssessorTech")), React.createElement("div", {
    className: "nav-links",
    style: {
      display: 'flex',
      gap: 'clamp(12px, 2.5vw, 32px)',
      alignItems: 'center'
    }
  }, links.map(l => React.createElement("a", {
    key: l,
    href: `${homeBase}#${l.toLowerCase()}`,
    style: {
      fontSize: 14,
      color: tokens.inkSoft,
      textDecoration: 'none',
      transition: 'color .15s'
    },
    onMouseEnter: e => e.currentTarget.style.color = tokens.ink,
    onMouseLeave: e => e.currentTarget.style.color = tokens.inkSoft
  }, l)), React.createElement("a", {
    href: "projetos.html",
    style: {
      position: 'relative',
      fontSize: 14,
      fontWeight: 500,
      padding: '9px 16px',
      borderRadius: 999,
      background: onProjetos ? tokens.primary : tokens.ink,
      color: tokens.paper,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      transition: 'transform .15s, background .15s'
    },
    onMouseEnter: e => {
      if (!onProjetos) {
        e.currentTarget.style.background = tokens.primary;
      }
      e.currentTarget.style.transform = 'translateY(-1px)';
    },
    onMouseLeave: e => {
      if (!onProjetos) {
        e.currentTarget.style.background = tokens.ink;
      }
      e.currentTarget.style.transform = 'translateY(0)';
    }
  }, onProjetos && React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: tokens.accent,
      display: 'inline-block'
    }
  }), "Projetos ", !onProjetos && '→')), React.createElement("button", {
    className: "nav-burger",
    "aria-label": menuOpen ? 'Fechar menu' : 'Abrir menu',
    "aria-expanded": menuOpen,
    onClick: () => setMenuOpen(o => !o),
    style: {
      display: 'none',
      background: 'transparent',
      border: 'none',
      padding: 8,
      margin: -8,
      cursor: 'pointer',
      color: tokens.ink,
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  }, menuOpen
     ? React.createElement(React.Fragment, null,
         React.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
         React.createElement("line", { x1: "6", y1: "18", x2: "18", y2: "6" }))
     : React.createElement(React.Fragment, null,
         React.createElement("line", { x1: "4", y1: "7", x2: "20", y2: "7" }),
         React.createElement("line", { x1: "4", y1: "12", x2: "20", y2: "12" }),
         React.createElement("line", { x1: "4", y1: "17", x2: "20", y2: "17" }))))),
    menuOpen && React.createElement("div", {
      role: "dialog",
      "aria-modal": "true",
      style: {
        position: 'fixed',
        top: navH,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 40,
        background: tokens.card,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: tokens.sans,
        animation: 'navMenuIn .22s cubic-bezier(.2,.7,.2,1)',
        overflowY: 'auto'
      }
    }, React.createElement("style", null, `
            @keyframes navMenuIn {
              from { opacity: 0; transform: translateY(-8px); }
              to   { opacity: 1; transform: translateY(0); }
            }
          `),
      React.createElement("div", {
        style: {
          padding: 'clamp(20px, 5vw, 40px) clamp(20px, 5vw, 56px) clamp(32px, 8vw, 64px)',
          display: 'flex',
          flexDirection: 'column'
        }
      }, links.map((l, i) => React.createElement("a", {
        key: l,
        href: `${homeBase}#${l.toLowerCase()}`,
        onClick: closeMenu,
        style: {
          fontSize: 'clamp(28px, 7.5vw, 40px)',
          fontWeight: 500,
          letterSpacing: '-0.02em',
          color: tokens.ink,
          textDecoration: 'none',
          padding: '18px 0',
          borderTop: i === 0 ? 'none' : `1px solid ${tokens.rule}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }
      }, React.createElement("span", null, l), React.createElement("span", {
        style: {
          color: tokens.inkMuted,
          fontSize: 22,
          fontFamily: tokens.serif,
          fontStyle: 'italic'
        }
      }, "\u2197"))), React.createElement("a", {
        href: "projetos.html",
        onClick: closeMenu,
        style: {
          fontSize: 'clamp(28px, 7.5vw, 40px)',
          fontWeight: 500,
          letterSpacing: '-0.02em',
          color: tokens.primary,
          textDecoration: 'none',
          padding: '18px 0',
          borderTop: `1px solid ${tokens.rule}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }
      }, React.createElement("span", {
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12
        }
      }, onProjetos && React.createElement("span", {
        "aria-hidden": "true",
        style: {
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: tokens.accent,
          display: 'inline-block'
        }
      }), "Projetos"), React.createElement("span", {
        style: {
          color: tokens.primary,
          fontSize: 22,
          fontFamily: tokens.serif,
          fontStyle: 'italic'
        }
      }, "\u2197")))));
}
Object.assign(window, {
  Nav
});

// ─── site/footer.jsx ─────────────────────────────────────
function Footer() {
  return React.createElement("footer", {
    style: {
      padding: 'clamp(32px, 6vw, 48px) clamp(20px, 5vw, 56px) clamp(28px, 5vw, 40px)',
      borderTop: `1px solid ${tokens.rule}`,
      fontFamily: tokens.sans,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 24
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, React.createElement(AssessorLogo, {
    size: 20,
    primary: tokens.primary,
    accent: tokens.accent
  }), React.createElement("span", {
    style: {
      fontSize: 13,
      color: tokens.inkMuted
    }
  }, "\xA9 AssessorTech \xB7 Business Intelligence \xB7 Desde 2019")), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, React.createElement("a", {
    href: "privacidade.html",
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.sans,
      textDecoration: 'none',
      letterSpacing: '0.01em',
      transition: 'color .15s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.color = tokens.ink;
    },
    onMouseLeave: e => {
      e.currentTarget.style.color = tokens.inkMuted;
    }
  }, "Pol\xEDtica de privacidade"), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, React.createElement("a", {
    href: "https://www.instagram.com/assessortech_bi/",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Instagram",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: tokens.inkMuted,
      transition: 'color .15s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.color = tokens.ink;
    },
    onMouseLeave: e => {
      e.currentTarget.style.color = tokens.inkMuted;
    }
  }, React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "5"
  }), React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), React.createElement("circle", {
    cx: "17.5",
    cy: "6.5",
    r: "1",
    fill: "currentColor"
  }))), React.createElement("a", {
    href: "https://www.linkedin.com/company/assessortech/",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "LinkedIn",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: tokens.inkMuted,
      transition: 'color .15s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.color = tokens.ink;
    },
    onMouseLeave: e => {
      e.currentTarget.style.color = tokens.inkMuted;
    }
  }, React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, React.createElement("path", {
    d: "M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"
  }))))));
}
Object.assign(window, {
  Footer
});

// ─── site/home.jsx ─────────────────────────────────────
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Hero() {
  return React.createElement("section", {
    id: "top",
    style: {
      padding: 'clamp(40px, 6vw, 64px) clamp(20px, 5vw, 56px) clamp(72px, 12vw, 120px)',
      position: 'relative',
      overflow: 'hidden',
      background: tokens.card,
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      backgroundImage: `linear-gradient(to right, rgba(14,17,22,.03) 1px, transparent 1px),
                          linear-gradient(to bottom, rgba(14,17,22,.03) 1px, transparent 1px)`,
      backgroundSize: '80px 80px',
      backgroundPosition: 'center top',
      WebkitMaskImage: 'linear-gradient(180deg, black, black 60%, transparent 100%)',
      maskImage: 'linear-gradient(180deg, black, black 60%, transparent 100%)'
    }
  }), React.createElement("style", null, `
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
          background: #3374BB;
          color: #fff;
          border: none;
          transition: transform .2s;
        }

        @keyframes cueBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
        .hero-scroll-cue { animation: cueBob 1.6s ease-in-out infinite; }
        .hero-scroll-cue svg:nth-child(2) { margin-top: -5px; opacity: .5; }
      `), React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      position: 'relative'
    }
  }, React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: 'clamp(64px, 8.5vw, 132px)',
      lineHeight: 0.92,
      letterSpacing: '-0.04em',
      fontWeight: 500,
      color: tokens.ink
    }
  }, [{
    t: 'Intelig\xEAncia'
  }, {
    t: 'de'
  }, {
    t: 'dados',
    br: true
  }, {
    t: 'com'
  }, {
    t: 'experi\xEAncia',
    italic: true,
    br: true
  }, {
    t: 'de'
  }, {
    t: 'neg\xF3cio.'
  }].map((w, i) => React.createElement(React.Fragment, {
    key: i
  }, React.createElement("span", {
    className: "hero-word"
  }, React.createElement("span", {
    style: Object.assign({
      animationDelay: `${0.15 + i * 0.09}s`
    }, w.italic ? {
      fontFamily: tokens.serif,
      fontStyle: 'italic',
      color: tokens.primary,
      fontWeight: 500
    } : {})
  }, w.t)), ' ', w.br && React.createElement("br", {
    className: "hero-br"
  })))), React.createElement("div", {
    className: "hero-fade",
    style: {
      marginTop: 'clamp(32px, 5vw, 56px)',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 'clamp(28px, 6vw, 80px)',
      alignItems: 'end'
    }
  }, React.createElement("p", {
    style: {
      fontSize: 'clamp(15px, 3.8vw, 22px)',
      lineHeight: 1.45,
      color: tokens.inkSoft,
      maxWidth: 620,
      margin: 0,
      letterSpacing: '-0.005em'
    }
  }, "Traduzimos a regra do seu neg\xF3cio em dashboards e indicadores que apoiam decis\xE3o. Independente do sistema, buscamos os dados e devolvemos o n\xFAmero que importa. Sem projetos longos, em pequenas entregas constantes."), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, React.createElement("a", {
    href: "projetos.html",
    className: "projetos-cta",
    style: {
      fontSize: 17,
      fontWeight: 500,
      padding: '17px 30px',
      borderRadius: 999,
      textDecoration: 'none'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 14px 28px -10px rgba(51,116,187,.55)';
      e.currentTarget.style.background = tokens.primaryDeep;
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.background = tokens.primary;
    }
  }, "Nossos projetos"), React.createElement("a", {
    href: "#contato",
    style: {
      fontSize: 17,
      fontWeight: 500,
      padding: '17px 30px',
      borderRadius: 999,
      background: 'transparent',
      color: tokens.ink,
      textDecoration: 'none',
      border: `1px solid ${tokens.rule}`,
      transition: 'transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s, background .15s, border-color .15s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.background = tokens.card;
      e.currentTarget.style.borderColor = 'rgba(14,17,22,.28)';
      e.currentTarget.style.boxShadow = '0 14px 28px -12px rgba(14,17,22,.28)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.background = 'transparent';
      e.currentTarget.style.borderColor = tokens.rule;
      e.currentTarget.style.boxShadow = 'none';
    }
  }, "Falar com a gente"))), React.createElement("a", {
    href: "#sobre",
    className: "hero-scroll-cue",
    "aria-label": "Rolar para ver mais",
    style: {
      display: 'none',
      margin: '30px auto 0',
      width: 'fit-content',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 1,
      color: tokens.primary,
      textDecoration: 'none'
    }
  }, React.createElement("svg", {
    width: "32",
    height: "18",
    viewBox: "0 0 24 14",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M4 3l8 7 8-7"
  })), React.createElement("svg", {
    width: "32",
    height: "18",
    viewBox: "0 0 24 14",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M4 3l8 7 8-7"
  })))));
}
function HeroMockup() {
  const bars = [40, 58, 44, 49, 62, 54, 66, 69, 88, 100, 83, 92];
  return React.createElement("div", {
    className: "dash-mock",
    style: {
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
    }
  }, React.createElement("div", {
    style: {
      borderRight: `1px solid ${tokens.rule}`,
      paddingRight: 24
    }
  }, React.createElement("div", {
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.mono,
      letterSpacing: '0.06em',
      textTransform: 'uppercase'
    }
  }, "Receita \xB7 YTD"), React.createElement("div", {
    className: "dash-kpi-num",
    style: {
      fontSize: 42,
      letterSpacing: '-0.03em',
      fontWeight: 600,
      marginTop: 6,
      color: tokens.ink
    }
  }, "R$ ", React.createElement(CountUp, {
    to: 48.2,
    suffix: "M",
    duration: 3000
  })), React.createElement("div", {
    style: {
      display: 'inline-block',
      fontSize: 13,
      color: tokens.accent === '#97C93B' ? '#5e8a1f' : tokens.accent,
      marginTop: 8,
      fontWeight: 600,
      background: 'rgba(151,201,59,.16)',
      padding: '4px 10px',
      borderRadius: 999
    }
  }, "\u2191 12,4% vs. ano anterior"), React.createElement("svg", {
    viewBox: "0 0 240 60",
    style: {
      width: '100%',
      marginTop: 18
    }
  }, React.createElement("path", {
    d: "M0,55 C3.64,52.65 14.55,41.42 21.82,40.9 C29.09,40.38 36.37,50.69 43.64,51.87 C50.91,53.05 58.18,50.3 65.45,47.95 C72.72,45.6 80,38.42 87.27,37.77 C94.54,37.12 101.82,44.55 109.09,44.03 C116.36,43.51 123.64,36.59 130.91,34.63 C138.18,32.67 145.46,35.15 152.73,32.28 C160,29.41 167.28,21.45 174.55,17.4 C181.82,13.35 189.09,7.35 196.36,8 C203.63,8.65 210.91,20.27 218.18,21.32 C225.45,22.37 236.36,15.45 240,14.27",
    fill: "none",
    stroke: tokens.primary,
    strokeWidth: "2"
  }), React.createElement("path", {
    d: "M0,55 C3.64,52.65 14.55,41.42 21.82,40.9 C29.09,40.38 36.37,50.69 43.64,51.87 C50.91,53.05 58.18,50.3 65.45,47.95 C72.72,45.6 80,38.42 87.27,37.77 C94.54,37.12 101.82,44.55 109.09,44.03 C116.36,43.51 123.64,36.59 130.91,34.63 C138.18,32.67 145.46,35.15 152.73,32.28 C160,29.41 167.28,21.45 174.55,17.4 C181.82,13.35 189.09,7.35 196.36,8 C203.63,8.65 210.91,20.27 218.18,21.32 C225.45,22.37 236.36,15.45 240,14.27 L240,60 L0,60 Z",
    fill: tokens.primary,
    fillOpacity: "0.08"
  }))), React.createElement("div", {
    style: {
      borderRight: `1px solid ${tokens.rule}`,
      paddingRight: 24,
      display: 'flex',
      flexDirection: 'column'
    }
  }, React.createElement("div", {
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.mono,
      letterSpacing: '0.06em',
      textTransform: 'uppercase'
    }
  }, "Margem por M\xEAs"), React.createElement("div", {
    className: "dash-bars",
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 6,
      height: 130,
      marginTop: 'auto'
    }
  }, bars.map((h, i) => React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      height: `${h}%`,
      background: i === 9 ? tokens.primary : i === 11 ? tokens.accent : 'rgba(51,116,187,.18)',
      borderRadius: '3px 3px 0 0',
      transition: 'opacity .2s'
    }
  }))), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 10,
      fontSize: 10,
      color: tokens.inkMuted,
      fontFamily: tokens.mono
    }
  }, React.createElement("span", null, "JAN"), React.createElement("span", null, "ABR"), React.createElement("span", null, "JUL"), React.createElement("span", null, "OUT"), React.createElement("span", null, "DEZ"))), React.createElement("div", null, React.createElement("div", {
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.mono,
      letterSpacing: '0.06em',
      textTransform: 'uppercase'
    }
  }, "INDICADORES"), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: 12
    }
  }, [['Receita – mês atual', 'R$ 5,1M', 'up'], ['Ticket médio', 'R$ 2.581', 'up'], ['Margem bruta', '38,4%', 'up'], ['Clientes ativos', '1.248', 'flat'], ['Novos clientes', '67', 'flat']].map(([label, val, dir]) => React.createElement("div", {
    key: label,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 0',
      borderBottom: `1px solid ${tokens.rule}`,
      fontSize: 14
    }
  }, React.createElement("span", {
    style: {
      color: tokens.inkSoft
    }
  }, label), React.createElement("span", {
    style: {
      fontFamily: tokens.mono,
      color: label === 'Margem bruta' ? '#5e8a1f' : tokens.ink,
      fontSize: 13,
      fontWeight: 500
    }
  }, val))))));
}
function Conexoes() {
  const sistemas = [{
    nome: 'Senior',
    slug: 'senior',
    logo: true
  }, {
    nome: 'Promob',
    slug: 'promob',
    logo: true
  }, {
    nome: 'Focco',
    slug: 'focco',
    logo: true
  }, {
    nome: 'TOTVS Protheus',
    slug: 'protheus',
    logo: true
  }, {
    nome: 'TOTVS Datasul',
    slug: 'datasul',
    logo: true
  }, {
    nome: 'Metadados',
    slug: 'metadados',
    logo: true
  }, {
    nome: 'Domínio',
    slug: 'dominio',
    logo: true
  }, {
    nome: 'JB Software',
    slug: 'jb-software',
    logo: true
  }, {
    nome: 'Bling',
    slug: 'bling',
    logo: true
  }, {
    nome: 'Ahead',
    slug: 'ahead',
    logo: true
  }, {
    nome: 'TDS',
    slug: 'tds',
    logo: true
  }, {
    nome: 'AT Info',
    slug: 'atinfo',
    logo: true
  }, {
    nome: 'Teknisa',
    slug: 'teknisa',
    logo: true
  }, {
    nome: 'Decisão',
    slug: 'decisao',
    logo: true
  }, {
    nome: 'Softbyte',
    slug: 'softbyte',
    logo: true
  }, {
    nome: 'CRM Simples',
    slug: 'crm-simples',
    logo: true
  }, {
    nome: 'Ploomes',
    slug: 'ploomes',
    logo: true
  }, {
    nome: 'Otimizy',
    slug: 'otimizy',
    logo: true
  }, {
    nome: 'Movidesk',
    slug: 'movidesk',
    logo: true
  }, {
    nome: '+ outros',
    slug: 'mais',
    mais: true
  }];
  return React.createElement("section", {
    id: "conexoes",
    style: {
      padding: 'clamp(80px, 12vw, 120px) clamp(20px, 5vw, 56px)',
      borderTop: `1px solid ${tokens.rule}`,
      borderBottom: `1px solid ${tokens.rule}`,
      background: tokens.card,
      fontFamily: tokens.sans
    }
  }, React.createElement("style", null, `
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
      `), React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, React.createElement(Reveal, null, React.createElement("div", {
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.mono,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, "Conex\xF5es"), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 'clamp(20px, 4vw, 48px)',
      flexWrap: 'wrap',
      marginTop: 14
    }
  }, React.createElement("p", {
    style: {
      fontSize: 'clamp(17px, 4.2vw, 22px)',
      lineHeight: 1.35,
      margin: 0,
      color: tokens.ink,
      letterSpacing: '-0.01em',
      overflowWrap: 'break-word',
      maxWidth: 640
    }
  }, "Qualquer sistema. Qualquer fonte.", ' ', React.createElement("span", {
    style: {
      color: tokens.inkSoft
    }
  }, "Garimpamos o dado onde ele estiver.")))), React.createElement(Reveal, {
    delay: 120
  }, React.createElement("div", {
    className: "sys-grid",
    style: {
      marginTop: 'clamp(40px, 6vw, 64px)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
      borderTop: `1px solid ${tokens.rule}`,
      borderLeft: `1px solid ${tokens.rule}`
    }
  }, sistemas.map((s, i) => React.createElement("div", {
    key: i,
    className: s.mais ? "sys-cell sys-cell--mais" : "sys-cell",
    title: s.nome,
    style: {
      borderRight: `1px solid ${tokens.rule}`,
      borderBottom: `1px solid ${tokens.rule}`,
      height: 'clamp(96px, 12vw, 124px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px 20px'
    }
  }, s.mais ? React.createElement("span", {
    className: "sys-mais"
  }, "+ outros sistemas") : s.logo ? React.createElement("img", {
    src: `site/img/sistemas/logo-${s.slug}.png`,
    alt: s.nome
  }) : React.createElement("span", {
    className: "sys-name"
  }, s.nome))))), React.createElement(Reveal, {
    delay: 200
  }, React.createElement("div", {
    style: {
      marginTop: 'clamp(28px, 4vw, 40px)',
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'clamp(14px, 3vw, 16px)',
      lineHeight: 1.4,
      color: tokens.inkSoft,
      letterSpacing: '-0.005em'
    }
  }, "N\xE3o achou o seu aqui? N\xE3o tem problema,"), React.createElement("a", {
    href: "#contato",
    style: {
      fontSize: 'clamp(14px, 3vw, 16px)',
      fontWeight: 500,
      color: tokens.primary,
      textDecoration: 'none',
      letterSpacing: '-0.005em',
      borderBottom: `1px solid ${tokens.primary}`,
      paddingBottom: 1
    }
  }, "fale com a gente")))));
}
function Clientes() {
  const logos = [{
    slug: 'giordani',
    nome: 'Giordani Turismo'
  }, {
    slug: 'chandon',
    nome: 'Chandon'
  }, {
    slug: 'tecnovin',
    nome: 'Tecnovin'
  }, {
    slug: 'alumiconte',
    nome: 'Alumiconte'
  }, {
    slug: 'caderode',
    nome: 'Caderode'
  }, {
    slug: 'robopac',
    nome: 'Robopac'
  }, {
    slug: 'bepo',
    nome: 'Bepo'
  }, {
    slug: 'ultragaz',
    nome: 'Ultragaz'
  }, {
    slug: 'neogas',
    nome: 'NEOgas'
  }, {
    slug: 'gebb-work',
    nome: 'Gebb Work'
  }, {
    slug: 'toli',
    nome: 'Toli Distribuidora'
  }, {
    slug: 'ramarim',
    nome: 'Calçados Ramarim'
  }, {
    slug: 'rexfort',
    nome: 'Rexfort'
  }, {
    slug: 'jopemar',
    nome: 'Jopemar'
  }, {
    slug: 'express',
    nome: 'Express Restaurantes'
  }, {
    slug: 'fva',
    nome: 'FVA'
  }, {
    slug: 'sular',
    nome: 'Sular Móveis'
  }, {
    slug: 'irapuru',
    nome: 'Irapuru Transportes'
  }, {
    slug: 'control-tech',
    nome: 'Control Tech'
  }];
  const logosLoop = [...logos, ...logos];
  const maskRef = React.useRef(null);
  const trackRef = React.useRef(null);
  React.useEffect(() => {
    const mask = maskRef.current;
    const track = trackRef.current;
    if (!mask || !track) return;
    const items = Array.from(track.querySelectorAll('.logo-item'));
    const STEPS = [[0, 1.20, 6]];
    const DRAG_SENS = 0.275;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const AUTO = reduce ? 0 : 0.4;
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
      if (dragging) {} else if (Math.abs(velocity) > 0.15) { offset += velocity; velocity *= 0.93; } else { velocity = 0; if (!inBand) offset -= AUTO; }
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
      if (inBand && !now) resetScale();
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
  return React.createElement("div", {
    id: "clientes",
    style: {
      marginTop: '40px',
      fontFamily: tokens.sans
    }
  }, React.createElement("style", null, `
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
      `), React.createElement(Reveal, null, React.createElement("p", {
    style: {
      margin: '0 0 clamp(24px, 3.5vw, 36px)',
      fontSize: 19,
      lineHeight: 1.55,
      color: tokens.inkSoft
    }
  }, "Empresas que confiam em nosso trabalho:")), React.createElement("div", {
    className: "logos-mask",
    ref: maskRef
  }, React.createElement("div", {
    className: "logos-track",
    ref: trackRef
  }, logosLoop.map((logo, i) => React.createElement("div", {
    key: `${logo.slug}-${i}`,
    className: "logo-item",
    title: logo.nome
  }, React.createElement("img", {
    src: `site/img/clientes/logo-${logo.slug}.png`,
    alt: logo.nome
  }))))));
}
function Manifesto() {
  const kpis = [{
    number: 100,
    suffix: '+',
    label: 'Clientes atendidos'
  }, {
    number: 30,
    suffix: '+',
    label: 'Sistemas integrados'
  }];
  const strong = t => React.createElement("strong", {
    style: {
      fontWeight: 600,
      color: tokens.ink
    }
  }, t);
  return React.createElement("section", {
    id: "sobre",
    style: {
      padding: 'clamp(96px, 14vw, 160px) clamp(20px, 5vw, 56px) clamp(80px, 12vw, 140px)',
      background: tokens.paper,
      borderTop: `1px solid ${tokens.rule}`,
      borderBottom: `1px solid ${tokens.rule}`,
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, React.createElement(Reveal, null, React.createElement("div", {
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.mono,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, "Sobre n\xF3s")), React.createElement(Reveal, {
    delay: 120
  }, React.createElement("h2", {
    style: {
      margin: '24px 0 0',
      fontSize: 'clamp(40px, 5.6vw, 84px)',
      lineHeight: 1.02,
      letterSpacing: '-0.03em',
      fontWeight: 500,
      color: tokens.ink,
      maxWidth: 1100
    }
  }, "Sua empresa tem dados.", React.createElement("br", null), "A gente ", React.createElement("span", {
    style: {
      fontFamily: tokens.serif,
      fontStyle: 'italic',
      fontWeight: 500,
      color: tokens.primary
    }
  }, "traduz"), ' ', "em decis\xF5es que geram ", React.createElement("span", {
    style: {
      textDecoration: 'underline',
      textDecorationColor: tokens.accent,
      textDecorationThickness: 6,
      textUnderlineOffset: 8
    }
  }, "resultados"), ".")), React.createElement(Reveal, {
    delay: 200
  }, React.createElement("div", {
    style: {
      marginTop: 'clamp(40px, 6vw, 64px)',
      position: 'relative'
    }
  }, React.createElement(HeroMockup, null))), React.createElement(Reveal, {
    delay: 280
  }, React.createElement("div", {
    className: "sobre-grid",
    style: {
      marginTop: 'clamp(40px, 6vw, 64px)',
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr',
      gap: 'clamp(32px, 6vw, 80px)',
      alignItems: 'start'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      maxWidth: 660
    }
  }, React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 19,
      lineHeight: 1.55,
      color: tokens.inkSoft
    }
  }, "Desde 2019, atuamos como parceira estrat\xE9gica no desenvolvimento de solu\xE7\xF5es em ", strong('Business Intelligence'), ", com o prop\xF3sito de ", strong('transformar dados em intelig\xEAncia de neg\xF3cios'), "."), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 19,
      lineHeight: 1.55,
      color: tokens.inkSoft
    }
  }, "Nosso trabalho apoia a tomada de decis\xE3o, proporciona uma gest\xE3o mais \xE1gil, aumenta a efici\xEAncia operacional, otimiza recursos e fortalece a competitividade das organiza\xE7\xF5es."), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 19,
      lineHeight: 1.55,
      color: tokens.inkSoft
    }
  }, "Contamos com uma equipe especializada que desenvolve projetos personalizados para transformar dados em ", strong('insights estrat\xE9gicos'), " e entregar ", strong('resultados concretos'), ".")), React.createElement("div", {
    className: "sobre-kpis",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'clamp(22px, 3vw, 34px)'
    }
  }, kpis.map(k => React.createElement("div", {
    key: k.label,
    style: {
      paddingLeft: 18,
      borderLeft: `3px solid ${tokens.accent}`
    }
  }, React.createElement(Stat, {
    number: k.number,
    suffix: k.suffix,
    label: k.label
  })))))), React.createElement(Clientes, null)));
}
function Stat({
  number,
  label,
  suffix = ''
}) {
  return React.createElement("div", null, React.createElement("div", {
    style: {
      fontSize: 'clamp(34px, 6.5vw, 64px)',
      lineHeight: 1,
      letterSpacing: '-0.03em',
      fontWeight: 500,
      color: tokens.ink,
      fontFamily: tokens.sans
    }
  }, typeof number === 'number' ? React.createElement(CountUp, {
    to: number,
    suffix: suffix
  }) : number), React.createElement("div", {
    style: {
      marginTop: 'clamp(6px, 1.2vw, 10px)',
      fontSize: 'clamp(11px, 2vw, 14px)',
      color: tokens.inkSoft
    }
  }, label));
}
function Diferenciais() {
  const items = [{
    n: '01',
    title: 'Bagagem de negócio,\nnão só de código.',
    body: 'Nossos sócios vieram da contabilidade e da implantação de sistemas antes de entrar em BI. Falamos DRE, plano de contas, regime tributário, fechamento. Você não precisa traduzir o problema pra gente.',
    tag: 'POSTURA'
  }, {
    n: '02',
    title: 'Conhecimento real\nde regra industrial.',
    body: 'Atendemos indústrias de vários ramos e sabemos como o chão de fábrica, o financeiro e o fiscal se conectam. A gente entende o que o número significa antes de modelar.',
    tag: 'POSTURA'
  }, {
    n: '03',
    title: 'Pequenas entregas,\nconstantes.',
    body: 'A gente entrega em ciclos curtos. O resultado aparece em semanas, não em meses. Você valida no caminho, sem chegar no fim do projeto e descobrir que precisa mudar tudo.',
    tag: 'RITMO'
  }, {
    n: '04',
    title: 'Atendimento direto\ncom quem executa.',
    body: 'Sem camadas de gerente de conta. Solução desenhada conforme a necessidade da sua operação. Se precisar, vamos até você.',
    tag: 'PROXIMIDADE'
  }];
  return React.createElement("section", {
    id: "diferenciais",
    style: {
      padding: 'clamp(80px, 12vw, 120px) clamp(20px, 5vw, 56px)',
      background: tokens.paper,
      borderTop: `1px solid ${tokens.rule}`,
      borderBottom: `1px solid ${tokens.rule}`,
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, React.createElement(Reveal, null, React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 'clamp(40px, 6vw, 64px)',
      gap: 'clamp(24px, 4vw, 40px)',
      flexWrap: 'wrap'
    }
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.mono,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, "O que nos torna \xFAnicos"), React.createElement("h2", {
    style: {
      margin: '20px 0 0',
      fontSize: 'clamp(40px, 5vw, 72px)',
      lineHeight: 1,
      letterSpacing: '-0.03em',
      fontWeight: 500,
      color: tokens.ink
    }
  }, "Diferenciais que", React.createElement("br", null), "s\xE3o ", React.createElement("span", {
    style: {
      fontFamily: tokens.serif,
      fontStyle: 'italic',
      fontWeight: 500,
      color: "rgb(51, 116, 187)"
    }
  }, "postura"), ", n\xE3o t\xF3picos.")))), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 0,
      borderTop: `1px solid ${tokens.rule}`,
      borderLeft: `1px solid ${tokens.rule}`
    }
  }, items.map((it, i) => React.createElement(DiffCard, _extends({
    key: it.n
  }, it, {
    delay: i * 80
  }))))));
}
function DiffCard({
  n,
  title,
  body,
  tag,
  delay
}) {
  const [hover, setHover] = React.useState(false);
  return React.createElement(Reveal, {
    delay: delay,
    style: {
      height: '100%'
    }
  }, React.createElement("div", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      padding: 'clamp(32px, 5vw, 48px) clamp(24px, 4vw, 40px) clamp(28px, 5vw, 44px)',
      borderRight: `1px solid ${tokens.rule}`,
      borderBottom: `1px solid ${tokens.rule}`,
      background: hover ? tokens.card : tokens.paper,
      transition: 'background .2s',
      position: 'relative',
      minHeight: 380,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, React.createElement("div", {
    style: {
      fontFamily: tokens.serifNumber,
      fontStyle: 'italic',
      fontWeight: 500,
      fontSize: 64,
      lineHeight: 1,
      color: hover ? tokens.primary : tokens.inkMuted,
      transition: 'color .25s'
    }
  }, n)), React.createElement("div", null, React.createElement("h3", {
    style: {
      margin: '40px 0 16px',
      fontSize: 28,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
      fontWeight: 500,
      color: tokens.ink,
      whiteSpace: 'pre-line'
    }
  }, title), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.55,
      color: tokens.inkSoft
    }
  }, body))));
}
function Metodologia() {
  const steps = [{
    n: '01',
    title: 'Levantamento',
    body: 'Compreendemos os objetivos e desafios da sua empresa.',
    icon: 'discover'
  }, {
    n: '02',
    title: 'Modelagem',
    body: 'Estruturamos e organizamos as informações. Limpeza, transformação e modelagem dos dados onde quer que estejam.',
    icon: 'model'
  }, {
    n: '03',
    title: 'Desenvolvimento',
    body: 'Dashboards e relatórios visuais, intuitivos, desenhados para o seu fluxo de decisão.',
    icon: 'build'
  }, {
    n: '04',
    title: 'Validação',
    body: 'Ajustes em conjunto com a equipe do cliente. Iteração rápida até fazer sentido pra quem vai usar.',
    icon: 'validate'
  }, {
    n: '05',
    title: 'Suporte contínuo',
    body: 'Acompanhamento, evolução e aderência da solução ao longo do tempo. A gente fica.',
    icon: 'support'
  }];
  return React.createElement("section", {
    id: "metodologia",
    style: {
      padding: 'clamp(96px, 14vw, 160px) clamp(20px, 5vw, 56px) clamp(80px, 12vw, 140px)',
      background: tokens.card,
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, React.createElement(Reveal, null, React.createElement("div", {
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.mono,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, "Metodologia"), React.createElement("h2", {
    style: {
      margin: '20px 0 0',
      fontSize: 'clamp(40px, 5vw, 72px)',
      lineHeight: 1,
      letterSpacing: '-0.03em',
      fontWeight: 500,
      color: tokens.ink,
      maxWidth: 900
    }
  }, "Cinco passos.", React.createElement("br", null), "Repetidos com ", React.createElement("span", {
    style: {
      fontFamily: tokens.serif,
      fontStyle: 'italic',
      fontWeight: 500,
      color: tokens.primary
    }
  }, "cuidado"), ' ', "em cada projeto.")), React.createElement("div", {
    style: {
      marginTop: 'clamp(48px, 8vw, 80px)',
      display: 'grid',
      gridTemplateColumns: '220px 1fr',
      gap: 0
    }
  }, steps.map((s, i) => React.createElement(Step, _extends({
    key: s.n
  }, s, {
    first: i === 0,
    last: i === steps.length - 1,
    delay: i * 60
  }))))));
}
function FlowIcon({
  name,
  color,
  size = 28
}) {
  const s = {
    width: size,
    height: size,
    fill: 'none',
    stroke: color,
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };
  switch (name) {
    case 'discover':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M4 8h17a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-9l-8 6V8z"
      }), React.createElement("path", {
        d: "M9 12h10M9 16h7"
      }));
    case 'model':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M16 4l12 6-12 6L4 10z"
      }), React.createElement("path", {
        d: "M4 16l12 6 12-6M4 22l12 6 12-6"
      }));
    case 'build':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M11 8l-7 8 7 8M21 8l7 8-7 8M18 6l-4 20"
      }));
    case 'validate':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("circle", {
        cx: "16",
        cy: "16",
        r: "11"
      }), React.createElement("path", {
        d: "M11 16l4 4 6-8"
      }));
    case 'support':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M5 18v-2a11 11 0 0 1 22 0v2"
      }), React.createElement("rect", {
        x: "3",
        y: "18",
        width: "6",
        height: "8",
        rx: "1.5"
      }), React.createElement("rect", {
        x: "23",
        y: "18",
        width: "6",
        height: "8",
        rx: "1.5"
      }));
    default:
      return null;
  }
}
function Step({
  n,
  title,
  body,
  icon,
  first,
  last,
  delay
}) {
  return React.createElement(React.Fragment, null, React.createElement(Reveal, {
    delay: delay,
    style: {
      position: 'relative'
    }
  }, !first && React.createElement("div", {
    className: "step-chev",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      alignItems: 'flex-start',
      paddingLeft: 4,
      paddingTop: 20,
      color: tokens.primary
    }
  }, React.createElement("style", null, `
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
            `), React.createElement("svg", {
    width: "26",
    height: "11",
    viewBox: "0 0 24 10",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M3 2l9 6 9-6"
  })), React.createElement("svg", {
    width: "26",
    height: "11",
    viewBox: "0 0 24 10",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M3 2l9 6 9-6"
  }))), React.createElement("div", {
    style: {
      paddingTop: first ? 38 : 14,
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, React.createElement("div", {
    style: {
      fontFamily: tokens.serifNumber,
      fontStyle: 'italic',
      fontWeight: 500,
      fontSize: 64,
      lineHeight: 1,
      color: tokens.primary,
      letterSpacing: '-0.02em',
      width: 80,
      textAlign: 'left',
      flexShrink: 0
    }
  }, n), React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 10,
      background: `${tokens.primary}10`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, React.createElement(FlowIcon, {
    name: icon,
    color: tokens.primary,
    size: 22
  })))), React.createElement(Reveal, {
    delay: delay + 40
  }, React.createElement("div", {
    style: {
      padding: '32px 0 44px',
      borderTop: `1px solid ${tokens.rule}`,
      borderBottom: last ? `1px solid ${tokens.rule}` : 'none',
      display: 'grid',
      gridTemplateColumns: '1fr 1.6fr',
      gap: 'clamp(24px, 4vw, 64px)',
      alignItems: 'baseline'
    }
  }, React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 36,
      lineHeight: 1.05,
      letterSpacing: '-0.02em',
      fontWeight: 500,
      color: tokens.ink
    }
  }, title), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 17,
      lineHeight: 1.5,
      color: tokens.inkSoft,
      maxWidth: 560
    }
  }, body))));
}
function BenIcon({
  name,
  color = '#97C93B'
}) {
  const s = {
    width: 22,
    height: 22,
    fill: 'none',
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };
  switch (name) {
    case 'sun':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 24 24"
      }), React.createElement("path", {
        d: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
      }));
    case 'clock':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 24 24"
      }), React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), React.createElement("path", {
        d: "M12 7v5l3 2"
      }));
    case 'pulse':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 24 24"
      }), React.createElement("path", {
        d: "M3 12h4l3-8 4 16 3-8h4"
      }));
    default:
      return null;
  }
}
function Beneficios() {
  const items = [{
    icon: 'sun',
    title: 'Decisão sem achismo.',
    body: React.createElement(React.Fragment, null, "Quando o n\xFAmero certo est\xE1 na tela, a reuni\xE3o muda. Pare de discutir ", React.createElement("em", null, "qual"), " dado \xE9 o real e comece a discutir ", React.createElement("em", null, "o que"), " fazer com ele.")
  }, {
    icon: 'clock',
    title: 'Tempo de volta.',
    body: 'O time deixa de fechar planilha à mão toda semana. O relatório se atualiza sozinho, e as horas livres viram análise de verdade.'
  }, {
    icon: 'pulse',
    title: 'Visão do todo.',
    body: 'Vendas, estoque, financeiro, produção — tudo conversando entre si. Em vez de comparar planilhas que não fecham, você enxerga o negócio inteiro.'
  }];
  return React.createElement("section", {
    style: {
      padding: 'clamp(80px, 12vw, 120px) clamp(20px, 5vw, 56px)',
      background: tokens.ink,
      color: tokens.paper,
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, React.createElement(Reveal, null, React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'rgba(250,250,247,.5)',
      fontFamily: tokens.mono,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, "Benef\xEDcios para o seu neg\xF3cio"), React.createElement("h2", {
    style: {
      margin: '20px 0 0',
      fontSize: 'clamp(40px, 5vw, 72px)',
      lineHeight: 1.02,
      letterSpacing: '-0.03em',
      fontWeight: 500,
      maxWidth: 1000
    }
  }, "Mais do que relat\xF3rio.", React.createElement("br", null), React.createElement("span", {
    style: {
      color: 'rgba(250,250,247,.55)'
    }
  }, "Intelig\xEAncia estrat\xE9gica"), ' ', "para decidir.")), React.createElement("div", {
    style: {
      marginTop: 'clamp(48px, 8vw, 80px)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
      gap: 'clamp(16px, 3vw, 32px)'
    }
  }, items.map((it, i) => React.createElement(Reveal, {
    key: it.title,
    delay: i * 100
  }, React.createElement("div", {
    style: {
      padding: 'clamp(32px, 5vw, 40px) clamp(24px, 4vw, 32px) clamp(28px, 5vw, 36px)',
      border: '1px solid rgba(250,250,247,.12)',
      borderRadius: 8,
      background: 'rgba(250,250,247,.03)',
      height: '100%'
    }
  }, React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 8,
      background: 'rgba(151, 201, 59, 0.15)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 28
    }
  }, React.createElement(BenIcon, {
    name: it.icon,
    color: tokens.accent
  })), React.createElement("h3", {
    style: {
      margin: '0 0 14px',
      fontSize: 26,
      letterSpacing: '-0.02em',
      fontWeight: 500
    }
  }, it.title), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.55,
      color: 'rgba(250,250,247,.7)'
    }
  }, it.body)))))));
}
function Segmentos() {
  const segs = [{
    name: 'Alimentação',
    icon: 'food'
  }, {
    name: 'Bebidas',
    icon: 'beverage'
  }, {
    name: 'Metalúrgica',
    icon: 'metal'
  }, {
    name: 'Moveleira',
    icon: 'furniture'
  }, {
    name: 'Química',
    icon: 'chemistry'
  }, {
    name: 'Serviços',
    icon: 'services'
  }, {
    name: 'Transportes',
    icon: 'transport'
  }, {
    name: 'Varejo',
    icon: 'retail'
  }];
  return React.createElement("section", {
    id: "segmentos",
    style: {
      padding: 'clamp(96px, 14vw, 140px) clamp(20px, 5vw, 56px) clamp(80px, 12vw, 120px)',
      background: tokens.card,
      borderTop: `1px solid ${tokens.rule}`,
      borderBottom: `1px solid ${tokens.rule}`,
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, React.createElement(Reveal, null, React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      flexWrap: 'wrap',
      gap: 24
    }
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.mono,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, "Segmentos atendidos"), React.createElement("h2", {
    style: {
      margin: '20px 0 0',
      fontSize: 'clamp(40px, 5vw, 72px)',
      lineHeight: 1,
      letterSpacing: '-0.03em',
      fontWeight: 500,
      color: tokens.ink,
      maxWidth: 900
    }
  }, "Onde a gente ", React.createElement("span", {
    style: {
      fontFamily: tokens.serif,
      fontStyle: 'italic',
      fontWeight: 500,
      color: tokens.primary
    }
  }, "j\xE1 entrega"), " resultado.")), React.createElement("p", {
    style: {
      fontSize: 16,
      color: tokens.inkSoft,
      maxWidth: 380,
      margin: 0,
      lineHeight: 1.5
    }
  }, "Ind\xFAstrias e opera\xE7\xF5es onde j\xE1 estruturamos BI."))), React.createElement("div", {
    style: {
      marginTop: 'clamp(40px, 6vw, 64px)',
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'clamp(8px, 1.5vw, 16px)'
    }
  }, segs.map((s, i) => React.createElement(SegCard, _extends({
    key: s.name
  }, s, {
    delay: i * 50
  }))))));
}
function SegCard({
  name,
  icon,
  delay
}) {
  const [hover, setHover] = React.useState(false);
  return React.createElement(Reveal, {
    delay: delay
  }, React.createElement("a", {
    href: "#contato",
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      textDecoration: 'none',
      color: 'inherit',
      padding: 'clamp(20px, 4vw, 36px) clamp(14px, 3vw, 28px) clamp(20px, 4vw, 32px)',
      border: `1px solid ${tokens.rule}`,
      borderRadius: 12,
      background: hover ? `${tokens.primary}10` : tokens.card,
      transition: 'all .25s',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      gap: 'clamp(14px, 3vw, 28px)',
      minHeight: 'clamp(140px, 30vw, 200px)',
      transform: hover ? 'translateY(-3px)' : 'translateY(0)',
      boxShadow: hover ? '0 10px 28px -12px rgba(14,17,22,.18)' : 'none',
      position: 'relative',
      overflow: 'hidden'
    }
  }, React.createElement("div", {
    style: {
      width: 'clamp(40px, 8vw, 56px)',
      height: 'clamp(40px, 8vw, 56px)',
      borderRadius: 10,
      background: hover ? tokens.primary : `${tokens.primary}10`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background .25s'
    }
  }, React.createElement(SegIcon, {
    name: icon,
    color: hover ? '#fff' : tokens.primary,
    size: 28
  })), React.createElement("div", null, React.createElement("div", {
    style: {
      fontSize: 'clamp(16px, 3.5vw, 22px)',
      lineHeight: 1.15,
      letterSpacing: '-0.015em',
      fontWeight: 500,
      color: tokens.ink
    }
  }, name), React.createElement("div", {
    style: {
      fontSize: 13,
      color: tokens.inkMuted,
      marginTop: 6,
      fontFamily: tokens.mono,
      opacity: hover ? 1 : 0,
      transform: hover ? 'translateY(0)' : 'translateY(4px)',
      transition: 'all .25s'
    }
  }, "conversar \u2192"))));
}
function SegIcon({
  name,
  color,
  size = 28
}) {
  const s = {
    width: size,
    height: size,
    fill: 'none',
    stroke: color,
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };
  switch (name) {
    case 'food':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M8 4v6"
      }), React.createElement("path", {
        d: "M11.5 4v6"
      }), React.createElement("path", {
        d: "M15 4v6"
      }), React.createElement("path", {
        d: "M8 10a3.5 3.5 0 0 0 7 0"
      }), React.createElement("path", {
        d: "M11.5 10v18"
      }), React.createElement("path", {
        d: "M23 4c-2 3-3 6-3 9 0 1.5.7 2.5 2 2.5h.5v12.5"
      }));
    case 'beverage':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M9 6h14l-2 20H11L9 6z"
      }), React.createElement("path", {
        d: "M10 12h12"
      }));
    case 'metal':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M14 2h4v3l3 1.2 2.1-2.1 2.8 2.8L23.8 9l1.2 3h3v4h-3l-1.2 3 2.1 2.1-2.8 2.8-2.1-2.1L18 23v3h-4v-3l-3-1.2-2.1 2.1-2.8-2.8L8.2 19 7 16H4v-4h3l1.2-3-2.1-2.1 2.8-2.8L11 7.2l3-1.2z"
      }), React.createElement("circle", {
        cx: "16",
        cy: "14",
        r: "3.5"
      }));
    case 'furniture':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M4 18v-4c0-2 2-4 4-4h16c2 0 4 2 4 4v4"
      }), React.createElement("path", {
        d: "M2 18h28v6H2zM6 24v3M26 24v3"
      }));
    case 'chemistry':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M12 4h8v8l6 14c1 2 0 4-2 4H8c-2 0-3-2-2-4l6-14V4z"
      }), React.createElement("path", {
        d: "M9 20h14"
      }));
    case 'services':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M3 13l5-3 6 2 3 3"
      }), React.createElement("path", {
        d: "M3 13v4l5 3"
      }), React.createElement("path", {
        d: "M29 13l-5-3-6 2-3 3"
      }), React.createElement("path", {
        d: "M29 13v4l-5 3"
      }), React.createElement("path", {
        d: "M11 15l4 3 6-3"
      }));
    case 'transport':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("rect", {
        x: "3",
        y: "10",
        width: "14",
        height: "11",
        rx: "1"
      }), React.createElement("path", {
        d: "M17 13h6l4 4v4h-10v-8z"
      }), React.createElement("circle", {
        cx: "9",
        cy: "23",
        r: "2.5"
      }), React.createElement("circle", {
        cx: "22",
        cy: "23",
        r: "2.5"
      }));
    case 'retail':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 32 32"
      }), React.createElement("path", {
        d: "M7 11h18l-2 16H9L7 11z"
      }), React.createElement("path", {
        d: "M12 11V7a4 4 0 0 1 8 0v4"
      }));
    default:
      return null;
  }
}
function Contato() {
  return React.createElement("section", {
    id: "contato",
    style: {
      padding: 'clamp(96px, 14vw, 140px) clamp(20px, 5vw, 56px) clamp(72px, 10vw, 100px)',
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, React.createElement(Reveal, null, React.createElement("div", {
    style: {
      fontSize: 12,
      color: tokens.inkMuted,
      fontFamily: tokens.mono,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, "Contato"), React.createElement("h2", {
    style: {
      margin: '20px 0 0',
      fontSize: 'clamp(40px, 9vw, 120px)',
      lineHeight: 0.95,
      letterSpacing: '-0.04em',
      fontWeight: 500,
      color: tokens.ink,
      maxWidth: 1200
    }
  }, "Conta o problema.", React.createElement("br", null), "A gente responde", ' ', React.createElement("span", {
    style: {
      fontFamily: tokens.serif,
      fontStyle: 'italic',
      fontWeight: 500,
      color: tokens.primary
    }
  }, "r\xE1pido"), ".")), React.createElement("div", {
    style: {
      marginTop: 'clamp(48px, 8vw, 80px)',
      display: 'grid',
      gridTemplateColumns: '1.2fr 1fr',
      gap: 'clamp(32px, 6vw, 80px)',
      alignItems: 'stretch'
    }
  }, React.createElement(Reveal, {
    delay: 120,
    style: {
      display: 'flex'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      width: '100%'
    }
  }, React.createElement(ContactCard, {
    label: "E-mail",
    value: "contato@assessortech.com.br",
    href: "mailto:contato@assessortech.com.br",
    icon: "mail"
  }), React.createElement(ContactCard, {
    label: "Telefone",
    value: "54 3196 8474",
    href: "tel:+555431968474",
    icon: "phone"
  }), React.createElement(ContactCard, {
    label: "WhatsApp",
    value: "Conversar agora",
    href: "https://api.whatsapp.com/send?1=pt_BR&phone=555431968474",
    icon: "whatsapp"
  }), React.createElement(ContactCard, {
    label: "Endere\xE7o",
    value: React.createElement(React.Fragment, null, "Rua Rio Branco, 1620, Sala 22 \xB7 Bairro Aparecida \xB7 Flores da Cunha\xA0\xB7\xA0RS"),
    href: "https://www.google.com/maps/search/?api=1&query=-29.0305745,-51.1887997&query_place_id=ChIJVa8D6Q2aHpURYL0sZNKPqUw",
    icon: "map"
  }))), React.createElement(Reveal, {
    delay: 200,
    style: {
      display: 'flex'
    }
  }, React.createElement(ContactForm, null)))));
}
function ContactIcon({
  name,
  color,
  size = 20
}) {
  const s = {
    width: size,
    height: size,
    fill: 'none',
    stroke: color,
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };
  switch (name) {
    case 'mail':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 24 24"
      }), React.createElement("rect", {
        x: "3",
        y: "5",
        width: "18",
        height: "14",
        rx: "2"
      }), React.createElement("path", {
        d: "M3 7l9 6 9-6"
      }));
    case 'phone':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 24 24"
      }), React.createElement("path", {
        d: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
      }));
    case 'whatsapp':
      return React.createElement("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: color,
        "aria-label": "WhatsApp"
      }, React.createElement("path", {
        d: "M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26L3.474 19.5l3.18-1.307zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.521.074-.794.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"
      }));
    case 'map':
      return React.createElement("svg", _extends({}, s, {
        viewBox: "0 0 24 24"
      }), React.createElement("path", {
        d: "M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z"
      }), React.createElement("circle", {
        cx: "12",
        cy: "9",
        r: "2.5"
      }));
    default:
      return null;
  }
}
function ContactCard({
  label,
  value,
  href,
  icon
}) {
  const [hover, setHover] = React.useState(false);
  const Tag = href ? 'a' : 'div';
  return React.createElement(Tag, {
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    target: href && href.startsWith('http') ? '_blank' : undefined,
    rel: href && href.startsWith('http') ? 'noopener noreferrer' : undefined,
    style: {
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
      position: 'relative'
    }
  }, icon && React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 36,
      height: 36,
      borderRadius: 999,
      background: 'transparent',
      flexShrink: 0,
      transition: 'color .2s'
    }
  }, React.createElement(ContactIcon, {
    name: icon,
    color: hover ? tokens.accent : tokens.inkMuted,
    size: 20
  })), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      minWidth: 0,
      flex: 1
    }
  }, React.createElement("div", {
    style: {
      fontSize: 11,
      fontFamily: tokens.mono,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: tokens.inkMuted
    }
  }, label), React.createElement("div", {
    style: {
      fontSize: 16,
      lineHeight: 1.35,
      letterSpacing: '-0.01em',
      color: 'inherit',
      fontWeight: 500
    }
  }, value)));
}
const WEB3FORMS_KEY = '2adf276b-1996-44b2-9bb3-645d14bb9f6f';
function ContactForm() {
  const [status, setStatus] = React.useState('idle');
  const [errorMsg, setErrorMsg] = React.useState('');
  const handleSubmit = async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data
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
    return React.createElement("div", {
      style: {
        flex: 1,
        padding: 32,
        background: tokens.card,
        border: `1px solid ${tokens.rule}`,
        borderRadius: 8,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: 16
      }
    }, React.createElement("div", {
      style: {
        width: 56,
        height: 56,
        borderRadius: 999,
        background: `${tokens.accent}25`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, React.createElement("svg", {
      width: "28",
      height: "28",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "#5e8a1f",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, React.createElement("path", {
      d: "M5 13l4 4L19 7"
    }))), React.createElement("h3", {
      style: {
        margin: 0,
        fontSize: 26,
        fontWeight: 500,
        color: tokens.ink,
        letterSpacing: '-0.02em'
      }
    }, "Mensagem enviada."), React.createElement("p", {
      style: {
        margin: 0,
        color: tokens.inkSoft,
        fontSize: 16,
        lineHeight: 1.5
      }
    }, "Recebemos seu contato e respondemos em breve. Obrigado."));
  }
  const sending = status === 'sending';
  return React.createElement("form", {
    onSubmit: handleSubmit,
    style: {
      flex: 1,
      padding: 32,
      background: tokens.card,
      border: `1px solid ${tokens.rule}`,
      borderRadius: 8,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, React.createElement("input", {
    type: "hidden",
    name: "access_key",
    value: WEB3FORMS_KEY
  }), React.createElement("input", {
    type: "hidden",
    name: "subject",
    value: "Novo contato pelo site · AssessorTech"
  }), React.createElement("input", {
    type: "hidden",
    name: "from_name",
    value: "Site AssessorTech"
  }), React.createElement("input", {
    type: "checkbox",
    name: "botcheck",
    tabIndex: -1,
    style: {
      display: 'none'
    }
  }), React.createElement(FormField, {
    label: "Nome",
    name: "nome",
    placeholder: "Como podemos te chamar?",
    required: true
  }), React.createElement(FormField, {
    label: "Empresa",
    name: "empresa",
    placeholder: "Nome da sua empresa"
  }), React.createElement(FormField, {
    label: "E-mail",
    name: "email",
    placeholder: "seuemail@empresa.com.br",
    type: "email",
    required: true
  }), React.createElement(FormField, {
    label: "Conta pra gente",
    name: "mensagem",
    placeholder: "Como podemos ajudar sua empresa?",
    textarea: true,
    required: true
  }), status === 'error' && React.createElement("div", {
    style: {
      padding: '12px 16px',
      background: 'rgba(179,67,58,.08)',
      border: '1px solid rgba(179,67,58,.25)',
      borderRadius: 6,
      fontSize: 14,
      color: '#b3433a',
      lineHeight: 1.4
    }
  }, errorMsg), React.createElement("button", {
    type: "submit",
    disabled: sending,
    style: {
      marginTop: 8,
      padding: '14px 22px',
      background: sending ? tokens.inkMuted : tokens.ink,
      color: tokens.paper,
      border: 'none',
      borderRadius: 999,
      fontSize: 15,
      fontWeight: 500,
      fontFamily: tokens.sans,
      cursor: sending ? 'wait' : 'pointer',
      transition: 'background .15s'
    },
    onMouseEnter: e => {
      if (!sending) e.currentTarget.style.background = tokens.primary;
    },
    onMouseLeave: e => {
      if (!sending) e.currentTarget.style.background = tokens.ink;
    }
  }, sending ? 'Enviando…' : 'Enviar mensagem'));
}
function FormField({
  label,
  name,
  placeholder,
  type = 'text',
  textarea,
  required
}) {
  const [focus, setFocus] = React.useState(false);
  const Tag = textarea ? 'textarea' : 'input';
  return React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, React.createElement("span", {
    style: {
      fontSize: 12,
      fontFamily: tokens.mono,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: focus ? tokens.primary : tokens.inkMuted,
      transition: 'color .15s'
    }
  }, label, required && React.createElement("span", {
    style: {
      color: tokens.primary,
      marginLeft: 4
    }
  }, "*")), React.createElement(Tag, {
    name: name,
    type: textarea ? undefined : type,
    placeholder: placeholder,
    required: required,
    rows: textarea ? 4 : undefined,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      padding: '12px 0',
      border: 'none',
      borderBottom: `1px solid ${focus ? tokens.primary : tokens.rule}`,
      background: 'transparent',
      outline: 'none',
      fontSize: 16,
      color: tokens.ink,
      fontFamily: tokens.sans,
      resize: textarea ? 'vertical' : 'none',
      transition: 'border-color .15s'
    }
  }));
}
function Home() {
  return React.createElement("div", {
    "data-screen-label": "AssessorTech",
    style: {
      background: tokens.paper,
      color: tokens.ink,
      fontFamily: tokens.sans,
      minHeight: '100vh',
      overflowX: 'clip',
      position: 'relative'
    }
  }, React.createElement(Nav, null), React.createElement(Hero, null), React.createElement(Manifesto, null), React.createElement(Conexoes, null), React.createElement(Diferenciais, null), React.createElement(Metodologia, null), React.createElement(Beneficios, null), React.createElement(Segmentos, null), React.createElement(Contato, null), React.createElement(Footer, null));
}
Object.assign(window, {
  Home,
  Hero,
  HeroMockup,
  Conexoes,
  Clientes,
  Manifesto,
  Stat,
  Diferenciais,
  DiffCard,
  Metodologia,
  FlowIcon,
  Step,
  Beneficios,
  BenIcon,
  Segmentos,
  SegCard,
  SegIcon,
  Contato,
  ContactIcon,
  ContactCard,
  ContactForm,
  FormField
});

// ─── site/projetos-data.jsx ─────────────────────────────────────
const PROJETOS = [{
  num: '01',
  categoria: 'Indicadores',
  titulo: 'Contábil & Orçamento',
  descricao: 'Acompanhamento orçado vs. realizado por centro de custo, análise vertical e horizontal do DRE, e indicadores contábeis com benchmarks setoriais.',
  metricas: ['DRE comparativa', 'Variações orçadas', 'Margens por linha', 'Liquidez & solvência'],
  embedKey: 'eyJrIjoiM2QxYTk3OWUtMjAwZS00MzQ1LWJlOGYtYzc2ZmNjN2VlMGQ3IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9',
}, {
  num: '02',
  categoria: 'Indicadores',
  titulo: 'Recursos Humanos',
  descricao: 'Headcount, turnover, absenteísmo, horas extras e folha por área. Recortes por liderança, faixa salarial e tempo de casa.',
  metricas: ['Turnover & retenção', 'Folha por área', 'Absenteísmo', 'Curva salarial'],
  embedKey: 'eyJrIjoiODk3MGM0NGUtZTM2My00MjJmLWIxZTktMGIwY2I3NjA2NzkyIiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9',
}, {
  num: '03',
  categoria: 'Indicadores',
  titulo: 'Gestão Comercial',
  descricao: 'Funil de vendas, ranking de vendedores, mix de produtos e elasticidade de preço. Visão por região, canal e ciclo de compra.',
  metricas: ['Funil & conversão', 'Ranking vendedores', 'Mix de produtos', 'Sazonalidade'],
  embedKey: 'eyJrIjoiODc1ZDdhOWEtNDRkZC00NzhjLWJmZDctYjE2ZGY5Y2VlNDk1IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9',
}, {
  num: '04',
  categoria: 'Indicadores',
  titulo: 'Suprimentos & Estoques',
  descricao: 'Giro, cobertura, ruptura e curva ABC. Sugestão de compra cruzando consumo histórico com lead-time real do fornecedor.',
  metricas: ['Curva ABC', 'Giro & cobertura', 'Ruptura', 'Lead-time'],
  embedKey: 'eyJrIjoiNDhmZWMxMzYtOGU3Ni00YjkyLWExNTAtY2I5YWNiZmVmOTU2IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9',
}, {
  num: '05',
  categoria: 'Simuladores',
  titulo: 'Ponto de Equilíbrio',
  descricao: 'Simulador interativo de break-even por linha de produto. Ajuste custos fixos, variáveis e preço médio e veja o ponto em que a operação se paga.',
  metricas: ['Custos fixos vs. variáveis', 'Margem de contribuição', 'Break-even por linha'],
  embedKey: 'eyJrIjoiYmFkNDlhNWUtNjJjYy00NDZkLWIzYzgtOGRiMDkyOTkwOTlkIiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9',
}, {
  num: '06',
  categoria: 'Simuladores',
  titulo: 'Preço de Venda',
  descricao: 'Forma o preço de venda partindo do custo, com impostos, comissões, frete e margem desejada. Compara cenários lado a lado.',
  metricas: ['Markup', 'Composição tributária', 'Cenários A/B'],
  embedKey: 'eyJrIjoiMWQ1MTYyOGUtM2Y5OS00YjQ3LTg0MjgtN2Y0ZjBhOWUzM2Y5IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9',
}, {
  num: '07',
  categoria: 'Pesquisas',
  titulo: 'IBGE & Dados Públicos',
  descricao: 'Painel exploratório com séries econômicas, demográficas e setoriais do IBGE e demais fontes públicas. Útil para contextualizar plano de negócio.',
  metricas: ['Séries IBGE', 'PIB por setor', 'Demografia', 'Mercado de trabalho'],
  embedKey: 'eyJrIjoiYzZhMzVkZjYtYjliMy00ZTE1LTlkYTUtMjFiYWM0NWQ4Njk0IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9',
}];
window.PROJETOS = PROJETOS;

// ─── site/projetos.jsx ─────────────────────────────────────
const projStyles = {
  embedBase: 'https://app.powerbi.com/view?r='
};
function ProjetoCover({
  projeto,
  height = 460
}) {
  return React.createElement("div", {
    style: {
      position: 'relative',
      height,
      background: '#0E1116',
      borderRadius: 4,
      overflow: 'hidden',
      border: `1px solid ${tokens.rule}`
    }
  }, React.createElement("iframe", {
    src: projStyles.embedBase + projeto.embedKey,
    title: projeto.titulo,
    frameBorder: "0",
    allowFullScreen: true,
    loading: "lazy",
    style: {
      width: '100%',
      height: '100%',
      display: 'block',
      border: 0
    }
  }));
}
function ProjetosHero() {
  return React.createElement("section", {
    id: "top",
    style: {
      padding: 'clamp(32px, 5vw, 48px) clamp(20px, 5vw, 56px) clamp(28px, 4vw, 40px)',
      position: 'relative',
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: 'clamp(64px, 6.5vw, 88px)',
      lineHeight: 1,
      letterSpacing: '-0.04em',
      fontWeight: 500,
      color: tokens.ink
    }
  }, "Demos", ' ', React.createElement("span", {
    style: {
      fontFamily: tokens.serif,
      fontStyle: 'italic',
      color: tokens.primary,
      fontWeight: 500
    }
  }, "interativas"), ". Pode clicar.")));
}
function ProjetosStack({
  density
}) {
  const [active, setActive] = React.useState(PROJETOS[0].num);
  React.useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const num = e.target.getAttribute('data-num');
          if (num) setActive(num);
        }
      });
    }, {
      rootMargin: '-40% 0px -50% 0px',
      threshold: 0
    });
    PROJETOS.forEach(p => {
      const el = document.getElementById(`s-${p.num}`);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return React.createElement("section", {
    style: {
      padding: 'clamp(16px, 3vw, 24px) clamp(20px, 5vw, 56px) clamp(64px, 10vw, 80px)',
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '220px 1fr',
      gap: 'clamp(32px, 5vw, 56px)',
      alignItems: 'start'
    }
  }, React.createElement("aside", {
    style: {
      position: 'sticky',
      top: 96,
      paddingTop: 48,
      alignSelf: 'start'
    }
  }, React.createElement("div", {
    style: {
      fontFamily: tokens.mono,
      fontSize: 11,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: tokens.inkMuted,
      marginBottom: 18
    }
  }, "\xCDndice"), React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, PROJETOS.map(p => {
    const isActive = p.num === active;
    return React.createElement("a", {
      key: p.num,
      href: `#s-${p.num}`,
      style: {
        display: 'flex',
        alignItems: 'baseline',
        gap: 12,
        padding: '10px 0',
        color: isActive ? tokens.ink : tokens.inkMuted,
        textDecoration: 'none',
        fontSize: 14,
        borderBottom: `1px solid ${tokens.rule}`,
        transition: 'color .2s'
      }
    }, React.createElement("span", {
      style: {
        fontFamily: tokens.mono,
        fontSize: 11,
        color: isActive ? tokens.primary : tokens.inkMuted,
        width: 22
      }
    }, p.num), React.createElement("span", {
      style: {
        flex: 1,
        fontWeight: isActive ? 500 : 400
      }
    }, p.titulo), isActive && React.createElement("span", {
      style: {
        width: 6,
        height: 6,
        borderRadius: 999,
        background: tokens.accent
      }
    }));
  }))), React.createElement("div", null, PROJETOS.map((p, i) => React.createElement("article", {
    key: p.num,
    id: `s-${p.num}`,
    "data-num": p.num,
    style: {
      padding: density === 'compact' ? '40px 0' : '64px 0',
      borderBottom: i === PROJETOS.length - 1 ? 'none' : `1px solid ${tokens.rule}`
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      gap: 24,
      marginBottom: 20,
      flexWrap: 'wrap'
    }
  }, React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 'clamp(32px, 3.2vw, 48px)',
      lineHeight: 1.05,
      letterSpacing: '-0.03em',
      fontWeight: 500,
      color: tokens.ink
    }
  }, p.titulo), React.createElement("a", {
    href: projStyles.embedBase + p.embedKey,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      fontSize: 13,
      color: tokens.inkSoft,
      textDecoration: 'none',
      whiteSpace: 'nowrap'
    }
  }, "Tela cheia \u2197")), React.createElement(ProjetoCover, {
    projeto: p,
    height: density === 'compact' ? 460 : 580
  }))))));
}
function ProjetosCTA() {
  return React.createElement("section", {
    style: {
      padding: 'clamp(56px, 8vw, 80px) clamp(20px, 5vw, 56px) clamp(80px, 14vw, 120px)',
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      background: tokens.ink,
      color: tokens.paper,
      borderRadius: 14,
      padding: 'clamp(48px, 7vw, 72px) clamp(28px, 5vw, 64px)',
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr',
      gap: 'clamp(32px, 5vw, 56px)',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      backgroundImage: `linear-gradient(to right, rgba(255,255,255,.04) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,.04) 1px, transparent 1px)`,
      backgroundSize: '80px 80px',
      WebkitMaskImage: 'linear-gradient(135deg, black, transparent 70%)',
      maskImage: 'linear-gradient(135deg, black, transparent 70%)'
    }
  }), React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 'clamp(36px, 4.4vw, 64px)',
      lineHeight: 1,
      letterSpacing: '-0.03em',
      fontWeight: 500
    }
  }, "Quer um painel desses", ' ', React.createElement("span", {
    style: {
      fontFamily: tokens.serif,
      fontStyle: 'italic',
      color: tokens.accent,
      fontWeight: 500
    }
  }, "para a sua empresa?")), React.createElement("p", {
    style: {
      margin: '24px 0 0',
      fontSize: 18,
      lineHeight: 1.5,
      color: 'rgba(255,255,255,.7)',
      maxWidth: 560
    }
  }, "Conta pra gente o que voc\xEA precisa enxergar. A gente cuida do resto.")), React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, React.createElement("a", {
    href: "index.html#contato",
    style: {
      fontSize: 17,
      fontWeight: 500,
      padding: '20px 28px',
      borderRadius: 999,
      background: tokens.primary,
      color: '#fff',
      textDecoration: 'none',
      textAlign: 'center',
      transition: 'transform .15s, box-shadow .2s',
      boxShadow: '0 1px 0 rgba(0,0,0,.04)'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = `0 12px 32px ${tokens.primary}80`;
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 1px 0 rgba(0,0,0,.04)';
    }
  }, "Conversar com a gente \u2192"))));
}
function ProjetosPage() {
  return React.createElement("div", {
    "data-screen-label": "Projetos",
    style: {
      background: tokens.paper,
      color: tokens.ink,
      fontFamily: tokens.sans,
      minHeight: '100vh',
      position: 'relative'
    }
  }, React.createElement(Nav, {
    page: "projetos"
  }), React.createElement(ProjetosHero, null), React.createElement(ProjetosStack, {
    density: "normal"
  }), React.createElement(ProjetosCTA, null), React.createElement(Footer, null));
}
window.ProjetosPage = ProjetosPage;

// ─── site/privacidade.jsx ─────────────────────────────────────
function PrivacidadeHero() {
  return React.createElement("section", {
    style: {
      padding: 'clamp(80px, 14vw, 120px) clamp(20px, 5vw, 56px) clamp(48px, 8vw, 60px)',
      fontFamily: tokens.sans,
      borderBottom: `1px solid ${tokens.rule}`
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 880,
      margin: '0 auto'
    }
  }, React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: 'clamp(44px, 6vw, 84px)',
      lineHeight: 1,
      letterSpacing: '-0.03em',
      fontWeight: 500
    }
  }, "Pol\xEDtica de privacidade"), React.createElement("p", {
    style: {
      margin: '32px 0 0',
      fontSize: 18,
      lineHeight: 1.55,
      color: tokens.inkMuted,
      maxWidth: 620
    }
  }, "Como a AssessorTech trata os dados pessoais que recebe de quem nos procura, de acordo com a Lei Geral de Prote\xE7\xE3o de Dados (LGPD\xA0\u2014 Lei\xA013.709/2018)."), React.createElement("div", {
    style: {
      marginTop: 40,
      fontSize: 12,
      letterSpacing: '0.06em',
      color: tokens.inkMuted,
      fontFamily: tokens.mono
    }
  }, "\xDAltima atualiza\xE7\xE3o: 11 de maio de 2026")));
}
function PrivSection({
  n,
  title,
  children
}) {
  return React.createElement("section", {
    style: {
      marginTop: 64
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 16,
      marginBottom: 20
    }
  }, React.createElement("span", {
    style: {
      fontSize: 12,
      fontFamily: tokens.mono,
      color: tokens.accent,
      letterSpacing: '0.08em'
    }
  }, String(n).padStart(2, '0')), React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 26,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      color: tokens.ink
    }
  }, title)), React.createElement("div", {
    style: {
      fontSize: 16,
      lineHeight: 1.7,
      color: tokens.ink,
      maxWidth: 680
    }
  }, children));
}
function PrivacidadeBody() {
  const pStyle = {
    margin: '0 0 16px'
  };
  const ulStyle = {
    margin: '0 0 16px',
    paddingLeft: 20
  };
  const liStyle = {
    marginBottom: 8
  };
  const linkStyle = {
    color: tokens.primary,
    textDecoration: 'none',
    borderBottom: `1px solid ${tokens.primary}40`
  };
  return React.createElement("section", {
    style: {
      padding: 'clamp(32px, 5vw, 40px) clamp(20px, 5vw, 56px) clamp(80px, 14vw, 120px)',
      fontFamily: tokens.sans
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 880,
      margin: '0 auto'
    }
  }, React.createElement(PrivSection, {
    n: 1,
    title: "Quem somos"
  }, React.createElement("p", {
    style: pStyle
  }, "AssessorTech \xE9 uma consultoria de Business Intelligence sediada em Flores da Cunha\xA0/\xA0RS, Brasil. Para falar sobre esta pol\xEDtica ou exercer seus direitos como titular de dados, entre em contato pelo e-mail", ' ', React.createElement("a", {
    href: "mailto:contato@assessortech.com.br",
    style: linkStyle
  }, "contato@assessortech.com.br"), ".")), React.createElement(PrivSection, {
    n: 2,
    title: "Quais dados coletamos"
  }, React.createElement("p", {
    style: pStyle
  }, "Coletamos apenas o que voc\xEA nos envia voluntariamente quando entra em contato \u2014 pelo formul\xE1rio do site, por e-mail, telefone ou WhatsApp. Normalmente isso inclui:"), React.createElement("ul", {
    style: ulStyle
  }, React.createElement("li", {
    style: liStyle
  }, "Nome e empresa"), React.createElement("li", {
    style: liStyle
  }, "E-mail e/ou telefone"), React.createElement("li", {
    style: liStyle
  }, "Conte\xFAdo da mensagem que voc\xEA nos envia")), React.createElement("p", {
    style: pStyle
  }, "N\xE3o coletamos dados sens\xEDveis e n\xE3o compramos listas de contatos.")), React.createElement(PrivSection, {
    n: 3,
    title: "Para que usamos"
  }, React.createElement("p", {
    style: pStyle
  }, "Usamos seus dados para responder ao seu contato, entender o que voc\xEA precisa, eventualmente apresentar uma proposta e dar continuidade \xE0 rela\xE7\xE3o comercial, caso ela aconte\xE7a. N\xE3o enviamos newsletter nem comunica\xE7\xE3o autom\xE1tica de marketing.")), React.createElement(PrivSection, {
    n: 4,
    title: "Com quem compartilhamos"
  }, React.createElement("p", {
    style: pStyle
  }, "N\xE3o vendemos, alugamos nem compartilhamos seus dados com terceiros para fins comerciais. Eventualmente utilizamos ferramentas operacionais (e-mail, planilhas, sistemas de mensageria) que processam dados em nosso nome \u2014 todas escolhidas com cuidado para manter o sigilo das informa\xE7\xF5es."), React.createElement("p", {
    style: pStyle
  }, "Em projetos contratados, qualquer dado da sua empresa que tivermos acesso \xE9 tratado sob acordo de confidencialidade e usado exclusivamente para a entrega do projeto.")), React.createElement(PrivSection, {
    n: 5,
    title: "Por quanto tempo guardamos"
  }, React.createElement("p", {
    style: pStyle
  }, "Mensagens de contato que n\xE3o evoluem para projeto s\xE3o mantidas por at\xE9 12\xA0meses, para o caso de retomarmos a conversa. Em projetos ativos, os dados ficam armazenados enquanto durar a rela\xE7\xE3o contratual e pelo prazo legal aplic\xE1vel ap\xF3s o encerramento.")), React.createElement(PrivSection, {
    n: 6,
    title: "Seus direitos"
  }, React.createElement("p", {
    style: pStyle
  }, "Como titular dos dados, a LGPD garante a voc\xEA:"), React.createElement("ul", {
    style: ulStyle
  }, React.createElement("li", {
    style: liStyle
  }, "Confirmar se tratamos seus dados e acess\xE1-los"), React.createElement("li", {
    style: liStyle
  }, "Corrigir dados incompletos, inexatos ou desatualizados"), React.createElement("li", {
    style: liStyle
  }, "Solicitar a exclus\xE3o dos seus dados"), React.createElement("li", {
    style: liStyle
  }, "Revogar consentimento a qualquer momento"), React.createElement("li", {
    style: liStyle
  }, "Pedir informa\xE7\xE3o sobre com quem compartilhamos")), React.createElement("p", {
    style: pStyle
  }, "Para exercer qualquer um desses direitos, \xE9 s\xF3 escrever para", ' ', React.createElement("a", {
    href: "mailto:contato@assessortech.com.br",
    style: linkStyle
  }, "contato@assessortech.com.br"), ' ', "\u2014 respondemos em at\xE9 15 dias \xFAteis.")), React.createElement(PrivSection, {
    n: 7,
    title: "Cookies e site"
  }, React.createElement("p", {
    style: pStyle
  }, "Este site n\xE3o utiliza cookies de rastreamento, pixels de publicidade nem ferramentas de analytics que identifiquem voc\xEA individualmente. Se isso mudar no futuro, atualizaremos esta pol\xEDtica e avisaremos de forma vis\xEDvel.")), React.createElement(PrivSection, {
    n: 8,
    title: "Altera\xE7\xF5es nesta pol\xEDtica"
  }, React.createElement("p", {
    style: pStyle
  }, "Podemos atualizar este documento para refletir mudan\xE7as na lei ou na forma como trabalhamos. A data da \xFAltima atualiza\xE7\xE3o fica sempre no topo da p\xE1gina."))));
}
function PrivacidadePage() {
  return React.createElement("div", {
    "data-screen-label": "Privacidade",
    style: {
      background: tokens.paper,
      color: tokens.ink,
      fontFamily: tokens.sans,
      minHeight: '100vh'
    }
  }, React.createElement(Nav, {
    page: "privacidade"
  }), React.createElement(PrivacidadeHero, null), React.createElement(PrivacidadeBody, null), React.createElement(Footer, null));
}
window.PrivacidadePage = PrivacidadePage;


// ─── site/erro404.jsx ─────────────────────────────────────
function Erro404Hero() {
  return React.createElement("section", {
    style: {
      minHeight: 'calc(100vh - 86px)',
      padding: 'clamp(56px, 10vw, 80px) clamp(20px, 5vw, 56px) clamp(80px, 14vw, 120px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: tokens.sans,
      textAlign: 'center'
    }
  }, React.createElement("div", {
    style: { maxWidth: 720, width: '100%' }
  },
    React.createElement(Reveal, null,
      React.createElement("div", {
        style: {
          fontFamily: tokens.serif,
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: 'clamp(120px, 18vw, 220px)',
          lineHeight: 0.9,
          letterSpacing: '-0.04em',
          color: tokens.primary
        }
      }, "Ops!")
    ),
    React.createElement(Reveal, { delay: 280 },
      React.createElement("h1", {
        style: {
          margin: '40px 0 0',
          fontSize: 'clamp(24px, 3vw, 36px)',
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
          fontWeight: 500,
          color: tokens.ink
        }
      }, "N\u00E3o encontramos o que voc\u00EA procura.")
    ),
    React.createElement(Reveal, { delay: 420 },
      React.createElement("div", {
        style: {
          marginTop: 48,
          display: 'flex',
          justifyContent: 'center'
        }
      },
        React.createElement("a", {
          href: "index.html",
          style: {
            fontSize: 15, fontWeight: 500,
            padding: '14px 24px', borderRadius: 999,
            background: tokens.ink, color: tokens.paper,
            textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: 10,
            whiteSpace: 'nowrap',
            transition: 'transform .15s ease, background .15s ease'
          },
          onMouseEnter: (e) => {
            e.currentTarget.style.background = tokens.primary;
            e.currentTarget.style.transform = 'translateY(-1px)';
          },
          onMouseLeave: (e) => {
            e.currentTarget.style.background = tokens.ink;
            e.currentTarget.style.transform = 'translateY(0)';
          }
        }, "\u2190 Voltar ao in\u00EDcio")
      )
    )
  ));
}

function Erro404Page() {
  return React.createElement("div", {
    "data-screen-label": "404",
    style: {
      background: tokens.paper, color: tokens.ink, fontFamily: tokens.sans,
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column'
    }
  },
    React.createElement(Nav, { page: "404" }),
    React.createElement("div", { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
      React.createElement(Erro404Hero, null)
    ),
    React.createElement(Footer, null)
  );
}

window.Erro404Page = Erro404Page;
