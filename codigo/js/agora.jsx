// ============================================================
//  Brasil em Órbita — Página /agora (dados NASA EONET)
// ============================================================
const { useState: useS, useEffect: useE, useRef: useR, useMemo: useM } = React;

function goCasos() { window.location.hash = "#/"; }

// normaliza resposta da API EONET -> [{id,cat,titulo,coords,data,url}]
function parseEonet(events) {
  const out = [];
  const cats = Object.keys(CATEGORIAS);
  for (const ev of events || []) {
    const cat = (ev.categories || []).map((c) => c.id).find((id) => cats.includes(id));
    if (!cat) continue;
    const g = (ev.geometry || [])[ (ev.geometry||[]).length - 1 ];
    if (!g || !g.coordinates) continue;
    let c = g.coordinates;
    while (Array.isArray(c[0])) c = c[0]; // polígonos -> primeiro ponto
    out.push({
      id: ev.id,
      cat,
      titulo: ev.title,
      coords: [c[1], c[0]],
      data: g.date ? g.date.slice(0, 10) : null,
      url: (ev.sources && ev.sources[0] && ev.sources[0].url) || null,
    });
  }
  return out;
}

// hook: tenta API real, cai para mock
function useEONET(forced) {
  const [state, setState] = useS({ status: "loading", eventos: [], live: false });

  // ref para o AbortController ativo — permite cancelar requisição anterior
  const ctrlRef = useR(null);

  // função de carga imperativa (usada também pelo botão retry)
  const carregar = useR(null);
  carregar.current = () => {
    // cancela qualquer fetch anterior ainda em voo
    if (ctrlRef.current) ctrlRef.current.abort();

    setState((s) => ({ ...s, status: "loading" }));
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;
    const t = setTimeout(() => ctrl.abort(), 8000);

    fetch(EONET_URL, { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((d) => {
        clearTimeout(t);
        if (ctrlRef.current !== ctrl) return; // supersedida por requisição mais nova
        if (!Array.isArray(d.events)) throw new Error("formato inesperado");
        const ev = parseEonet(d.events);
        setState({ status: "ok", eventos: ev, live: true });
      })
      .catch((err) => {
        clearTimeout(t);
        if (ctrlRef.current !== ctrl) return; // supersedida
        console.warn("[EONET] fallback para mock:", err?.message || err);
        setState({ status: "ok", eventos: MOCK_EVENTOS, live: false });
      });
  };

  useE(() => {
    if (forced === "loading") { setState({ status: "loading", eventos: [], live: false }); return; }
    if (forced === "erro")    { setState({ status: "erro",    eventos: [], live: false }); return; }
    if (forced === "mock")    { setState({ status: "ok", eventos: MOCK_EVENTOS, live: false }); return; }
    carregar.current();
    // cleanup: cancela se o componente desmontar ou forced mudar
    return () => { if (ctrlRef.current) ctrlRef.current.abort(); };
  }, [forced]);

  return { ...state, recarregar: () => carregar.current() };
}

// ---------- Mapa ao vivo ----------
function MapaAoVivo({ eventos, ativos }) {
  const elRef = useR(null);
  const mapRef = useR(null);
  const layerRef = useR(null);

  useE(() => {
    if (!window.L || !elRef.current || mapRef.current) return;
    const map = L.map(elRef.current, {
      center: [12, -20], zoom: 2, minZoom: 2, maxZoom: 8,
      zoomControl: true, attributionControl: false, worldCopyJump: true,
    });
    mapRef.current = map;
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", { maxZoom: 19 }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    setTimeout(() => map.invalidateSize(), 200);
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  useE(() => {
    const lg = layerRef.current; if (!lg) return;
    lg.clearLayers();
    eventos.filter((e) => ativos[e.cat]).forEach((e) => {
      const cor = CATEGORIAS[e.cat].cor;
      const icon = L.divIcon({
        className: "eonet-pin-wrap",
        html: `<span class="eonet-pin" style="--c:${cor}"></span>`,
        iconSize: [18, 18], iconAnchor: [9, 9],
      });
      const m = L.marker(e.coords, { icon });
      const linha = e.url
        ? `<a href="${e.url}" target="_blank" rel="noopener" class="pop-link" style="--c:${cor}">Ver na NASA →</a>`
        : `<span class="pop-link pop-link--off">Link indisponível</span>`;
      m.bindPopup(
        `<div class="pop">
           <span class="pop-cat" style="--c:${cor}">${CATEGORIAS[e.cat].label}</span>
           <strong class="pop-title">${e.titulo}</strong>
           ${e.data ? `<span class="pop-date">${e.data}</span>` : ""}
           ${linha}
         </div>`,
        { className: "eonet-popup" }
      );
      lg.addLayer(m);
    });
  }, [eventos, ativos]);

  return <div ref={elRef} className="agora__map" />;
}

// ---------- Página Agora ----------
function Agora() {
  const { status, eventos, live, recarregar } = useEONET(null);

  const contadores = useM(() => {
    const c = {};
    Object.keys(CATEGORIAS).forEach((k) => { c[k] = eventos.filter((e) => e.cat === k).length; });
    return c;
  }, [eventos]);

  const [ativos, setAtivos] = useS(() => {
    const o = {}; Object.keys(CATEGORIAS).forEach((k) => (o[k] = true)); return o;
  });
  const toggle = (k) => setAtivos((a) => ({ ...a, [k]: !a[k] }));

  const visiveis = eventos.filter((e) => ativos[e.cat]).length;
  const algumAtivo = Object.values(ativos).some(Boolean);

  return (
    <div className="agora">
      {/* topo */}
      <header className="agora__top">
        <button className="agora__back" onClick={goCasos}>← voltar</button>
        <div className="agora__head-center">
          <span className="agora__head-title">Eventos ao vivo</span>
          <span className="agora__head-dot" aria-hidden="true" />
          <span className="nasa-wordmark nasa-wordmark--sm">NASA</span>
          <span className="agora__eonet">EONET</span>
        </div>
        <div className="agora__head-right">
          {status === "ok" && (
            <span className={"agora__srcflag " + (live ? "is-live" : "is-mock")}>
              {live ? "● ao vivo" : "● demonstração"}
            </span>
          )}
        </div>
      </header>

      {/* contadores */}
      <div className="contadores">
        {Object.entries(CATEGORIAS).map(([k, c]) => (
          <button
            key={k}
            className={"contador" + (ativos[k] ? " contador--on" : "")}
            style={{ "--c": c.cor }}
            onClick={() => toggle(k)}
            disabled={status !== "ok"}
          >
            <span className="contador__num">{status === "ok" ? contadores[k] : "—"}</span>
            <span className="contador__lbl">{c.label}</span>
          </button>
        ))}
      </div>

      {/* mapa + overlays */}
      <div className="agora__mapwrap">
        <MapaAoVivo eventos={eventos} ativos={ativos} />

        {status === "loading" && (
          <div className="agora__overlay">
            <div className="loader">
              <span className="loader__ring" />
              <span className="nasa-wordmark nasa-wordmark--sm">NASA</span>
            </div>
            <p className="agora__overtxt">Conectando aos satélites da NASA…</p>
          </div>
        )}

        {status === "erro" && (
          <div className="agora__overlay">
            <p className="agora__overtxt agora__overtxt--err">Não conseguimos carregar os dados agora.</p>
            <button className="btn btn--primary" onClick={recarregar}>Tentar novamente</button>
          </div>
        )}

        {status === "ok" && !algumAtivo && (
          <div className="agora__nofilter">Selecione ao menos uma categoria acima.</div>
        )}
        {status === "ok" && algumAtivo && visiveis === 0 && (
          <div className="agora__nofilter">Nenhum evento ativo nesta categoria agora. Isso é uma boa notícia.</div>
        )}
      </div>

    </div>
  );
}

Object.assign(window, { Agora });
