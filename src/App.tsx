import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, Heart, Leaf, Sparkles } from 'lucide-react'
import { heroImage, photoPath, questions } from './data/quiz'
import { trackPixelEvent } from './lib/metaPixel'
import ResultPage from './ResultPage'

type Screen = 'welcome' | 'quiz' | 'complete'

function App() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [isAdvancing, setIsAdvancing] = useState(false)
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const completedSteps = useRef(new Set<number>())
  const question = questions[questionIndex]
  const selectedOption = answers[questionIndex]

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current)
    }
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [screen, questionIndex])

  const beginQuiz = () => {
    completedSteps.current.clear()
    setScreen('quiz')
    trackPixelEvent('QuizStart')
  }

  const completeQuiz = () => {
    setIsAdvancing(false)
    setScreen('complete')
    trackPixelEvent('QuizComplete')
  }

  const chooseOption = (optionIndex: number) => {
    if (isAdvancing) return
    setAnswers((previous) => ({ ...previous, [questionIndex]: optionIndex }))

    const completedQuestion = questionIndex + 1
    if (!completedSteps.current.has(completedQuestion)) {
      completedSteps.current.add(completedQuestion)
      trackPixelEvent('QuizStepComplete', { question_number: completedQuestion })
    }

    setIsAdvancing(true)
    advanceTimer.current = setTimeout(() => {
      if (questionIndex === questions.length - 1) {
        completeQuiz()
      } else {
        setQuestionIndex((previous) => previous + 1)
        setIsAdvancing(false)
      }
    }, 380)
  }

  const goBack = () => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current)
    setIsAdvancing(false)
    if (questionIndex > 0) {
      setQuestionIndex((previous) => previous - 1)
    } else {
      setScreen('welcome')
    }
  }

  const restart = () => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current)
    completedSteps.current.clear()
    setAnswers({})
    setQuestionIndex(0)
    setIsAdvancing(false)
    setScreen('welcome')
  }

  return (
    <main className="app-shell min-h-screen bg-sand text-forest">
      {screen !== 'complete' && (
        <header className="site-header">
          <a className="brand" href="#inicio" onClick={(event) => { event.preventDefault(); restart() }} aria-label="Pilates na Parede — início">
            <span className="brand-mark" aria-hidden="true"><Leaf size={18} strokeWidth={1.8} /></span>
            <span className="brand-name">movimento<span>em casa</span></span>
          </a>
          <div className="header-note"><span className="header-dot" /> treine no seu horário</div>
        </header>
      )}

      {screen === 'welcome' && (
        <section className="welcome-stage" aria-labelledby="welcome-title">
          <div className="welcome-copy">
            <span className="eyebrow"><Sparkles size={14} /> QUIZ GRATUITO</span>
            <h1 id="welcome-title">Pilates na Parede <em>para afinar a cintura, empinar o bumbum e definir as pernas em casa</em></h1>
            <p className="welcome-subtitle">Siga uma <strong>sequência de videoaulas</strong> que mostra exatamente quais movimentos fazer, mesmo que você nunca tenha praticado Pilates.</p>
            <button className="primary-button welcome-button" onClick={beginQuiz}>
              DESCOBRIR POR ONDE COMEÇAR <ArrowRight size={18} />
            </button>
            <div className="welcome-points" aria-label="Sobre o quiz">
              <span><Check size={15} /> {questions.length} perguntas</span>
              <span><Heart size={15} /> Resultado na hora</span>
              <span><Check size={15} /> Sem cadastro</span>
            </div>
          </div>
          <div className="welcome-visual">
            <div className="hero-image-frame">
              <img src={photoPath(heroImage.id, 960)} srcSet={`${photoPath(heroImage.id, 360)} 360w, ${photoPath(heroImage.id, 480)} 480w, ${photoPath(heroImage.id, 768)} 768w, ${photoPath(heroImage.id, 960)} 960w`} sizes="(max-width: 680px) 90vw, (max-width: 1024px) 42vw, 480px" alt={heroImage.alt} fetchPriority="high" decoding="async" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} />
              
            </div>
            <span className="hero-caption">Pilates<br />na Parede</span>
          </div>
          <div className="welcome-bottomline"><span>TREINE EM CASA</span><span className="bottomline-rule" /><span>NO HORÁRIO QUE VOCÊ PUDER</span></div>
        </section>
      )}

      {screen === 'quiz' && (
        <section className="quiz-stage" aria-labelledby="question-title">
          <div className="quiz-topline">
            <button className="back-button" onClick={goBack} aria-label={questionIndex === 0 ? 'Voltar para o início' : 'Voltar para a pergunta anterior'}>
              <ArrowLeft size={18} /> <span>Voltar</span>
            </button>
            <span className="question-count">PERGUNTA <strong>{questionIndex + 1}</strong> <i>DE</i> {questions.length}</span>
          </div>
          <div className="progress-track" role="progressbar" aria-label="Progresso do quiz" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={questionIndex + 1}>
            <span className="progress-fill" style={{ width: ((questionIndex + 1) / questions.length) * 100 + '%' }} />
          </div>

          <div className="question-layout question-enter" key={questionIndex}>
            <div className="question-content">
              <span className="eyebrow question-eyebrow"><span className="eyebrow-number">0{questionIndex + 1}</span> {question.topic}</span>
              <h2 id="question-title">{question.prompt}</h2>
              <p className="question-hint">{question.hint}</p>
              <div className="options-list" role="group" aria-label="Alternativas de resposta">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selectedOption === optionIndex
                  return (
                    <button
                      key={option.text}
                      className={isSelected ? 'option-card is-selected' : 'option-card'}
                      onClick={() => chooseOption(optionIndex)}
                      aria-pressed={isSelected}
                      disabled={isAdvancing}
                    >
                      <img src={`/images/${option.imageId}.webp`} alt={option.imageAlt} loading="lazy" decoding="async" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} />
                      <span className="option-shade" />
                      <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                      <span className="option-text">{option.text}</span>
                      <span className="option-check" aria-hidden="true">{isSelected ? <Check size={15} /> : <ChevronRight size={17} />}</span>
                    </button>
                  )
                })}
              </div>
              <p className="privacy-note"><Heart size={13} /> Sem cadastro. A Meta recebe as etapas que você conclui, mas não as suas respostas.</p>
            </div>
            <figure className="question-visual">
              <img src={photoPath(question.imageId, 960)} srcSet={`${photoPath(question.imageId, 480)} 480w, ${photoPath(question.imageId, 960)} 960w`} sizes="(max-width: 680px) 90vw, (max-width: 1024px) 42vw, 480px" alt={question.imageAlt} loading="eager" decoding="async" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} />
              <figcaption><span className="photo-line" /> PILATES NA PAREDE</figcaption>
            </figure>
          </div>
          <div className="quiz-footer"><span>RESULTADO NA HORA</span><span className="footer-dot" /><span>SEM CADASTRO</span></div>
        </section>
      )}

      {screen === 'complete' && <ResultPage answers={answers} onRestart={restart} />}

      <footer className="site-footer">
        <span>© movimento em casa</span>
        <span className="footer-heart"><Heart size={12} /> Pilates na Parede</span>
      </footer>
    </main>
  )
}

export default App
