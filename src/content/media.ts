/**
 * BIBLIOTECA DE IMAGENS
 * ---------------------------------------------------------------
 * Todas as imagens atuais são REFERÊNCIAS CONCEITUAIS PROVISÓRIAS,
 * licenciadas pela Unsplash License (uso comercial permitido).
 * Nenhuma delas retrata a profissional ou o consultório real.
 *
 * Para substituir: coloque o arquivo em /public/images e troque
 * `src` por "/images/nome-do-arquivo.jpg" (o Next otimiza para AVIF/WebP).
 */

export type Media = {
  src: string;
  alt: string;
  /** Ponto focal para object-position, ex.: "50% 30%" */
  focus?: string;
  /** true = imagem provisória (exibe aviso discreto quando relevante) */
  provisional?: boolean;
};

const unsplash = (id: string, w = 2400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const media = {
  heroSmile: {
    src: unsplash("1489278353717-f64c6ee8a4d2"),
    alt: "Close de uma mulher sorrindo, com cabelos ondulados e luz natural quente",
    focus: "62% 45%",
    provisional: true,
  },
  smileMonochrome: {
    src: unsplash("1562337404-3044c84ac061", 1600),
    alt: "Retrato em preto e branco de uma mulher com sorriso espontâneo",
    focus: "50% 55%",
    provisional: true,
  },
  smileClose: {
    src: unsplash("1567516364473-233c4b6fcfbe", 1600),
    alt: "Detalhe de um sorriso natural em luz suave",
    focus: "50% 60%",
    provisional: true,
  },
  smileLips: {
    src: unsplash("1677026010083-78ec7f1b84ed", 1600),
    alt: "Detalhe de lábios e dentes em um sorriso sobre fundo claro",
    focus: "40% 50%",
    provisional: true,
  },
  implantDetail: {
    src: unsplash("1771442873035-474765b40ac6", 1600),
    alt: "Mão com luva segurando um implante dentário e uma coroa",
    focus: "50% 45%",
    provisional: true,
  },
  prosthesisModel: {
    src: unsplash("1777445826358-f95518f49b44", 1600),
    alt: "Modelo odontológico utilizado para demonstrar uma prótese dentária",
    focus: "50% 50%",
    provisional: true,
  },
  mirrorDetail: {
    src: unsplash("1698749778813-ad5f2814e50f", 1600),
    alt: "Espelho odontológico em primeiro plano com a cadeira do consultório desfocada ao fundo",
    focus: "45% 50%",
    provisional: true,
  },
  instrumentsWhite: {
    src: unsplash("1606811856475-5e6fcdc6e509", 1600),
    alt: "Espelho e sonda odontológica sobre superfície branca",
    focus: "50% 50%",
    provisional: true,
  },
  instrumentsGloved: {
    src: unsplash("1771442873038-dda05b6ca447", 1600),
    alt: "Mãos com luvas segurando instrumentos de exame odontológico",
    focus: "50% 50%",
    provisional: true,
  },
  instrumentsWall: {
    src: unsplash("1642844744022-d76a9af3711a", 2000),
    alt: "Instrumentos odontológicos organizados lado a lado em penumbra",
    focus: "50% 50%",
    provisional: true,
  },
  treatmentRoom: {
    src: unsplash("1704455306251-b4634215d98f", 2000),
    alt: "Sala de atendimento odontológico clara, com piso de madeira e cadeira odontológica",
    focus: "50% 55%",
    provisional: true,
  },
  treatmentRoomWide: {
    src: unsplash("1629909613654-28e377c37b09", 2000),
    alt: "Consultório odontológico moderno com cadeira e equipamentos",
    focus: "50% 50%",
    provisional: true,
  },
  receptionCream: {
    src: unsplash("1761095870661-c4ae15cac605", 2000),
    alt: "Ambiente em tons de creme com expositores minimalistas e iluminação suave",
    focus: "50% 50%",
    provisional: true,
  },
  vaseLight: {
    src: unsplash("1772442364571-c340bcc2efc0", 1600),
    alt: "Vasos de textura artesanal com galhos secos junto a uma janela",
    focus: "50% 50%",
    provisional: true,
  },
  ceilingCurve: {
    src: unsplash("1783685160668-ad5e18516d16", 2000),
    alt: "Teto circular em madeira com assentos minimalistas",
    focus: "50% 40%",
    provisional: true,
  },
  sunShadow: {
    src: unsplash("1772442364007-96a3d9022e63", 1600),
    alt: "Luz do sol projetando sombras em listras sobre uma parede clara",
    focus: "50% 50%",
    provisional: true,
  },
  stoneArch: {
    src: unsplash("1790513265360-aaf10d2dea05", 1600),
    alt: "Arco circular de pedra embutido em uma parede bege texturizada",
    focus: "50% 50%",
    provisional: true,
  },
  palmShadow: {
    src: unsplash("1783685157642-ec5a1b54b922", 1600),
    alt: "Sombras de folhas sobre uma parede e um banco minimalistas",
    focus: "50% 50%",
    provisional: true,
  },
  loungeCurve: {
    src: unsplash("1782718979452-13ae46c6f59d", 2000),
    alt: "Sala de espera com sofá curvo e painéis decorativos nas paredes",
    focus: "50% 55%",
    provisional: true,
  },
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof media;
