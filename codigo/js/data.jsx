// ============================================================
//  Brasil em Órbita — dados estáticos
// ============================================================

// ---- Contexto Brasil (Seção 3B) ----
const FATOS_BRASIL = [
  { dado: "US$ 47 mi", contexto: "investidos pelo Brasil em espaço em 2023", nota: "2º menor do G20" },
  { dado: "0,002%", contexto: "do PIB destinado ao setor espacial", nota: "" },
  { dado: "2024", contexto: "ano do primeiro Marco Legal Espacial brasileiro", nota: "Lei 14.946/2024" },
];

// ---- Casos históricos ----
// tipos de bloco no corpo: prose | sep | expand | imagem | mapa | stat | secao | destaque
const CASOS = [
  {
    id: "rs-2024",
    label: "CASO 01 · BRASIL · 2024",
    titulo: "Enchentes no Rio Grande do Sul",
    numero: "400 mil",
    labelNumero: "pessoas deslocadas",
    abertura: "Rio Grande do Sul, maio de 2024. As chuvas não pararam por dias. Mais de 400 mil pessoas precisaram deixar suas casas. Estradas submersas. Pontes destruídas.",
    coords: [-30.0346, -51.2177],
    zoom: 7,
    mapaLabel: "Área afetada · RS, Brasil",
    paleta: { bg: "#0f172a", accent: "#3b82f6", text: "#e2e8f0", soft: "#93b4e8" },
    corpo: [
      // 4B — o problema real
      { tipo: "prose", texto: "Helicóptero não voa com nuvem baixa. Barco não alcança tudo. E a estrada, em muitos lugares, já não existia mais." },
      { tipo: "sep" },
      { tipo: "prose", texto: "Como você enxerga o que está acontecendo quando você não consegue chegar lá?" },
      { tipo: "mapa" },
      { tipo: "secao" },
      // 4C — a descoberta
      { tipo: "prose", texto: "A empresa ICEYE opera satélites de radar que enxergam através de nuvens e chuva — exatamente as condições de uma enchente. Em tempo real, as imagens foram disponibilizadas para o governo do RS e publicadas na plataforma PainelRS. As equipes de resgate conseguiram ver onde ir mesmo quando o céu estava completamente fechado." },
      { tipo: "imagem", slot: "rs-sar", label: "Porto Alegre · inundação · Landsat 8 · 8 mai 2024 · NASA", src: "https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/imagerecords/152000/152795/portoalegre_oli_20240508_lrg.jpg" },
      { tipo: "expand", texto: "Além da ICEYE, a Força Aérea Brasileira utilizou imagens da empresa BlackSky — mais de 100 imagens em 7 dias — para apoiar o planejamento das operações. A Carta Internacional Space and Major Disasters foi ativada para o RS — um acordo entre 17 agências espaciais do mundo que fornece dados de satélite gratuitamente em situações de crise. O Brasil, via INPE, chegou a liderar essa Carta entre outubro de 2024 e abril de 2025." },
      { tipo: "secao" },
      // 4D — stat final
      { tipo: "stat", numero: "1.000", labelNumero: "antenas Starlink distribuídas", texto: "Com as torres de comunicação destruídas e a internet cortada, equipes de resgate perderam o contato com a central de coordenação. A solução veio de cima: 1.000 antenas Starlink foram distribuídas para Defesa Civil, segurança pública, unidades de saúde e escolas. O satélite virou o elo que manteve o resgate funcionando." },
    ],
    fechamento: "Quando a infraestrutura terrestre colapsa, o satélite é a última linha.",
    fonte: "Fonte: ICEYE / Defesa Aérea Naval, 2024",
  },
  {
    id: "katrina-2005",
    label: "CASO 02 · EUA · 2005",
    titulo: "Furacão Katrina",
    numero: "~1.800",
    labelNumero: "mortos",
    abertura: "Nova Orleans, agosto de 2005. O furacão Katrina chegou como categoria 4. Os diques falharam. A cidade alagou. Cerca de 1.800 pessoas não sobreviveram — muitas delas nos dias após o furacão, quando a ajuda demorou a chegar.",
    coords: [29.9511, -90.0715],
    zoom: 8,
    mapaLabel: "Nova Orleans · Louisiana, EUA",
    paleta: { bg: "#1c0a00", accent: "#f97316", text: "#fef3c7", soft: "#f7b27a" },
    corpo: [
      // 5B — a falha que virou aprendizado
      { tipo: "prose", texto: "Em 28 de agosto, enquanto o Katrina se intensificava, o satélite GOES-12 ficou fora de operação por duas horas. Um eclipse orbital — uma sombra que o satélite não conseguia evitar — desligou seus sensores no pior momento possível. Quando voltou, a tempestade havia se organizado consideravelmente." },
      { tipo: "imagem", slot: "katrina-aerea", label: "Nova Orleans inundada · vista aérea · agosto de 2005 · U.S. Navy", src: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Aerial_view_of_SFNO_after_Hurricane_Katrina_edit.jpg" },
      { tipo: "expand", texto: "Esse episódio levou a NOAA a redesenhar os satélites seguintes. A partir do GOES-13, os satélites passaram a ter maior capacidade de bateria para eliminar esse gap de eclipse. Uma falha real virou uma especificação de segurança — e provavelmente salvou vidas em furacões que vieram depois." },
      { tipo: "secao" },
      // 5C — o satélite como última linha (texto forte centralizado, sem imagem)
      { tipo: "destaque", texto: "Depois do furacão, em Nova Orleans:\n38 centrais de emergência fora do ar.\nTorres de comunicação destruídas.\nGeradores inacessíveis pela inundação.\n\nMas o satélite ainda funcionava.\n\nPara muitas equipes de resgate,\nfoi o único meio de comunicação disponível por dias." },
      { tipo: "mapa" },
    ],
    fechamento: "Quando tudo em terra para, o que vem de cima continua.",
    fonte: "Fonte: NESDIS/NOAA, 2025 · NOAA Service Assessment, 2005",
  },
  {
    id: "japao-2011",
    label: "CASO 03 · JAPÃO · 2011",
    titulo: "Terremoto e Tsunami no Japão",
    numero: "450",
    labelNumero: "cenas de satélite capturadas",
    abertura: "Costa de Tohoku, Japão, 11 de março de 2011. Magnitude 9.0 — o mais forte já registrado no Japão. O tsunami varreu cidades inteiras em questão de minutos. A destruição se estendia por centenas de quilômetros de costa.",
    coords: [38.2975, 142.3727],
    zoom: 6,
    mapaLabel: "Costa de Tohoku · Japão",
    paleta: { bg: "#0c1a2e", accent: "#94a3b8", text: "#f1f5f9", soft: "#cbd5e1" },
    corpo: [
      // 6B — escala impossível sem satélite
      { tipo: "prose", texto: "Centenas de quilômetros de costa afetada. Estradas e infraestrutura destruídas. Equipes de resgate sem conseguir ver o todo." },
      { tipo: "sep" },
      { tipo: "prose", texto: "Como você entende a escala de um desastre desse tamanho?" },
      { tipo: "mapa" },
      { tipo: "secao" },
      // 6C — o que os satélites tornaram possível
      { tipo: "prose", texto: "Na manhã seguinte ao desastre, a agência espacial japonesa JAXA já havia iniciado observações de emergência com o satélite ALOS. Nos dois primeiros dias: 63 aquisições de imagens. Ao longo da resposta: 450 cenas capturadas e entregues diretamente a ministérios e governos locais. O mapa completo do desastre — em escala impossível de obter em terra — estava disponível em horas." },
      { tipo: "imagem", slot: "japao-antesdepois", label: "Ishinomaki · 3 dias após o tsunami · ASTER/Terra · NASA", src: "https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/imagerecords/77000/77352/ishinomaki_ast_2011073.jpg" },
      { tipo: "expand", texto: "A análise de radar do ALOS (técnica chamada InSAR) revelou algo que só é visível do espaço: a costa noroeste do Japão se deslocou até 4 metros para o leste como resultado do terremoto. Esse dado, impossível de obter de outra forma, foi fundamental para entender a extensão da deformação geológica e planejar a reconstrução." },
    ],
    fechamento: "Uma escala que nenhum sensor terrestre consegue cobrir.",
    fonte: "Fonte: JAXA EORC · LiveScience, 2011 · ESA",
  },
  {
    id: "agro-brasil",
    label: "CASO 04 · BRASIL · HOJE",
    titulo: "Agronegócio no Brasil",
    numero: "5%",
    labelNumero: "das imagens satelitais usadas na agricultura",
    abertura: "Os casos anteriores falam de momentos extremos. Mas a tecnologia espacial também está presente no dia a dia mais silencioso — e talvez mais importante. Na lavoura.",
    coords: [-15.7801, -47.9292],
    zoom: 5,
    mapaLabel: "Cerrado · Brasil Central",
    paleta: { bg: "#1a2e0a", accent: "#84cc16", text: "#f7fee7", soft: "#c4e57d" },
    corpo: [
      // 7B — a oportunidade brasileira
      { tipo: "prose", texto: "Hoje, apenas 5% das imagens de satélite vendidas no Brasil são aplicadas na agricultura. A Embrapa pesquisa esse tema há mais de 27 anos. O potencial identificado é enorme — e ainda está sendo descoberto." },
      { tipo: "secao" },
      // 7C — o que já é possível
      { tipo: "prose", texto: "Com sensoriamento remoto por satélite, um produtor pode identificar estresse hídrico no milho antes que apareça a olho nu — e agir no momento certo. Ferrugem no café em estágio inicial — quando ainda dá para tratar e salvar a safra. A hora certa de irrigar, gastando menos água e menos energia." },
      { tipo: "sep" },
      { tipo: "prose", texto: "Para quem vive da lavoura, isso tem nome simples: menos perda, mais renda." },
      { tipo: "imagem", slot: "agro-cerrado", label: "Cerrado · expansão da soja · MODIS/Terra · NASA", src: "https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/imagerecords/85000/85364/cerradosoy_tmo_2001_2013.jpg" },
      { tipo: "secao" },
      // 7D — conexão onde não havia nenhuma
      { tipo: "prose", texto: "Grande parte do interior do Brasil ainda não tem fibra. Não tem 4G." },
      { tipo: "expand", texto: "A Starlink já conecta propriedades rurais via satélite — levando internet, ferramentas de monitoramento e comunicação a regiões onde a infraestrutura terrestre simplesmente não chegou." },
      { tipo: "mapa" },
    ],
    fechamento: "O satélite não é luxo de quem tem muito. É a ponte para quem precisa e ainda não tem.",
    fonte: "Fonte: Embrapa · Farmonaut · Eduka.ai",
  },
];

// ---- NASA EONET (página Agora) ----
const EONET_URL = "https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=120";

const CATEGORIAS = {
  wildfires:    { label: "Incêndios",   cor: "#c4614e", dot: "🔴" },
  floods:       { label: "Inundações",  cor: "#4a7fbd", dot: "🔵" },
  volcanoes:    { label: "Vulcões",     cor: "#c07836", dot: "🟠" },
  severeStorms: { label: "Tempestades", cor: "#7b6ec4", dot: "🟣" },
  earthquakes:  { label: "Terremotos",  cor: "#b8a53a", dot: "🟡" },
};

// Mock usado como fallback caso a API falhe / esteja offline.
// Quantidades alinhadas ao roteiro: 12 incêndios, 8 inundações, 3 vulcões, 5 tempestades, 2 terremotos.
function _mk(cat, nome, lat, lng, data) {
  return { id: cat + "-" + nome.replace(/\s+/g, "-"), cat, titulo: nome, coords: [lat, lng], data };
}
const MOCK_EVENTOS = [
  // incêndios (12)
  _mk("wildfires", "Incêndio — Califórnia, EUA", 37.2, -120.5, "2026-06-08"),
  _mk("wildfires", "Incêndio — New South Wales, Austrália", -33.0, 147.0, "2026-06-07"),
  _mk("wildfires", "Incêndio — Algarve, Portugal", 37.1, -8.2, "2026-06-06"),
  _mk("wildfires", "Incêndio — Pantanal, Brasil", -17.7, -56.8, "2026-06-08"),
  _mk("wildfires", "Incêndio — Columbia Britânica, Canadá", 54.0, -125.0, "2026-06-05"),
  _mk("wildfires", "Incêndio — Sibéria, Rússia", 62.0, 105.0, "2026-06-04"),
  _mk("wildfires", "Incêndio — Andaluzia, Espanha", 37.4, -4.7, "2026-06-07"),
  _mk("wildfires", "Incêndio — Cabo, África do Sul", -33.9, 18.6, "2026-06-06"),
  _mk("wildfires", "Incêndio — Atenas, Grécia", 38.0, 23.7, "2026-06-08"),
  _mk("wildfires", "Incêndio — Oregon, EUA", 43.8, -120.5, "2026-06-05"),
  _mk("wildfires", "Incêndio — Chiang Mai, Tailândia", 18.8, 98.9, "2026-06-03"),
  _mk("wildfires", "Incêndio — Cerrado, Brasil", -12.0, -45.0, "2026-06-07"),
  // inundações (8)
  _mk("floods", "Inundação — Sylhet, Bangladesh", 24.9, 91.9, "2026-06-08"),
  _mk("floods", "Inundação — Rio Grande do Sul, Brasil", -30.0, -51.2, "2026-06-07"),
  _mk("floods", "Inundação — Renânia, Alemanha", 50.9, 6.9, "2026-06-06"),
  _mk("floods", "Inundação — Assam, Índia", 26.2, 92.9, "2026-06-08"),
  _mk("floods", "Inundação — Vale do Nilo, Sudão", 15.5, 32.5, "2026-06-05"),
  _mk("floods", "Inundação — Jacarta, Indonésia", -6.2, 106.8, "2026-06-04"),
  _mk("floods", "Inundação — Mississippi, EUA", 32.3, -90.2, "2026-06-06"),
  _mk("floods", "Inundação — Hubei, China", 30.6, 114.3, "2026-06-07"),
  // vulcões (3)
  _mk("volcanoes", "Vulcão — Merapi, Indonésia", -7.5, 110.4, "2026-06-08"),
  _mk("volcanoes", "Vulcão — Reykjanes, Islândia", 63.9, -22.4, "2026-06-07"),
  _mk("volcanoes", "Vulcão — Etna, Itália", 37.7, 15.0, "2026-06-06"),
  // tempestades (5)
  _mk("severeStorms", "Tempestade — Golfo do México", 25.0, -90.0, "2026-06-08"),
  _mk("severeStorms", "Tempestade — Oceano Índico", -12.0, 75.0, "2026-06-07"),
  _mk("severeStorms", "Tempestade — Filipinas", 13.0, 124.0, "2026-06-08"),
  _mk("severeStorms", "Tempestade — Caribe", 18.0, -66.0, "2026-06-06"),
  _mk("severeStorms", "Tempestade — Mar do Japão", 39.0, 135.0, "2026-06-05"),
  // terremotos (2)
  _mk("earthquakes", "Terremoto — Honshu, Japão", 36.2, 140.0, "2026-06-08"),
  _mk("earthquakes", "Terremoto — Região de Maule, Chile", -35.4, -72.0, "2026-06-07"),
];

Object.assign(window, { FATOS_BRASIL, CASOS, EONET_URL, CATEGORIAS, MOCK_EVENTOS });
