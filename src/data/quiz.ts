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
    prompt: 'Qual é a sua experiência com Pilates?',
    imageId: 'tenis',
    imageAlt: 'Vanessa amarrando o tênis antes da prática',
    options: [
      { text: 'Nunca fiz Pilates. Quero começar do zero.', imageId: '7500023', imageAlt: 'Mulher adulta se preparando para se movimentar em um tapete' },
      { text: 'Já fiz algumas aulas e quero retomar.', imageId: '6767997', imageAlt: 'Mulher praticando yoga em casa com uma aula online' },
      { text: 'Pratico com frequência e quero avançar.', imageId: '8846563', imageAlt: 'Mulher praticando exercícios leves em sua sala' },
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
]
