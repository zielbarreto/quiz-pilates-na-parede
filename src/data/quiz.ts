export type QuizOption = {
  text: string
  imageId: string
  imageAlt: string
}

export type QuizQuestion = {
  prompt: string
  imageId: string
  imageAlt: string
  options: [QuizOption, QuizOption, QuizOption]
}

export type QuizResult = {
  title: string
  description: string
  focus: string
  time: string
  frequency: string
  obstacle: string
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
    prompt: 'Se pudesse escolher um foco para a primeira aula, qual seria?',
    imageId: 'avanco',
    imageAlt: 'Vanessa fazendo um avanço no tapete da sala',
    options: [
      { text: 'Modelar a cintura e fortalecer o abdômen.', imageId: '9004773', imageAlt: 'Mulher sentada no tapete durante uma pausa em casa' },
      { text: 'Fortalecer os glúteos e deixar o bumbum mais empinado.', imageId: '6443479', imageAlt: 'Mulher adulta fazendo alongamento em um tapete' },
      { text: 'Fortalecer e definir as pernas.', imageId: '6453532', imageAlt: 'Mulher sorrindo enquanto alonga perto do sofá' },
    ],
  },
  {
    prompt: 'Para você, o que faria o método de Pilates na Parede valer a pena?',
    imageId: 'tenis',
    imageAlt: 'Vanessa amarrando o tênis antes da prática',
    options: [
      { text: 'Aprender a ativar os glúteos que parecem “adormecidos” no agachamento.', imageId: '7500023', imageAlt: 'Mulher adulta se preparando para se movimentar em um tapete' },
      { text: 'Entender como usar o abdômen para manter o tronco firme.', imageId: '6767997', imageAlt: 'Mulher praticando yoga em casa com uma aula online' },
      { text: 'Usar o apoio da parede para trabalhar as pernas com mais controle.', imageId: '8846563', imageAlt: 'Mulher praticando exercícios leves em sua sala' },
    ],
  },
  {
    prompt: 'Num dia corrido, quanto tempo você conseguiria separar só para treinar?',
    imageId: 'prancha',
    imageAlt: 'Vanessa fazendo prancha sobre os antebraços',
    options: [
      { text: 'Até 10 minutos.', imageId: '5262351', imageAlt: 'Mulher fazendo uma postura de equilíbrio dentro de casa' },
      { text: 'Mais de 10 e até 20 minutos.', imageId: '7670111', imageAlt: 'Mulher sentada em um tapete durante uma aula de yoga em casa' },
      { text: 'Mais de 20 minutos.', imageId: '8436951', imageAlt: 'Mulher adulta alongando as pernas em um tapete' },
    ],
  },
  {
    prompt: 'Olhando para a sua semana, quantos dias você reservaria para esse objetivo?',
    imageId: 'gluteos',
    imageAlt: 'Vanessa elevando uma perna com apoio no tapete',
    options: [
      { text: '1 ou 2 dias por semana.', imageId: '4151724', imageAlt: 'Mulher praticando uma postura de yoga em sua sala' },
      { text: '3 ou 4 dias por semana.', imageId: '6246251', imageAlt: 'Mulher adulta praticando yoga em uma sala com plantas' },
      { text: '5 dias ou mais por semana.', imageId: '6975772', imageAlt: 'Mulher sentada em um tapete de yoga no ambiente doméstico' },
    ],
  },
  {
    prompt: 'Quando você pensa “hoje eu treino”, o que mais costuma mudar seus planos?',
    imageId: 'rotina',
    imageAlt: 'Vanessa em pé no escritório',
    options: [
      { text: 'O dia enche e o treino fica para depois.', imageId: '8846094', imageAlt: 'Mulher se alongando em uma sala ensolarada' },
      { text: 'Gasto tempo escolhendo exercícios e acabo desistindo.', imageId: '8846361', imageAlt: 'Mulher em roupa confortável fazendo uma pausa para alongar' },
      { text: 'Começo com vontade, mas perco o ritmo.', imageId: '7155365', imageAlt: 'Mulher se movimentando em um ambiente doméstico' },
    ],
  },
  {
    prompt: 'Qual momento faria você perceber que sua autoestima está mais forte?',
    imageId: 'apoio',
    imageAlt: 'Vanessa apoiando as mãos na parede durante o exercício',
    options: [
      { text: 'Olhar no espelho e gostar mais do que vejo.', imageId: '8520353', imageAlt: 'Mulher em roupa esportiva alongando com apoio de uma parede' },
      { text: 'Vestir uma roupa de que gosto sem ficar me comparando.', imageId: '5132292', imageAlt: 'Mulher fazendo alongamento de perna junto à parede' },
      { text: 'Sentir orgulho por reservar um tempo só para mim.', imageId: '8846582', imageAlt: 'Mulher adulta se alongando em sua sala de estar' },
    ],
  },
  {
    prompt: 'O que faria você abrir a próxima aula, mesmo depois de um dia cheio?',
    imageId: 'tapete',
    imageAlt: 'Mulher desenrolando o tapete na sala',
    options: [
      { text: 'Ter a aula do dia marcada no cronograma. É só apertar o play.', imageId: '8173431', imageAlt: 'Mulher praticando yoga em um ambiente tranquilo de casa' },
      { text: 'Poder estender o tapete em casa e treinar no horário que sobrar.', imageId: '36764381', imageAlt: 'Mulher praticando yoga em uma sala moderna e colorida' },
      { text: 'Ver cada movimento em vídeo e repetir no meu ritmo.', imageId: '30500788', imageAlt: 'Mulher adulta praticando exercício no chão' },
    ],
  },
  {
    prompt: 'Se o programa estivesse aberto no seu celular agora, o que você veria primeiro?',
    imageId: 'tablet',
    imageAlt: 'Vanessa consultando as aulas no tablet',
    options: [
      { text: 'O guia de Pilates para iniciantes.', imageId: '8173427', imageAlt: 'Mulher fazendo exercício na sala de estar' },
      { text: 'As aulas de nível intermediário.', imageId: '6802944', imageAlt: 'Mulher em uma postura de yoga sobre um tapete na sala' },
      { text: 'O bônus Bumbum dos Sonhos.', imageId: '12603754', imageAlt: 'Mulher praticando uma postura de yoga em uma sala iluminada' },
    ],
  },
]

export function getQuizResult(answers: Record<number, number>): QuizResult {
  const answerText = (questionIndex: number) => {
    const selectedIndex = answers[questionIndex] ?? 0
    return questions[questionIndex].options[selectedIndex]?.text ?? questions[questionIndex].options[0].text
  }

  const profiles = [
    {
      title: 'Seu foco é a cintura',
      description: 'Você escolheu modelar a cintura. Na prática, seu ponto de partida é aprender a usar o abdômen para manter o tronco estável durante os movimentos.',
    },
    {
      title: 'Seu foco são os glúteos',
      description: 'Você quer um bumbum mais empinado. O bônus Bumbum dos Sonhos é a parte do programa mais ligada ao seu objetivo de trabalhar os glúteos.',
    },
    {
      title: 'Seu foco são as pernas',
      description: 'Você quer pernas mais fortes e definidas. Ao acompanhar as aulas, vale observar uma mudança concreta: quanto controle você tem ao dobrar os joelhos e voltar à posição inicial.',
    },
  ]

  const selectedProfile = profiles[answers[0] ?? 0] ?? profiles[0]

  return {
    ...selectedProfile,
    focus: answerText(0),
    time: answerText(2),
    frequency: answerText(3),
    obstacle: answerText(4),
  }
}