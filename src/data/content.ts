/** Conteúdo das seções. Textos marcados com CONFIRMAR COM CLIENTE são placeholders. */

export type IconName = "fue" | "trico" | "avaliacao" | "barba";

export const treatments: { icon: IconName; title: string; sub: string; text: string; image?: string; imageAlt?: string }[] = [
  {
    icon: "fue",
    title: "Transplante Capilar FUE",
    sub: "Unidade folicular a unidade folicular",
    image: "/img/proc-fue.jpg",
    imageAlt: "Equipe paramentada realizando a implantação dos fios durante um transplante capilar FUE",
    text: "Técnica em que as unidades foliculares são retiradas individualmente da área doadora e implantadas com planejamento de ângulo, direção e densidade, buscando um resultado harmônico com o seu rosto.",
  },
  {
    icon: "trico",
    title: "Tricologia",
    sub: "Diagnóstico e tratamento da queda",
    image: "/img/proc-trico.jpg",
    imageAlt: "Exame de tricoscopia no couro cabeludo de um paciente",
    text: "Investigação das causas da queda e do afinamento dos fios, com exame do couro cabeludo e tricoscopia quando indicada. O tratamento clínico é definido para a sua realidade, com ou sem transplante.",
  },
  {
    icon: "avaliacao",
    title: "Avaliação capilar individual",
    sub: "O primeiro passo de tudo",
    image: "/img/proc-aval.jpg",
    imageAlt: "Profissional de luvas examinando o couro cabeludo com um tricoscópio durante a avaliação",
    text: "Uma consulta sem pressa para entender o seu histórico, analisar a área doadora e as regiões de rarefação e apresentar, com transparência, as possibilidades de tratamento para o seu caso.",
  },
  // CONFIRMAR COM CLIENTE: barba e sobrancelha. Basta descomentar (o grid se reorganiza sozinho).
  // {
  //   icon: "barba",
  //   title: "Transplante de barba",
  //   sub: "Preenchimento de falhas",
  //   text: "Texto a definir com a clínica.",
  // },
];

export const journey = [
  { title: "Avaliação", text: "Conversa detalhada, exame do couro cabeludo e entendimento das suas expectativas." },
  { title: "Planejamento", text: "Desenho personalizado e definição do tratamento mais adequado para o seu caso." },
  { title: "Procedimento", text: "Realizado com técnica FUE, anestesia local e uma equipe atenta ao seu conforto." },
  { title: "Pós-operatório", text: "Orientações claras, retornos programados e canal aberto para tirar dúvidas." },
  { title: "Resultado e acompanhamento", text: "Evolução gradual dos fios, acompanhada de perto pela equipe ao longo dos meses." },
];

/** CONFIRMAR COM CLIENTE: fotos de antes e depois autorizadas pelos pacientes (src vazio = placeholder). */
/**
 * Antes e depois. Enquanto a clínica só tem as montagens prontas, usamos `montage` (imagem fixa).
 * CONFIRMAR COM CLIENTE: quando chegarem as fotos separadas, preencha `before` e `after`
 * e remova `montage`: o comparador de arrastar volta a aparecer sozinho.
 */
export const cases: { label: string; region: string; before: string; after: string; montage?: string; montageAlt?: string }[] = [
  {
    label: "Caso 01",
    region: "Tratamento capilar",
    before: "",
    after: "",
    montage: "/img/aed-01.jpg",
    montageAlt: "Antes e depois de tratamento capilar: região do topo da cabeça com fios mais densos após o tratamento",
  },
  {
    label: "Caso 02",
    region: "Tratamento capilar",
    before: "",
    after: "",
    montage: "/img/aed-02.jpg",
    montageAlt: "Antes e depois de tratamento capilar: coroa vista de cima com maior cobertura após o tratamento",
  },
  {
    label: "Caso 03",
    region: "Tratamento capilar",
    before: "",
    after: "",
    montage: "/img/aed-03.jpg",
    montageAlt: "Antes e depois de tratamento capilar: linha frontal com fios mais preenchidos após o tratamento",
  },
];

/** CONFIRMAR COM CLIENTE: texto real dos depoimentos e link de cada vídeo. */
/**
 * Depoimentos em vídeo (arquivos em public/videos, capas em public/img).
 * Os títulos são falas reais dos pacientes nos vídeos; o restante é resumo da história.
 */
export const testimonials: { name: string; info: string; title: string; text: string; video: string; poster: string }[] = [
  {
    name: "Kátia",
    info: "Transplante capilar feminino",
    title: "Um sonho de *adolescência.*",
    text: "Desde a adolescência, a Kátia convivia com o incômodo da testa mais alta, uma característica de família. Na Encorpe, foi acolhida desde o primeiro contato, recebeu um planejamento pensado para a sua realidade e teve a equipe por perto durante todo o pós-operatório.",
    video: "/videos/depo-katia.mp4",
    poster: "/img/depo-katia.jpg",
  },
  {
    name: "Mateus",
    info: "Veio do Piauí · pós-transplante",
    title: "Faça uma avaliação, porque vale *muito a pena.*",
    text: "A queda começou aos 19, 20 anos e incomodava muito por ele ser tão jovem. O Mateus conta como foi realizar o implante capilar na Encorpe, com o apoio da equipe desde o dia da avaliação até hoje.",
    video: "/videos/depo-mateus.mp4",
    poster: "/img/depo-mateus.jpg",
  },
  {
    name: "Djalma",
    info: "Morador de Uruçuca · 1 ano pós-transplante",
    title: "Tô muito alegre, ó como é que tá *meu cabelo hoje!*",
    text: "Depois de uma fase difícil, o Djalma viu o cabelo cair muito e decidiu buscar o transplante. Chegou animado para operar no mesmo dia, mas antes fez todos os exames necessários, porque segurança vem primeiro. Hoje já indica a Encorpe aos amigos de Uruçuca.",
    video: "/videos/depo-djalma.mp4",
    poster: "/img/depo-djalma.jpg",
  },
];

/**
 * Dúvidas frequentes. Base: perguntas reais respondidas pela clínica nos stories ("Curiosidades"),
 * reescritas sem promessa de resultado, sem preço e sem indicação de produto (regras do CFM).
 */
export const faq = [
  {
    q: "Como saber se o transplante é indicado para o meu caso?",
    a: "Tudo começa pela avaliação. Nela, entendemos as suas queixas, investigamos a causa da queda e examinamos os fios, o couro cabeludo e a área doadora. Para um primeiro contato, você também pode enviar pelo WhatsApp fotos da região com falhas e da nuca. Nem todo caso tem indicação cirúrgica, e muitas vezes o tratamento clínico é o melhor caminho.",
  },
  {
    q: "Como funciona a avaliação?",
    a: "É uma consulta sem pressa: ouvimos o seu histórico, investigamos as causas da queda e fazemos um exame criterioso, que observa a elasticidade e a densidade dos fios e a área doadora disponível. A partir disso, montamos um planejamento personalizado e explicamos com clareza as possibilidades para o seu caso.",
  },
  {
    q: "Preciso raspar a cabeça antes da avaliação?",
    a: "Não. Preferimos que você venha com o cabelo como está, porque isso nos ajuda a analisar a aparência natural dos fios. Os cabelos são raspados apenas no dia do procedimento, para facilitar a realização da técnica.",
  },
  {
    q: "A anestesia é local ou geral?",
    a: "O transplante é feito com anestesia local, e o paciente permanece acordado durante todo o procedimento. Na avaliação, explicamos cada etapa do dia e as medidas de conforto adotadas.",
  },
  {
    q: "Qual é o diferencial da técnica FUE?",
    a: "Na FUE, as unidades foliculares são retiradas uma a uma, sem a retirada de uma faixa de couro cabeludo. Por isso não há corte linear nem pontos na área doadora, e a recuperação costuma ser mais rápida e confortável do que nas técnicas com retirada de faixa.",
  },
  {
    q: "Como é o pós-operatório?",
    a: "Na maioria dos casos, recomendamos repouso de cerca de um dia, e depois as atividades leves podem ser retomadas, seguindo as orientações médicas. Exercícios e exposição ao sol têm prazos próprios. Você recebe um kit de cuidados e orientações detalhadas, e a equipe acompanha de perto cada fase.",
  },
  {
    q: "Os fios só podem ser retirados da nuca?",
    a: "A nuca é a área doadora mais comum. Quando ela é restrita e não é suficiente para o grau de calvície, os folículos podem ser retirados de outras regiões, como barba, peito e abdômen. Essa possibilidade é definida na avaliação.",
  },
  {
    q: "Mulheres podem fazer?",
    a: "Sim. Muitas mulheres também têm queda causada por alopecia androgenética, ou desejam aumentar a densidade dos fios ou ajustar a linha da testa. A indicação é sempre individual e definida na avaliação.",
  },
  {
    q: "É possível fazer transplante de barba?",
    a: "Sim. O procedimento segue o mesmo princípio do couro cabeludo: os folículos são retirados da área doadora, geralmente a nuca, e implantados nas regiões da barba com falhas.",
  },
  {
    q: "Preciso fazer algum tratamento depois do transplante?",
    a: "Em muitos casos, sim. O acompanhamento após o transplante ajuda a cuidar dos fios implantados e dos que você já tem. O tipo de tratamento e por quanto tempo ele é feito variam de paciente para paciente e são definidos pela equipe.",
  },
  {
    q: "Quando vejo o resultado?",
    a: "O crescimento dos fios é gradual. Os primeiros sinais costumam aparecer nos meses seguintes ao procedimento, e a evolução completa pode levar cerca de um ano. Os resultados variam de pessoa para pessoa.",
  },
];
