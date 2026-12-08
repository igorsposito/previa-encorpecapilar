/** Conteúdo das seções. Textos marcados com CONFIRMAR COM CLIENTE são placeholders. */

export type IconName = "fue" | "trico" | "avaliacao" | "barba";

export const treatments: { icon: IconName; title: string; sub: string; text: string }[] = [
  {
    icon: "fue",
    title: "Transplante Capilar FUE",
    sub: "Unidade folicular a unidade folicular",
    text: "Técnica em que as unidades foliculares são retiradas individualmente da área doadora e implantadas com planejamento de ângulo, direção e densidade, buscando um resultado harmônico com o seu rosto.",
  },
  {
    icon: "trico",
    title: "Tricologia",
    sub: "Diagnóstico e tratamento da queda",
    text: "Investigação das causas da queda e do afinamento dos fios, com exame do couro cabeludo e tricoscopia quando indicada. O tratamento clínico é definido para a sua realidade, com ou sem transplante.",
  },
  {
    icon: "avaliacao",
    title: "Avaliação capilar individual",
    sub: "O primeiro passo de tudo",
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
export const cases = [
  { label: "Caso 01", region: "Linha frontal", before: "", after: "" },
  { label: "Caso 02", region: "Entradas", before: "", after: "" },
  { label: "Caso 03", region: "Coroa", before: "", after: "" },
];

/** CONFIRMAR COM CLIENTE: texto real dos depoimentos e link de cada vídeo. */
export const testimonials = [
  {
    name: "Kátia",
    info: "Paciente Encorpe",
    title: "Um sonho de *adolescência.*",
    text: "Desde muito nova eu convivia com essa insegurança. Na Encorpe encontrei acolhimento, explicações claras em cada etapa e uma equipe que me fez sentir segura do começo ao fim.",
    video: "https://www.instagram.com/encorpecapilar/",
  },
  {
    name: "Mateus",
    info: "Paciente, pós-transplante",
    title: "Acompanhado de perto em *cada fase.*",
    text: "Fui muito bem orientado desde a avaliação. No pós-transplante, a equipe esteve sempre disponível para responder minhas dúvidas, e isso trouxe muita tranquilidade.",
    video: "https://www.instagram.com/encorpecapilar/",
  },
  {
    name: "Paciente Encorpe",
    info: "Avaliação capilar",
    title: "Um atendimento que *acolhe.*",
    text: "Desde a recepção até o médico, todos foram muito atenciosos. Saí da avaliação entendendo o meu caso e confiante para dar o próximo passo.",
    video: "https://www.instagram.com/encorpecapilar/",
  },
];

export const faq = [
  {
    q: "O transplante dói?",
    a: "O procedimento é feito com anestesia local, o que torna a experiência bem tolerada pela maioria dos pacientes. Na avaliação, explicamos cada etapa do dia e as medidas de conforto adotadas durante todo o processo.",
  },
  {
    q: "Quanto tempo dura a recuperação?",
    a: "Em geral, atividades leves podem ser retomadas poucos dias após o procedimento, seguindo as orientações médicas. Exercícios e exposição ao sol têm prazos próprios. Tudo isso é detalhado no seu planejamento individual.",
  },
  {
    q: "O resultado é natural?",
    a: "A técnica FUE permite um planejamento que respeita o ângulo, a direção e a densidade dos fios de cada pessoa, com o objetivo de um aspecto natural. A expectativa é sempre conversada com honestidade durante a avaliação.",
  },
  {
    q: "Quando vejo o resultado final?",
    a: "O crescimento dos fios é gradual. Os primeiros sinais costumam aparecer nos meses seguintes ao procedimento, e a evolução completa pode levar cerca de um ano, variando de acordo com cada organismo.",
  },
  {
    q: "Quem pode fazer?",
    a: "A indicação depende de uma avaliação médica, que considera a causa da queda, a área doadora, o histórico de saúde e as expectativas do paciente. Nem todo caso tem indicação cirúrgica, e muitas vezes o tratamento clínico é o melhor caminho.",
  },
  {
    q: "Como funciona a avaliação?",
    a: "Na consulta, conversamos sobre o seu histórico, examinamos o couro cabeludo e, quando indicado, realizamos a tricoscopia. A partir disso, apresentamos as possibilidades de tratamento de forma clara, para que você decida com segurança.",
  },
];
