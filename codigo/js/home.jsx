// ============================================================
//  Brasil em Órbita — Página principal (scrollytelling)
// ============================================================
const { useState: useStateH, useEffect: useEffectH, useRef: useRefH } = React;

function goAgora() { window.location.hash = "#/agora"; }

// ---------- Logo / marca fixa ----------
function Marca({ onExplore }) {
  return (
    <header className="marca">
      <a className="marca__name" href="#/" onClick={(e)=>{e.preventDefault(); document.querySelector(".snap")?.scrollTo({top:0,behavior:"smooth"});}}>
        <span role="img" aria-label="Brasil" className="marca__flag">🇧🇷</span>
        Brasil em Órbita
      </a>
      <button className="marca__live" onClick={goAgora}>
        <span className="marca__pulse" /> dados ao vivo
      </button>
    </header>
  );
}

// ---------- SEÇÃO 1 — HERO ----------
function Hero() {
  return (
    <section className="snap-sec hero" data-screen-label="Hero">
      <div className="hero__sky" aria-hidden="true">
        <div className="hero__earth" />
        <div className="hero__atmo" />
        <div className="hero__grid" />
      </div>
      <div className="hero__inner">
        <Reveal as="p" className="hero__kicker">UMA HISTÓRIA QUE NINGUÉM TE CONTOU</Reveal>
        <Reveal as="h1" className="hero__title" delay={120}>
          O espaço sempre esteve<br/>mais perto do que parece. <em>Descubra como.</em>
        </Reveal>
        <Reveal as="p" className="hero__sub" delay={260}>
          De enchentes a colheitas, o espaço já está no seu dia a dia.
        </Reveal>
        <Reveal className="hero__cta" delay={400}>
          <button className="btn btn--primary" onClick={()=>document.getElementById("premissa")?.scrollIntoView({behavior:"smooth"})}>
            Explorar <span className="btn__arrow">↓</span>
          </button>
          <button className="btn btn--ghost" onClick={goAgora}>Ver dados ao vivo</button>
        </Reveal>
      </div>
      <div className="hero__cuewrap"><ScrollCue /></div>
    </section>
  );
}

// ---------- SEÇÃO 2 — PREMISSA ----------
function Premissa() {
  return (
    <section className="snap-sec premissa" id="premissa" data-screen-label="Premissa">
      <div className="wrap-narrow">
        <Reveal as="p" className="premissa__quiet">
          Todo dia você ouve sobre problemas reais: transporte, saúde, custo de vida, segurança.
          São prioridades legítimas. E no meio disso tudo, falar sobre satélites parece distante.
        </Reveal>
        <Reveal as="p" className="premissa__loud" delay={120}>
          Mas tem uma história que quase ninguém contou. Quando o RS alagou em 2024 e as estradas
          sumiram, foi um satélite que enxergou onde nenhum helicóptero conseguia ir. Quando o
          furacão Katrina destruiu Nova Orleans, o satélite foi o único meio de comunicação que
          ainda funcionava.
        </Reveal>
        <Reveal as="p" className="premissa__punch" delay={240}>
          Essa tecnologia já esteve com você — ou com alguém que você conhece. Só que de um jeito que ninguém parou para explicar.
        </Reveal>
      </div>
    </section>
  );
}

// ---------- SEÇÃO 3A — CONTEXTO BRASIL ----------
function Contexto3A() {
  return (
    <section className="snap-sec ctx ctx--a" data-screen-label="Contexto Brasil 1">
      <div className="wrap-narrow">
        <Reveal as="p" className="ctx__label">O BRASIL E O ESPAÇO</Reveal>
        <Reveal as="p" className="ctx__body" delay={120}>
          O Brasil já usa tecnologia espacial de formas surpreendentes. No RS em 2024, dados de
          satélite guiaram resgates em tempo real. No Cerrado, satélites monitoram lavouras e ajudam
          a evitar perdas. Em regiões sem 4G, conexões via satélite levam internet a comunidades
          remotas.
        </Reveal>
        <Reveal as="p" className="ctx__punch" delay={260}>Isso já acontece. Aqui. Agora.</Reveal>
      </div>
    </section>
  );
}

// ---------- SEÇÃO 3B — CONTEXTO BRASIL (dados) ----------
function Contexto3B() {
  return (
    <section className="snap-sec ctx ctx--b" data-screen-label="Contexto Brasil 2">
      <div className="wrap">
        <Reveal as="p" className="ctx__label">O POTENCIAL DESPERDIÇADO</Reveal>
        <Reveal as="p" className="ctx__body" delay={100}>
          O Brasil tem um dos territórios mais diversos do mundo — florestas, cerrado, costa atlântica, sertão, interior profundo.
          Monitorar tudo isso, proteger tudo isso, conectar tudo isso... É exatamente o tipo de problema que tecnologia espacial resolve.
        </Reveal>
        <div className="fatos">
          {FATOS_BRASIL.map((f, i) => (
            <Reveal className="fato" key={i} delay={260 + i * 120}>
              <div className="fato__num">{f.dado}</div>
              <div className="fato__ctx">{f.contexto}</div>
              {f.nota ? <div className="fato__nota">{f.nota}</div> : null}
            </Reveal>
          ))}
        </div>
        <Reveal as="p" className="ctx__after" delay={640}>
          Em 2024, o Brasil criou seu primeiro Marco Legal Espacial — a base para que empresas brasileiras possam crescer nesse setor. O caminho está sendo aberto.
        </Reveal>
        <Reveal as="p" className="ctx__src" delay={720}>Fonte: CNI/Portal da Indústria, 2023 · Lei 14.946/2024</Reveal>
      </div>
    </section>
  );
}

// ---------- SEÇÃO 3C — TRANSIÇÃO ----------
function Transicao() {
  const linhas = [
    "Não precisamos esperar o futuro para ver esse impacto.",
    "Ele já veio. Mais de uma vez.",
    "E talvez mais perto de você do que parece.",
  ];
  return (
    <section className="snap-sec trans" data-screen-label="Transição para os casos">
      <div className="wrap-narrow trans__inner">
        {linhas.map((l, i) => (
          <Reveal as="p" className={"trans__line" + (i === 2 ? " trans__line--last" : "")} delay={i * 220} key={i}>{l}</Reveal>
        ))}
      </div>
      <div className="hero__cuewrap"><ScrollCue label="os casos começam aqui" /></div>
    </section>
  );
}

// ---------- CASO HISTÓRICO ----------
function Bloco({ b, caso }) {
  const p = caso.paleta;
  if (b.tipo === "sep") return <Sep accent={p.accent} />;
  if (b.tipo === "secao")
    return (
      <div className="caso__secao" aria-hidden="true">
        <span className="caso__secao__dot" style={{ background: p.accent }} />
        <span className="caso__secao__dot" style={{ background: p.accent }} />
        <span className="caso__secao__dot" style={{ background: p.accent }} />
      </div>
    );
  if (b.tipo === "destaque")
    return (
      <Reveal className="caso__destaque" style={{ color: p.text }}>
        {b.texto.split("\n").map((linha, i) =>
          linha
            ? <p key={i} className="caso__destaque-linha">{linha}</p>
            : <span key={i} style={{ display: "block", height: "1.2em" }} aria-hidden="true" />
        )}
      </Reveal>
    );
  if (b.tipo === "prose")
    return (
      <Reveal as="p" className="caso__prose" style={{ color: p.text }}>{b.texto}</Reveal>
    );
  if (b.tipo === "expand")
    return <Reveal><LerMais texto={b.texto} accent={p.accent} textColor={p.text} /></Reveal>;
  if (b.tipo === "imagem")
    return (
      <Reveal className="caso__figwrap">
        <image-slot
          id={"slot-" + b.slot}
          shape="rounded"
          radius="14"
          placeholder={b.label}
          src={b.src || ""}
          style={{ display: "block", width: "100%", height: "clamp(220px,42vh,460px)" }}
        ></image-slot>
        <p className="caso__figcap" style={{ color: p.soft }}>{b.label}</p>
      </Reveal>
    );
  if (b.tipo === "mapa")
    return (
      <Reveal className="caso__figwrap">
        <CaseMap coords={caso.coords} zoom={caso.zoom} label={caso.mapaLabel} accent={p.accent} />
      </Reveal>
    );
  if (b.tipo === "stat")
    return (
      <Reveal className="caso__statblock">
        <div className="caso__statnum" style={{ color: p.accent }}>{b.numero}</div>
        <div className="caso__statlabel" style={{ color: p.soft }}>{b.labelNumero}</div>
        <p className="caso__prose" style={{ color: p.text, marginTop: "1.4rem" }}>{b.texto}</p>
      </Reveal>
    );
  return null;
}

function Caso({ caso }) {
  const p = caso.paleta;
  return (
    <div className="caso" style={{ background: p.bg, "--accent": p.accent, "--text": p.text, "--soft": p.soft }} data-screen-label={caso.titulo}>
      {/* Abertura (snap) */}
      <section className="snap-sec caso__abertura">
        <div className="wrap caso__abertura-inner">
          <Reveal as="p" className="caso__label" style={{ color: p.accent }}>{caso.label}</Reveal>
          <Reveal className="caso__bignum" delay={120}>
            <span className="caso__bignum-n" style={{ color: p.text }}>{caso.numero}</span>
            <span className="caso__bignum-l" style={{ color: p.soft }}>{caso.labelNumero}</span>
          </Reveal>
          <Reveal as="p" className="caso__abre" delay={260} style={{ color: p.text }}>{caso.abertura}</Reveal>
          <Reveal className="caso__title-wrap" delay={360}>
            <span className="caso__title-line" style={{ background: p.accent }} />
            <h2 className="caso__title" style={{ color: p.soft }}>{caso.titulo}</h2>
          </Reveal>
        </div>
        <div className="hero__cuewrap"><ScrollCue label="continue" color={p.soft + "99"} /></div>
      </section>

      {/* Corpo (scroll livre) */}
      <section className="caso__corpo">
        <div className="wrap-narrow">
          {caso.corpo.map((b, i) => <Bloco b={b} caso={caso} key={i} />)}
        </div>
      </section>

      {/* Fechamento (snap) */}
      <section className="snap-sec caso__fecho">
        <div className="wrap-narrow caso__fecho-inner">
          <Reveal as="blockquote" className="caso__fechofrase" style={{ color: p.text }}>
            <span className="caso__quote" style={{ color: p.accent }}>“</span>
            {caso.fechamento}
          </Reveal>
          <Reveal as="p" className="caso__fonte" style={{ color: p.soft }} delay={140}>{caso.fonte}</Reveal>
          <Reveal delay={240}>
            <button className="caso__livelink" onClick={goAgora} style={{ color: p.accent, borderColor: p.accent + "55" }}>
              Eventos como esse acontecem agora <span>→</span>
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

// ---------- SEÇÃO FINAL — CTA ----------
function CtaAgora() {
  const linhas = [
    { txt: "Essas histórias aconteceram. Mas os satélites não pararam.", cls: "cta__line cta__line--0" },
    { txt: "Neste momento, há incêndios sendo monitorados. Tempestades acompanhadas. Vulcões sob observação. Rios cujos níveis estão sendo medidos.", cls: "cta__line cta__line--1" },
    { txt: "Em tempo real. Agora.", cls: "cta__line cta__line--agora" },
    { txt: "E esses dados são públicos. Gratuitos. Abertos para qualquer pessoa ver.", cls: "cta__line cta__line--2" },
    { txt: "Inclusive você.", cls: "cta__line cta__line--voce" },
  ];
  return (
    <section className="snap-sec cta" data-screen-label="CTA para Agora">
      <div className="cta__starfield" aria-hidden="true" />
      <div className="wrap-narrow cta__inner">
        {linhas.map((l, i) => (
          <Reveal as="p" className={l.cls} delay={i * 160} key={i}>{l.txt}</Reveal>
        ))}
        <Reveal className="cta__nasa" delay={linhas.length * 160 + 80}>
          <span className="nasa-wordmark">NASA</span>
          <span className="cta__nasa-sub">Earth Observatory Natural Event Tracker</span>
        </Reveal>
        <Reveal delay={linhas.length * 160 + 200}>
          <button className="btn btn--primary btn--big" onClick={goAgora}>
            Ver o que está acontecendo agora <span className="btn__arrow">→</span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}

// ---------- HOME ----------
function Home() {
  return (
    <div className="snap" id="snap">
      <Marca />
      <Hero />
      <Premissa />
      <Contexto3A />
      <Contexto3B />
      <Transicao />
      {CASOS.map((c) => <Caso caso={c} key={c.id} />)}
      <CtaAgora />
    </div>
  );
}

Object.assign(window, { Home });
