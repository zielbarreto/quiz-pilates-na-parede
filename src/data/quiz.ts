export type QuizOption = {
  text: string
  imageId: string
  imageAlt: string
}

export type QuizQuestion = {
  topic: string
  hint: string
  prompt: string
  imageId: string
  imageAlt: string
  options: [QuizOption, QuizOption, QuizOption]
}

export const checkoutUrl = 'https://pay.cakto.com.br/325hsrx_494828'

const trackingParameters = ['src', 'sck', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']

export function buildCheckoutUrl() {
  const url = new URL(checkoutUrl)
  const currentParameters = new URLSearchParams(window.location.search)

  trackingParameters.forEach((parameter) => {
    const value = currentParameters.get(parameter)
    if (value && !url.searchParams.has(parameter)) url.searchParams.set(parameter, value)
  })

  return url.toString()
}

export const photoPath = (id: string, width: 360 | 480 | 768 | 960) => `/images/vanessa-${id}-${width}.webp`

export const heroImage = {
  id: 'parede',
  alt: 'Vanessa em roupa de treino junto à parede',
}

export const questions: QuizQuestion[] = [
  {
    topic: 'Seu objetivo',
    prompt: 'O que você mais quer melhorar?',
    hint: 'Escolha o que faz mais diferença pra você hoje.',
    imageId: 'avanco',
    imageAlt: 'Vanessa fazendo um avanço no tapete da sala',
    options: [
      { text: 'Deixar a barriga mais firme e afinar a cintura.', imageId: '9004773', imageAlt: 'Mulher sentada no tapete durante uma pausa em casa' },
      { text: 'Deixar o bumbum mais firme e empinado.', imageId: '6443479', imageAlt: 'Mulher adulta fazendo alongamento em um tapete' },
      { text: 'Ter pernas mais fortes e definidas.', imageId: '6453532', imageAlt: 'Mulher sorrindo enquanto alonga perto do sofá' },
    ],
  },
  {
    topic: 'Sua experiência',
    prompt: 'Você já fez Pilates?',
    hint: 'Sua resposta ajuda a escolher a primeira aula.',
    imageId: 'tenis',
    imageAlt: 'Vanessa amarrando o tênis antes da prática',
    options: [
      { text: 'Nunca fiz. Quero aprender do zero.', imageId: '7500023', imageAlt: 'Mulher adulta se preparando para se movimentar em um tapete' },
      { text: 'Já fiz, mas parei e quero voltar.', imageId: '6767997', imageAlt: 'Mulher praticando yoga em casa com uma aula online' },
      { text: 'Faço Pilates e quero ir além do básico.', imageId: '8846563', imageAlt: 'Mulher praticando exercícios leves em sua sala' },
    ],
  },
  {
    topic: 'Seu tempo',
    prompt: 'Num dia corrido, quanto tempo sobra pra treinar?',
    hint: 'Pode ser só uma pausa entre duas tarefas.',
    imageId: 'prancha',
    imageAlt: 'Vanessa fazendo prancha sobre os antebraços',
    options: [
      { text: 'Até 10 minutos.', imageId: '5262351', imageAlt: 'Mulher fazendo uma postura de equilíbrio dentro de casa' },
      { text: 'De 11 a 20 minutos.', imageId: '7670111', imageAlt: 'Mulher sentada em um tapete durante uma aula de yoga em casa' },
      { text: 'Mais de 20 minutos.', imageId: '8436951', imageAlt: 'Mulher adulta alongando as pernas em um tapete' },
    ],
  },
  {
    topic: 'Sua semana',
    prompt: 'Quantos dias por semana dá pra treinar em casa?',
    hint: 'Pense numa semana normal, mesmo quando a rotina aperta.',
    imageId: 'gluteos',
    imageAlt: 'Vanessa elevando uma perna com apoio no tapete',
    options: [
      { text: '1 ou 2 dias.', imageId: '4151724', imageAlt: 'Mulher praticando uma postura de yoga em sua sala' },
      { text: '3 ou 4 dias.', imageId: '6246251', imageAlt: 'Mulher adulta praticando yoga em uma sala com plantas' },
      { text: '5 dias ou mais.', imageId: '6975772', imageAlt: 'Mulher sentada em um tapete de yoga no ambiente doméstico' },
    ],
  },
  {
    topic: 'Sua maior dificuldade',
    prompt: 'O que mais atrapalha seus treinos?',
    hint: 'Escolha o que mais acontece com você.',
    imageId: 'rotina',
    imageAlt: 'Vanessa em pé no escritório',
    options: [
      { text: 'Cuido de tanta coisa que o treino fica pra depois.', imageId: '8846094', imageAlt: 'Mulher se alongando em uma sala ensolarada' },
      { text: 'Não sei qual exercício fazer e acabo desistindo.', imageId: '8846361', imageAlt: 'Mulher em roupa confortável fazendo uma pausa para alongar' },
      { text: 'Começo animada, mas paro depois de uns dias.', imageId: '7155365', imageAlt: 'Mulher se movimentando em um ambiente doméstico' },
    ],
  },
]
