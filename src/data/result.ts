const goals = [
  {
    subject: 'seu abdômen',
    tip: 'Ao acompanhar a aula, observe como a instrutora mantém o tronco estável enquanto movimenta as pernas.',
  },
  {
    subject: 'seus glúteos',
    tip: 'Para dar mais atenção aos glúteos, explore também o bônus Bumbum dos Sonhos.',
  },
  {
    subject: 'suas pernas',
    tip: 'Nas aulas, observe como a instrutora usa o apoio da parede para controlar a descida e a subida.',
  },
]

const levels = [
  { guide: 'Guia de Pilates Iniciante', start: 'Abra “Comece por aqui”. Depois, veja o aquecimento e acompanhe o Guia de Pilates Iniciante.' },
  { guide: 'Guia de Pilates Iniciante', start: 'Reveja o aquecimento e retome pelo Guia de Pilates Iniciante para relembrar os movimentos no seu ritmo.' },
  { guide: 'Guia de Pilates Intermediário', start: 'Depois do aquecimento, conheça o Guia de Pilates Intermediário e reveja a versão iniciante quando precisar.' },
]

const windows = [
  { label: 'Até 10 min', tip: 'Nos dias mais curtos, use seus minutos para conhecer a aula e reserve outro horário se precisar de mais tempo para praticar.' },
  { label: '10 a 20 min', tip: 'Com até 20 minutos livres, confira a duração da aula antes de começar e deixe o espaço pronto para aproveitar esse tempo.' },
  { label: 'Mais de 20 min', tip: 'Com mais de 20 minutos disponíveis, aproveite para rever os movimentos com calma antes de acompanhar a aula.' },
]

const schedules = [
  { label: '1 ou 2 dias', days: [1, 4] },
  { label: '3 ou 4 dias', days: [0, 2, 4] },
  { label: '5 dias ou mais', days: [0, 1, 3, 4, 5] },
]

const reminders = [
  'Se o dia costuma ficar cheio, escolha um horário logo depois de algo que você já faz, como tomar o café da manhã.',
  'Para não perder tempo escolhendo, consulte o cronograma no fim de cada treino e anote qual será a próxima aula.',
  'Se perder um dia, retome na próxima data marcada. Assim, uma pausa não vira motivo para abandonar a semana.',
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
