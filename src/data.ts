import { calculateChannelShare } from './utils/metrics';

export const openingData = {
  eyebrow: "01 · Capa & Identificação do Projeto",
  titlePrefix: "Retrospectiva 2026 & Planejamento 1º Semestre",
  titleHighlight: "2027",
  client: "Green Açaí",
  tagline: "Do Igapó ao delivery: construindo o canal próprio de quem serve felicidade há 12 anos",
};

export interface PerformanceBarMetric {
  label: string;
  metaValue: string;
  googleValue: string;
  metaShare: number;
}

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
  fillPercent: number;
  subLabel?: string;
}

export const performance2026Data = {
  eyebrow: "02 · Resultados de Mídia & Faturamento Consolidado",
  title: "Faturamento & Mídia 2026",
  subtitle:
    "Consolidado de 11/06 a 13/12/2026 · Meta Ads e pedidos pagos rastreados no cardápio próprio (Saipos, Pixel + API).",
  featuredRevenue: {
    eyebrow: "FATURAMENTO RASTREADO NO CARDÁPIO · 2026 (11/06–13/12)",
    numericValue: 2016.80,
    decimals: 2,
    prefix: "R$ ",
    suffix: "",
    unitNote:
      "34 pedidos pagos no Saipos atribuídos ao Meta Ads · ticket médio R$ 59,32 · mídia no período R$ 4,76 mil (ROAS 0,42x sobre todo o investimento; 0,64x só nas campanhas de venda). Na nova campanha de cardápio (09–13/12): 5 pedidos (R$ 353,30 · ROAS 1,85x · CPA R$ 38,24).",
    extraNote:
      "Contexto da loja: R$ 170–180 mil/mês (picos de R$ 220–240 mil no verão e ~R$ 100 mil no inverno) · 60% salão / 40% delivery."
  },
  channelComparison: {
    title: "DISTRIBUIÇÃO DA VERBA META ADS (11/06–13/12/2026)",
    subtitle: "Total investido: R$ 4,76 mil · 1,38 milhão de impressões · 315 mil pessoas alcançadas",
    primaryLabel: "Vendas (Cardápio)",
    secondaryLabel: "Alcance / Reconhecimento",
    footnote:
      "Os 5% restantes: WhatsApp (R$ 151, 1 conversa, 0 venda) e tráfego para o iFood (R$ 121, 466 cliques a R$ 0,26, vendas não rastreáveis).",
    rows: [
      {
        label: "Investimento",
        metaValue: "R$ 3.130,80 (66%)",
        googleValue: "R$ 1.360,59 (29%)",
        metaShare: calculateChannelShare(3130.80, 1360.59)
      },
      {
        label: "Impressões",
        metaValue: "391.427",
        googleValue: "946.109",
        metaShare: calculateChannelShare(391427, 946109)
      },
      {
        label: "Visitas ao Cardápio",
        metaValue: "1.966",
        googleValue: "85",
        metaShare: calculateChannelShare(1966, 85)
      },
      {
        label: "Pedidos",
        metaValue: "34 (CPA R$ 92,08)",
        googleValue: "0",
        metaShare: calculateChannelShare(34, 0)
      }
    ] as PerformanceBarMetric[]
  },
  cards: [
    {
      label: "INVESTIMENTO 2026",
      value: "R$ 4,76 mil",
      detail: "Vendas 66% · Alcance 29%",
      fillPercent: 66
    },
    {
      label: "IMPRESSÕES",
      value: "1,38 milhão",
      detail: "315 mil pessoas alcançadas",
      fillPercent: 92
    },
    {
      label: "PEDIDOS RASTREADOS",
      value: "34 pedidos",
      detail: "R$ 2.017 · ticket R$ 59 · ROAS 0,42x",
      fillPercent: 42
    },
    {
      label: "VISITAS AO CARDÁPIO",
      value: "2.369",
      detail: "Visualizações da página do Saipos",
      fillPercent: 79
    },
    {
      label: "CARRINHOS & CHECKOUTS",
      value: "194 / 89",
      detail: "8% das visitas viram carrinho",
      fillPercent: 46
    }
  ] as PerformanceCardMetric[]
};

export interface CreativeWin {
  id: string;
  badge: string;
  title: string;
  offerTested: string;
  visualStat: string;
  visualPercent: number;
  imageSrc: string;
  metrics: { label: string; value: string }[];
}

export const winsSectionData = {
  eyebrow: "03 · Criativos Campeões & Estratégias Visuais",
  title: "Criativos Campeões & Estratégias",
  subtitle:
    "Meta Ads (11/06–21/12/2026): vídeo real liderou compras e CTR. Público quente (seguidores e engajados 60d) gerou 33 das 40 compras a R$ 56,92 — cerca de ⅓ do custo do público amplo.",
  creatives: [
    {
      id: "win-final-de-semana",
      badge: "CAMPANHA DE VENDAS · 09–21/12/2026",
      title: "Final de Semana",
      offerTested:
        "Mais compras e melhor CTR, com 10 das 11 compras da campanha.",
      visualStat: "10 compras",
      visualPercent: 92,
      imageSrc: "/assets/aistudio/e1a9d041-1492-4bdc-a57f-244609340e89_bc3bce93.png",
      metrics: [
        { label: "Compras", value: "10" },
        { label: "Custo por compra", value: "R$ 40,86" },
        { label: "CTR no link", value: "0,85%" }
      ]
    },
    {
      id: "win-melhor-do-sul",
      badge: "CAMPANHA DE VENDAS · 09–21/12/2026",
      title: "Melhor Açaí do Sul",
      offerTested:
        "Menor custo por clique da campanha e segundo melhor CTR (média da campanha: R$ 1,60).",
      visualStat: "R$ 1,09 / clique",
      visualPercent: 86,
      imageSrc: "/assets/aistudio/a8c5af81-db0a-40da-8e51-a375dd62c4c0_56bbacc5.png",
      metrics: [
        { label: "CTR no link", value: "0,75%" },
        { label: "Custo por clique no link", value: "R$ 1,09" },
        { label: "Investido", value: "R$ 14,20" }
      ]
    },
    {
      id: "win-melhor-do-mundo",
      badge: "RECONHECIMENTO · 26/10–23/11/2026",
      title: "Melhor Açaí do Mundo",
      offerTested:
        "60% dos ThruPlays da campanha com 25% da verba.",
      visualStat: "2.321 ThruPlays",
      visualPercent: 82,
      imageSrc: "/assets/aistudio/image_82df3d50.png",
      metrics: [
        { label: "ThruPlays", value: "2.321" },
        { label: "Custo por ThruPlay", value: "R$ 0,04" },
        { label: "Pessoas alcançadas", value: "37.598" }
      ]
    }
  ] as CreativeWin[],
  googleHighlight: {
    badge: "DESTAQUE META ADS · CAMPANHAS DE VENDA 2026",
    title: "Performance por Campanha de Compra no Cardápio",
    subtitle:
      "Compra direta no Saipos com horário de pico e vídeo real foram as únicas frentes com ROAS perto de 1x ou acima.",
    campaigns: [
      {
        name: "Vendas | Cardápio | Dez26 (09–13/12)",
        metrics: [
          { label: "Investimento / Visitas", value: "R$ 191,18 · 103 visitas" },
          { label: "Carrinhos / Checkouts", value: "12 · 7" },
          { label: "Custo por pedido", value: "R$ 38,24" },
          { label: "Pedidos", value: "5 (R$ 353,30 · ROAS 1,85x)" }
        ]
      },
      {
        name: "Teste de Programação de Horários (jul–out/26)",
        metrics: [
          { label: "Investimento / Visitas", value: "R$ 1.474,10 · 938 visitas" },
          { label: "Carrinhos / Checkouts", value: "109 · 58" },
          { label: "Custo por pedido", value: "R$ 67,00" },
          { label: "Pedidos", value: "22 (R$ 1.303,80 · ROAS 0,88x)" }
        ]
      }
    ]
  }
};

export interface LearningCardItem {
  variant: 'worked' | 'avoid';
  tag: string;
  title: string;
  text: string;
  newRule: string;
}

export const learningsSectionData = {
  eyebrow: "04 · Aprendizados",
  title: "O Que Funcionou × O Que Evitar · Regras 2027",
  subtitle: "Diretrizes tiradas dos dados de mídia, do funil do Saipos e do grupo entre jun e dez/2026.",
  items: [
    {
      variant: "worked",
      tag: "FUNCIONOU · CRIATIVOS / PRODUÇÃO",
      title: "Material real > imagem de IA",
      text: "Os 3 anúncios mais eficientes do ano são vídeos reais (23 pedidos a R$ 49,31). Os estáticos de pote feitos com IA foram reprovados 4 vezes pela Viviane (20/10, 27/10, 29/10 e 06/11).",
      newRule: "só material real, captação mensal com data fixa (Felipe Campezoni), banco de takes por produto e logo sempre verde."
    },
    {
      variant: "worked",
      tag: "FUNCIONOU · OFERTA / CARDÁPIO",
      title: "Cardápio enxuto + verba só em compra",
      text: "Depois do cardápio enxugado (01/12) e da nova campanha (09/12), o custo por pedido caiu de R$ 192,83 (Vendas Delivery, out–dez) para R$ 38,24, com ROAS de 1,85x.",
      newRule: "toda campanha de venda aponta para o Saipos com preço visível na peça; copos prontos no topo antes do \"Monte o seu\"."
    },
    {
      variant: "avoid",
      tag: "EVITAR · FUNIL / CONVERSÃO",
      title: "Carrinho abandonado no cardápio",
      text: "2.369 visitas → 194 carrinhos (8%) → 89 checkouts → 34 pedidos. Em novembro, a adição ao carrinho ficou em 20% contra a meta de 50%. Anúncio sem preço gerou clique curioso; anúncio antigo de hambúrguer ficou no ar (10/11).",
      newRule: "copos prontos e combos com preço fechado, revisão mensal dos meios de pagamento e checagem semanal de anúncios ativos (nada fora do cardápio)."
    }
  ] as LearningCardItem[]
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export const projectTimeline2026Data = {
  eyebrow: "05 · Volume de Entregas & Rituais do Projeto",
  title: "Volume de Entregas & Governança 2026",
  subtitle: "Entregas técnicas, rituais e estrutura de venda implementadas entre mai e dez/2026.",
  phases: [
    {
      label: "REUNIÕES & RITUAIS",
      value: "10 reuniões",
      detail:
        "Kickoff (25/05), ROPREs de jun, jul, ago e set, alinhamentos 28/09, 07/10, 27/10, Foz (05/11) e check-in 03/12 + resumo semanal no grupo desde out."
    },
    {
      label: "CRIATIVOS & CONTEÚDO",
      value: "97 anúncios",
      detail:
        "Roteiros em 3 pilares (Food Porn, Reviews e Fabricação · 23/10), +360 takes organizados por produto (24–26/11) e 2 remessas de vídeo aprovadas (28/11 e 07/12)."
    },
    {
      label: "ESTRUTURA & CARDÁPIO",
      value: "10 campanhas + Saipos",
      detail:
        "Pixel + API de conversões no Saipos (evento de compra), cardápio enxugado para os campeões (01/12), copy da LP aprovada (09/11) e seção de copos prontos em montagem."
    }
  ] as TimelinePhaseItem[]
};

export interface MediaScaleStage {
  stage: string;
  period: string;
  budget: string;
  leadsRange: string;
  cplTarget: string;
  qualification: string;
  barPercent: number;
}

export interface NewIdeaItem {
  id: string;
  title: string;
  impact: string;
  detail: string;
}

export const goals2027Data = {
  eyebrow: "06 · Visão, Metas de Crescimento & Escala de Mídia",
  title: "Visão 2027, Metas & Novas Alavancas",
  expansion: {
    digitalTargetNumeric: 4,
    digitalTargetCaption: "em vendas rastreadas no cardápio próprio (Saipos)"
  },
  mediaScale: {
    eyebrow: "ESCALA DE MÍDIA & PROJEÇÃO",
    title: "Evolução de Investimento, Pedidos & Custo por Pedido",
    subtitle:
      "Critério de conversão: pedido pago no cardápio próprio (evento de compra do Pixel + API), não clique nem abertura de cardápio. Vendas do iFood ficam fora da conta por não serem rastreáveis.",
    stages: [
      {
        stage: "Histórico · Q4/2026",
        period: "out–dez/26",
        budget: "R$ 665–925/mês",
        leadsRange: "2–5 pedidos/mês",
        cplTarget: "CPA R$ 192 (nov) → R$ 38 (dez)",
        qualification: "Pausa de conversão, cardápio enxugado e nova campanha de cardápio",
        barPercent: 38
      },
      {
        stage: "Q1 2027 · Consolidação",
        period: "jan–mar/27",
        budget: "R$ 1.000–1.200/mês",
        leadsRange: "25–30 pedidos/mês",
        cplTarget: "CPA ≤ R$ 40",
        qualification: "Vídeos reais campeões no ar, copos prontos, combos e recompra",
        barPercent: 60
      },
      {
        stage: "Q2 2027 · Escala Qualificada",
        period: "abr–jun/27",
        budget: "R$ 2.000–2.500/mês",
        leadsRange: "55–70 pedidos/mês",
        cplTarget: "CPA ≤ R$ 35",
        qualification: "Foz do Iguaçu, Dia das Mães e contingência de inverno (pastel)",
        barPercent: 95
      }
    ] as MediaScaleStage[]
  },
  newIdeasSection: {
    eyebrow: "ALAVANCAS DE CRESCIMENTO 2027",
    title: "Novas Alavancas de Crescimento",
    ideas: [
      {
        id: "copos-prontos",
        title: "Copos prontos no topo do Saipos",
        impact: "CONVERSÃO NO CARDÁPIO",
        detail:
          "Combinações campeãs (leite em pó, morango e banana) com preço fechado antes do \"Monte o seu\". Ataca a adição ao carrinho de 20% (meta 50%)."
      },
      {
        id: "combos-pos-cmv",
        title: "Combos 700 ml / 1 L + pastel",
        impact: "TICKET MÉDIO · PÓS-CMV",
        detail:
          "Combos com margem calculada pela planilha de CMV para subir o ticket rastreado (hoje R$ 59)."
      },
      {
        id: "cardapio-verao",
        title: "Cardápio de verão",
        impact: "VERÃO = PICO DE R$ 220–240 MIL",
        detail:
          "Frapê de café, milkshake de torta de limão e sanduíche natural puxando os meses mais fortes do ano."
      },
      {
        id: "regua-recompra",
        title: "Régua de recompra da base Saipos",
        impact: "RECOMPRA",
        detail:
          "Remarketing para compradores e visitantes do cardápio com condição de volta. Os 194 carrinhos abandonados de 2026 são o ponto de partida."
      }
    ] as NewIdeaItem[]
  },
  creativeIdeasSection: {
    eyebrow: "COMUNICAÇÃO & CRIATIVOS · META ADS",
    title: "Novas Ideias de Criativos",
    ideas: [
      {
        id: "da-fabrica-pro-copo",
        title: "\"Da fábrica pro copo\"",
        impact: "BASTIDORES · 12 ANOS",
        detail:
          "Fábrica própria, açaí sem adição de açúcar (só açaí e xarope de guaraná). Usa os takes de produção que ainda faltam captar."
      },
      {
        id: "treinou-hoje-arenas",
        title: "\"Treinou hoje?\" nas arenas",
        impact: "PÚBLICO FITNESS",
        detail:
          "Continuação do campeão #03 com Açaí Zero e shakes proteicos, gravado em beach tennis e corrida."
      },
      {
        id: "fim-de-tarde-no-green",
        title: "\"Fim de tarde no Green\"",
        impact: "LIFESTYLE · IGAPÓ",
        detail:
          "Pôr do sol na orla, famílias e crianças no container. Reforça o salão de 120 lugares e o público família."
      },
      {
        id: "esfriou-pastel",
        title: "\"Esfriou? Pastel\"",
        impact: "GATILHO DE CLIMA",
        detail:
          "Pastel de queijo saindo quente, ativado só em dias frios e chuvosos, quando o açaí cai e o salgado segura o caixa."
      }
    ] as NewIdeaItem[]
  }
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  title: string;
  period: string;
  budgetNumeric?: number;
  previewImageSrc?: string;
  previewImageAlt?: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle?: string;
  monthTotal?: string;
  campaigns: CampaignCardItem[];
}

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    campaigns: [
      {
        title: "Verão Green",
        period: "02/01–28/02",
        fields: [
          {
            label: "OFERTA / PRODUTO",
            value: "Lançamentos de verão (frapê de café, milkshake de torta de limão, sanduíche natural) + copos prontos."
          },
          { label: "CANAL", value: "Meta Vendas → cardápio Saipos." },
          { label: "CRIATIVO / ÂNGULO", value: "Vídeo real de cada lançamento + \"Primeira colherada\"." }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    campaigns: [
      {
        title: "Carnaval no Igapó",
        period: "01–10/02 (Carnaval 06–09/02)",
        fields: [
          { label: "OFERTA / PRODUTO", value: "Combos 700 ml / 1 L (pós-CMV)." },
          { label: "CANAL", value: "Meta Vendas + alcance local no raio de 5 km." },
          { label: "CRIATIVO / ÂNGULO", value: "Fim de tarde no Green." }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Março",
    quarterLabel: "Q1 · 2027",
    campaigns: [
      {
        title: "Treinou Hoje? · Açaí Zero",
        period: "março",
        fields: [
          { label: "OFERTA / PRODUTO", value: "Açaí Zero + shakes proteicos." },
          { label: "CANAL", value: "Meta (interesses em corrida, beach tennis e academia)." },
          { label: "CRIATIVO / ÂNGULO", value: "Gravações reais em arena e corrida." }
        ]
      },
      {
        title: "Páscoa Green",
        period: "15–28/03",
        fields: [
          { label: "OFERTA / PRODUTO", value: "Copo especial de Páscoa." },
          { label: "CANAL", value: "Meta Vendas + Instagram." },
          { label: "CRIATIVO / ÂNGULO", value: "Montagem do copo em vídeo real." }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Abril",
    quarterLabel: "Q2 · 2027",
    campaigns: [
      {
        title: "Reativação Q2",
        period: "01–30/04",
        fields: [
          { label: "OFERTA / PRODUTO", value: "Recompra para os compradores do Q1." },
          { label: "CANAL", value: "Remarketing Meta + Instagram." },
          { label: "CRIATIVO / ÂNGULO", value: "Depoimento real de cliente." }
        ]
      },
      {
        title: "Expansão de Mídia",
        period: "a partir de abr (Q2)",
        fields: [
          {
            label: "OBJETIVO / ESCALA",
            value: "Subir de R$ 1.000 para R$ 2.000–2.500/mês se o CPA rastreado do Q1 ficar ≤ R$ 40 e a adição ao carrinho estiver subindo rumo aos 50%."
          },
          { label: "CANAL", value: "Meta nas frentes de menor CPA (vídeos reais + copos prontos)." },
          { label: "PROJEÇÃO", value: "Calibrada por CPA, taxa de carrinho e ticket apurados no período anterior." }
        ]
      }
    ]
  },
  {
    index: "05",
    month: "Maio",
    quarterLabel: "Q2 · 2027",
    campaigns: [
      {
        title: "Dia das Mães no Green",
        period: "01–09/05",
        fields: [
          { label: "OFERTA / PRODUTO", value: "Experiência no salão + combo para levar." },
          { label: "CANAL", value: "Meta Vendas + alcance no raio de 5 km." },
          { label: "CRIATIVO / ÂNGULO", value: "Famílias no container do Igapó." }
        ]
      },
      {
        title: "Esfriou? Pastel",
        period: "mai–jun (dias frios)",
        fields: [
          { label: "OFERTA / PRODUTO", value: "Pastel de queijo + salgados no delivery." },
          { label: "CANAL", value: "Meta Vendas ligado e desligado pela previsão do tempo." },
          { label: "CRIATIVO / ÂNGULO", value: "Pastel saindo quente." }
        ]
      }
    ]
  },
  {
    index: "06",
    month: "Junho",
    quarterLabel: "Q2 · 2027",
    campaigns: [
      {
        title: "Arraiá Green",
        period: "junho",
        fields: [
          { label: "OFERTA / PRODUTO", value: "Festa junina no salão + combo duplo de Dia dos Namorados (12/06)." },
          { label: "CANAL", value: "Meta + Instagram." },
          { label: "CRIATIVO / ÂNGULO", value: "Bastidores da festa no salão." }
        ]
      }
    ]
  }
];

export const premisesAndRisksData = {
  eyebrow: "08 · Premissas, Responsabilidades & Riscos",
  title: "Compromissos Lado Green Açaí & Lado V4",
  subtitle: "Alinhamentos contínuos para preservar conversão, velocidade de execução e escala previsível.",
  clientSide: {
    title: "Compromissos da Green Açaí",
    points: [
      "Captação mensal com data fixa (Felipe): lançamentos, shakes, fábrica e 1 vídeo de cliente por mês.",
      "Aprovar criativos e ofertas em até 48h."
    ]
  },
  agencySide: {
    title: "Compromissos da V4",
    points: [
      "Resumo semanal no grupo e check-in mensal com Viviane e Taka.",
      "Controle de CPA e ROAS por campanha, com verba concentrada em compra no cardápio.",
      "Checagem semanal de anúncios ativos: nada fora do cardápio, reprovado ou parado."
    ]
  },
  risksTitle: "RISCOS PRINCIPAIS & PONTOS DE ATENÇÃO",
  risks: [
    "Clima: chuva e inverno derrubam o açaí (~R$ 100 mil/mês no inverno)."
  ]
};

export interface DeliveryRowItem {
  when: string;
  periodDetail?: string;
  what: string;
  who: string;
}

export const deliveriesTableData = {
  eyebrow: "09 · Rotina de Execução — O Quê, Quem & Quando",
  title: "Cadência de Execução Mês a Mês (Jan–Jun/2027)",
  subtitle: "Responsabilidades e marcos conectados ao plano tático e à governança semanal.",
  rows: [
    {
      when: "Janeiro · até 08/01",
      what: "Verão Green e Volta pro Green no ar; copos prontos e lançamentos com foto real no Saipos.",
      who: "V4 (Manu, Giovanna) + Kaiky"
    },
    {
      when: "Janeiro · até 15/01",
      what: "Planilha de CMV entregue e combos 700 ml / 1 L precificados; LP de franquias publicada.",
      who: "Taka + Viviane · Andreas + Giovanna"
    },
    {
      when: "Janeiro · toda semana",
      what: "Resumo semanal no grupo e relatório de tráfego com CPA, carrinho e pedidos.",
      who: "Andreas + Manu"
    },
    {
      when: "Janeiro · 1ª semana",
      what: "Check-in mensal com fechamento de dezembro e abertura de janeiro.",
      who: "Andreas + Viviane"
    },
    {
      when: "Fevereiro · 01/02",
      what: "Lançamento de Carnaval no Igapó e da campanha de Foz do Iguaçu.",
      who: "V4 + Viviane (aprovação)"
    },
    {
      when: "Fevereiro · até 10/02",
      what: "Captação de shakes, fábrica e Açaí Zero em arena e corrida.",
      who: "Felipe Campezoni"
    },
    {
      when: "Março · até 31/03",
      what: "Treinou Hoje? e Páscoa Green; fechamento do Q1 por produto.",
      who: "V4 + Viviane + Taka"
    },
    {
      when: "Abril · 01–30/04",
      what: "Reativação Q2 e revisão de verba conforme critério de escala (CPA ≤ R$ 40).",
      who: "Andreas + Manu + Taka"
    },
    {
      when: "Maio · a partir de 01/05",
      what: "Dia das Mães e gatilho de clima (pastel).",
      who: "V4 + Felipe"
    },
    {
      when: "Junho · até 30/06",
      what: "Arraiá Green, campanha de franquias, fechamento do semestre e plano do 2º semestre.",
      who: "Todos (Green + Squad V4)"
    },
    {
      when: "Contínuo · semanal/mensal",
      what: "Relatório semanal · checagem de anúncios ativos · funil do Saipos · dashboard mensal · captação mensal.",
      who: "Manu, Andreas, Giovanna, Felipe"
    }
  ] as DeliveryRowItem[]
};

export const closingData = {
  eyebrow: "10 · Encerramento & Mensagem de Visão",
  headline: "Em 2026 validamos a força do tráfego. Em 2027, iremos escalar essa demanda para se tornarem vendas.",
  subheadline: "Em 2027, vamos levar essa dose direto ao cardápio de cada casa a 5 km dela."
};
