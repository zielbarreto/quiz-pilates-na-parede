const goals = [
  {
    subject: 'Barriga mais firme',
    benefit: 'e cintura marcada',
    tip: 'Nos exercícios pra barriga, pause o vídeo e confira se você está na mesma posição da instrutora.',
  },
  {
    subject: 'Bumbum mais firme',
    benefit: 'e empinado',
    tip: 'Pra fortalecer o bumbum, veja também o bônus “Bumbum dos Sonhos”.',
  },
  {
    subject: 'Pernas mais fortes',
    benefit: 'e definidas',
    tip: 'Nos exercícios de pernas, observe como a instrutora usa a parede pra manter o equilíbrio.',
  },
]

const levels = [
  { guide: 'Guia de Pilates Iniciante', action: 'Abra a', lesson: 'aula para iniciantes', tip: 'Acompanhe um movimento de cada vez.' },
  { guide: 'Guia de Pilates Iniciante', action: 'Recomece com a', lesson: 'aula para iniciantes', tip: 'Assim você relembra os movimentos sem pressa.' },
  { guide: 'Guia de Pilates Intermediário', action: 'Siga a', lesson: 'aula de nível intermediário', tip: 'Se tiver dúvida, reveja o movimento na aula para iniciantes.' },
]

const windows = [
  { label: 'Até 10 min', tip: 'Só tem 10 minutos? Veja quanto tempo a aula dura. Se não der pra terminar, anote onde parou pra continuar depois.' },
  { label: '11 a 20 min', tip: 'Se você tem até 20 minutos, deixe a aula escolhida e o espaço livre. Assim você aproveita o tempo pra treinar, sem ficar procurando vídeos.' },
  { label: 'Mais de 20 min', tip: 'Costuma ter mais de 20 minutos, mas hoje sobrou pouco tempo? Deixe a próxima aula escolhida e marque outro horário na sua semana.' },
]

const schedules = [
  { label: '1 ou 2 dias', days: [1, 4] },
  { label: '3 ou 4 dias', days: [0, 2, 4] },
  { label: '5 dias ou mais', days: [0, 1, 3, 4, 5] },
]

const reminders = [
  {
    tip: 'Se o treino fica sempre pra depois, escolha um horário fixo, como antes do banho da noite.',
    benefit: 'O dia passa e não sobra tempo pra você? Com as aulas no celular, dá pra treinar em casa sem perder tempo no caminho até a academia.',
  },
  {
    tip: 'Terminou o treino? Veja no cronograma qual é a próxima aula. Assim você não perde tempo escolhendo.',
    benefit: 'Cansada de procurar exercícios e não saber qual fazer? O cronograma mostra a aula do dia. É só dar o play e seguir a instrutora.',
  },
  {
    tip: 'Perdeu um treino? Volte no próximo dia marcado. Não precisa esperar a segunda-feira pra recomeçar.',
    benefit: 'Começa animada e para depois de uns dias? Com o cronograma, você sabe qual aula vem depois e pode voltar de onde parou.',
  },
]

export function getQuizResult(answers: Record<number, number>) {
  return {
    goal: goals[answers[0]],
    level: levels[answers[1]],
    time: windows[answers[2]],
    schedule: schedules[answers[3]],
    reminder: reminders[answers[4]],
  }
}
