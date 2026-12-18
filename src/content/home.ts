/**
 * CONTEÚDO DA PÁGINA INICIAL
 * ---------------------------------------------------------------
 * Textos preliminares, escritos para o protótipo.
 * Tudo aqui está sujeito à validação da profissional — em especial
 * a lista de tratamentos, que pode ser editada livremente.
 *
 * Convenção: trechos entre *asteriscos* são renderizados em itálico
 * dourado nos títulos (ver componente <Emphasis />).
 */

import type { MediaKey } from "./media";

export const navigation = [
  { id: "inicio", label: "Início", href: "#inicio" },
  { id: "sobre", label: "Sobre", href: "#sobre" },
  { id: "tratamentos", label: "Tratamentos", href: "#tratamentos" },
  { id: "consultorio", label: "Consultório", href: "#consultorio" },
  { id: "contato", label: "Contato", href: "#contato" },
] as const;

export const hero = {
  eyebrow: "Odontologia estética & reabilitadora",
  titleLines: ["A beleza", "de um sorriso", "começa no *cuidado*."],
  lead: "Cada tratamento nasce de uma escuta atenta e de um planejamento feito sob medida, para que o resultado pareça, antes de tudo, seu.",
  primaryCta: "Agendar consulta",
  secondaryCta: { label: "Conhecer os tratamentos", href: "#tratamentos" },
  image: "heroSmile" as MediaKey,
};

export const manifesto = {
  label: "Filosofia",
  /** Palavras entre *asteriscos* recebem destaque dourado na revelação. */
  text: "Odontologia é um exercício de *precisão* e de *delicadeza*. Observar o rosto antes do dente, a *pessoa* antes do procedimento e, só então, desenhar o que cada sorriso pede.",
};

export const about = {
  label: "Sobre",
  index: "01",
  firstName: "Fernanda",
  lastName: "Montenegro",
  kicker: "Odontologia com tempo, clareza e critério.",
  paragraphs: [
    "O consultório de Fernanda Montenegro foi pensado para quem procura uma odontologia conduzida com calma. Cada etapa é explicada, cada decisão é compartilhada.",
    "A proposta é unir técnica e sensibilidade estética para cuidar da saúde bucal e da harmonia do sorriso, respeitando a história, o tempo e as expectativas de cada paciente.",
  ],
  principles: [
    { title: "Escuta", text: "A primeira consulta começa pelo que você tem a dizer." },
    { title: "Critério", text: "Indicações baseadas em avaliação clínica, nunca em fórmulas prontas." },
    { title: "Transparência", text: "Etapas, prazos e cuidados explicados antes de começar." },
    { title: "Proximidade", text: "Acompanhamento próximo durante e depois do tratamento." },
  ],
  /** Retrato oficial ainda não disponível: o layout exibe um quadro reservado. */
  portrait: null as MediaKey | null,
  portraitPlaceholderNote: "Espaço reservado para o retrato oficial",
  images: { main: "mirrorDetail", detail: "instrumentsGloved" } as const satisfies Record<string, MediaKey>,
};

export type Treatment = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  steps: string[];
  image: MediaKey;
};

export const treatmentsSection = {
  label: "Tratamentos",
  index: "02",
  title: "Tratamentos *sob medida*",
  intro:
    "Cada indicação parte de uma avaliação individual. Conheça as frentes de cuidado do consultório.",
  disclaimer: "Indicações, técnicas e prazos são definidos somente após avaliação clínica.",
};

export const treatments: Treatment[] = [
  {
    slug: "odontologia-estetica",
    name: "Odontologia estética",
    summary: "Harmonia entre forma, cor e proporção.",
    description:
      "Procedimentos que buscam equilíbrio entre dentes, gengiva e rosto. O planejamento considera proporções, expressão e naturalidade antes de qualquer intervenção.",
    steps: ["Análise facial e do sorriso", "Planejamento estético individual", "Abordagens conservadoras sempre que possível"],
    image: "smileClose",
  },
  {
    slug: "clareamento-dental",
    name: "Clareamento dental",
    summary: "Luminosidade com acompanhamento.",
    description:
      "Técnica para clarear a tonalidade dos dentes de forma controlada e supervisionada, com protocolo definido após avaliação da saúde bucal e da sensibilidade de cada paciente.",
    steps: ["Avaliação prévia da saúde bucal", "Protocolo em consultório ou supervisionado em casa", "Orientações para conservar o resultado"],
    image: "smileLips",
  },
  {
    slug: "reabilitacao-oral",
    name: "Reabilitação oral",
    summary: "Função, conforto e estética, juntos.",
    description:
      "Planejamento global para devolver a função mastigatória, o conforto e a estética em casos de desgastes, perdas dentárias ou restaurações extensas.",
    steps: ["Diagnóstico completo e exames complementares", "Plano de tratamento em etapas", "Integração entre diferentes áreas da odontologia"],
    image: "mirrorDetail",
  },
  {
    slug: "implantes-dentarios",
    name: "Implantes dentários",
    summary: "Base estável para repor dentes perdidos.",
    description:
      "Os implantes substituem a raiz de dentes ausentes e servem de suporte para coroas ou próteses. A indicação depende de avaliação clínica e de exames de imagem.",
    steps: ["Avaliação óssea por exames de imagem", "Planejamento da posição do implante", "Acompanhamento da cicatrização"],
    image: "implantDetail",
  },
  {
    slug: "facetas-de-porcelana",
    name: "Facetas de porcelana",
    summary: "Lâminas finas, desenho preciso.",
    description:
      "Lâminas cerâmicas aplicadas sobre a face visível dos dentes para ajustar forma, cor ou pequenos desalinhamentos. O desenho é definido em conjunto com o paciente.",
    steps: ["Ensaio estético antes da execução", "Seleção personalizada de cor e forma", "Orientações de manutenção"],
    image: "smileMonochrome",
  },
  {
    slug: "protese-dentaria",
    name: "Prótese dentária",
    summary: "Reposição com naturalidade.",
    description:
      "Próteses fixas ou removíveis para repor dentes ausentes, devolvendo mastigação e estética com materiais e encaixe definidos caso a caso.",
    steps: ["Moldagem ou escaneamento", "Provas e ajustes de encaixe", "Revisões periódicas"],
    image: "prosthesisModel",
  },
];

export const journey = {
  label: "Experiência",
  index: "03",
  title: "Um cuidado que acontece *em etapas*.",
  intro:
    "Do primeiro contato ao acompanhamento, cada momento tem um propósito. Você sempre sabe qual é o próximo passo.",
  steps: [
    { title: "Acolhimento", text: "Um primeiro encontro sem pressa, para entender o que motivou a sua visita, seu histórico e suas expectativas." },
    { title: "Avaliação", text: "Exame clínico detalhado e, quando necessário, exames complementares para um diagnóstico preciso." },
    { title: "Planejamento", text: "Um plano individual apresentado com clareza: etapas, alternativas, prazos e investimento." },
    { title: "Tratamento", text: "Execução cuidadosa, em um ambiente pensado para o seu conforto em cada sessão." },
    { title: "Acompanhamento", text: "Revisões e orientações para preservar a saúde e a estética do sorriso ao longo do tempo." },
  ],
  image: "instrumentsWall" as MediaKey,
};

export const clinic = {
  label: "Consultório",
  index: "04",
  title: "Um espaço feito *para acolher*.",
  text: "Luz suave, materiais naturais e privacidade em cada atendimento. Um ambiente em que o tempo desacelera.",
  notice: "Imagens conceituais, que serão substituídas por fotografias do consultório.",
  gallery: [
    { image: "loungeCurve", caption: "Recepção", ratio: "wide" },
    { image: "treatmentRoom", caption: "Sala de atendimento", ratio: "portrait" },
    { image: "vaseLight", caption: "Detalhes", ratio: "square" },
    { image: "ceilingCurve", caption: "Arquitetura", ratio: "wide" },
    { image: "sunShadow", caption: "Luz natural", ratio: "portrait" },
    { image: "receptionCream", caption: "Espera", ratio: "square" },
  ] as { image: MediaKey; caption: string; ratio: "wide" | "portrait" | "square" }[],
};

/**
 * DEPOIMENTOS — desativado até existirem relatos reais e autorizados.
 * Para ativar: preencha `items` e mude `enabled` para true.
 * Atenção às normas do CFO sobre publicidade odontológica.
 */
export const testimonials = {
  enabled: false,
  label: "Depoimentos",
  title: "Palavras de *quem confia*.",
  items: [] as { quote: string; author: string; context?: string }[],
};

export const faq = {
  label: "Dúvidas frequentes",
  index: "05",
  title: "Antes da *primeira consulta*.",
  intro: "Algumas respostas para que você chegue tranquilo ao consultório.",
  items: [
    {
      q: "Como faço para agendar uma consulta?",
      a: "Pelos canais indicados na seção de contato. Após a sua mensagem, retornamos para confirmar a data e o horário mais adequados para você.",
    },
    {
      q: "Como funciona a primeira consulta?",
      a: "Ela é dedicada a ouvir você, conhecer seu histórico de saúde e realizar uma avaliação clínica. A partir dela, os próximos passos são apresentados com clareza.",
    },
    {
      q: "Preciso levar algum documento ou exame?",
      a: "Traga um documento com foto e, se tiver, exames odontológicos recentes e a lista de medicamentos em uso. Isso ajuda a compor uma avaliação mais completa.",
    },
    {
      q: "Quanto tempo dura um tratamento?",
      a: "Depende de cada caso. O número de sessões e os prazos estimados fazem parte do plano de tratamento, apresentado após a avaliação.",
    },
    {
      q: "Posso tirar dúvidas antes de agendar?",
      a: "Sim. Envie sua pergunta pelos canais de contato. Orientações clínicas específicas, porém, dependem de uma avaliação presencial.",
    },
    {
      q: "E se eu precisar remarcar?",
      a: "Basta avisar com antecedência pelos canais de contato, para que o horário possa ser reorganizado com tranquilidade.",
    },
  ],
};

export const contactSection = {
  label: "Agendamento",
  index: "06",
  title: "O primeiro passo é *uma conversa*.",
  lead: "Conte um pouco sobre o que você procura. Retornamos para combinar o melhor horário para a sua avaliação.",
  cta: "Agendar pelo WhatsApp",
  pendingLabel: "Em breve",
  image: "palmShadow" as MediaKey,
};
