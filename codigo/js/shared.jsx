// ============================================================
//  Brasil em Órbita — componentes compartilhados
// ============================================================
const { useState, useEffect, useRef, useCallback } = React;

// ---- Reveal: fade + translate ao entrar na viewport ----
function Reveal({ children, className = "", delay = 0, as = "div", y = 28, style = {} }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { setShown(true); io.unobserve(e.target); } });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity .9s cubic-bezier(.22,1,.36,1) ${delay}ms, transform 1s cubic-bezier(.22,1,.36,1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}

// ---- Indicador de scroll ----
function ScrollCue({ label = "role para descobrir", color = "rgba(255,255,255,.5)" }) {
  return (
    <div className="scroll-cue" style={{ color }}>
      <span className="scroll-cue__label">{label}</span>
      <span className="scroll-cue__line" />
    </div>
  );
}

// ---- Mapa estático Leaflet para os casos históricos ----
function CaseMap({ coords, zoom, label, accent }) {
  const elRef = useRef(null);
  const mapRef = useRef(null);
  useEffect(() => {
    if (!window.L || !elRef.current || mapRef.current) return;
    const map = L.map(elRef.current, {
      center: coords,
      zoom,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
      dragging: false,
      doubleClickZoom: false,
      touchZoom: false,
      keyboard: false,
    });
    mapRef.current = map;
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
    }).addTo(map);
    // halo de área afetada
    L.circle(coords, {
      radius: zoom >= 7 ? 90000 : 320000,
      color: accent,
      weight: 1.5,
      opacity: 0.7,
      fillColor: accent,
      fillOpacity: 0.12,
    }).addTo(map);
    setTimeout(() => map.invalidateSize(), 250);
    return () => { map.remove(); mapRef.current = null; };
  }, []);
  return (
    <figure className="casemap">
      <div ref={elRef} className="casemap__canvas" />
      <figcaption className="casemap__cap" style={{ color: accent }}>
        <span className="casemap__pin" style={{ background: accent }} />
        {label}
      </figcaption>
    </figure>
  );
}

// ---- Botão "Ler mais" ----
function LerMais({ texto, accent, textColor }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lermais">
      <button
        className="lermais__btn"
        onClick={() => setOpen((o) => !o)}
        style={{ color: accent, borderColor: accent + "55" }}
      >
        {open ? "Mostrar menos" : "Ler mais"}
        <span style={{ transform: open ? "rotate(180deg)" : "none" }} className="lermais__chev">↓</span>
      </button>
      <div className="lermais__body" style={{ maxHeight: open ? 600 : 0, opacity: open ? 1 : 0 }}>
        <p style={{ color: textColor, opacity: 0.82 }}>{texto}</p>
      </div>
    </div>
  );
}

// ---- separador visual ----
function Sep({ accent }) {
  return (
    <div className="sep" aria-hidden="true">
      <span className="sep__dot" style={{ background: accent }} />
      <span className="sep__line" style={{ background: `linear-gradient(90deg, ${accent}00, ${accent}66, ${accent}00)` }} />
      <span className="sep__dot" style={{ background: accent }} />
    </div>
  );
}

Object.assign(window, { Reveal, ScrollCue, CaseMap, LerMais, Sep });
