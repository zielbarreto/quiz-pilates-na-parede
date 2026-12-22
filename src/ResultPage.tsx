import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CalendarDays, Check, ChevronDown, Clock3, Leaf, LockKeyhole, RotateCcw, ShieldCheck, Smartphone, Video } from 'lucide-react'
import { buildCheckoutUrl, photoPath } from './data/quiz'
import { getQuizResult } from './data/result'
import { trackPixelEvent } from './lib/metaPixel'
import './result.css'

const weekdays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']
const modules = [
  'Comece por aqui', 'Guia de alimentação', 'Aquecimento', 'Guia de Pilates Iniciante',
  'Guia de Pilates Intermediário', 'Aplicativo', 'Bônus: Bumbum dos Sonhos',
  'Bônus: Eliminando a Flacidez', 'Bônus: Eliminando a Celulite',
]

function PurchaseLink() {
  return (
    <a className="buy-link" href={buildCheckoutUrl()} target="_blank" rel="noopener noreferrer"
      onClick={() => trackPixelEvent('CheckoutClick', { content_name: 'Pilates na Parede' })}>
      Quero comprar o programa <ArrowRight size={19} aria-hidden="true" />
    </a>
  )
}

function Week({ initialDays, reminder }: { initialDays: number[], reminder: string }) {
  const [days, setDays] = useState(initialDays)
  return (
    <section className="week" aria-labelledby="week-title">
      <h2 id="week-title">Sua primeira semana</h2>
      <p>Toque nos dias em que quer treinar.</p>
      <div className="week-grid" role="group" aria-label="Dias reservados para o Pilates">
        {weekdays.map((day, i) => {
          const picked = days.includes(i)
          return (
            <button key={day} type="button" aria-label={day} aria-pressed={picked}
              onClick={() => setDays(picked ? days.filter(d => d !== i) : [...days, i])}>
              {day.slice(0, 3)}
              <span>{picked && <Check size={14} strokeWidth={3} aria-hidden="true" />}</span>
            </button>
          )
        })}
      </div>
      <p className="week-tip" role="status">{days.length ? reminder : 'Escolha um dia pra começar.'}</p>
    </section>
  )
}

type Props = { answers: Record<number, number>, onRestart: () => void }

export default function ResultPage({ answers, onRestart }: Props) {
  const { goal, level, time, schedule, reminder } = getQuizResult(answers)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [])

  return (
    <section className="plan" aria-labelledby="plan-title">
      <div className="plan-intro plan-wrap">
        <div className="plan-copy">
          <div className="plan-label"><Check size={18} aria-hidden="true" /> Seu resultado</div>
          <h1 id="plan-title" ref={heading} tabIndex={-1}>{goal.subject} <em>{goal.benefit}</em></h1>
          <div className="plan-facts" aria-label="Suas preferências">
            <span><Clock3 />{time.label}</span>
            <span><CalendarDays />{schedule.label} por semana</span>
          </div>
          <div className="first-class">
            <h2>Seu primeiro treino em casa</h2>
            <ol>
              <li><span>1</span><p>Comece pelo vídeo de <strong>aquecimento</strong>.</p></li>
              <li><span>2</span><p>{level.action} <strong>{level.lesson}</strong>. {level.tip}</p></li>
              <li><span>3</span><p>{goal.tip}</p></li>
            </ol>
          </div>
          <Week initialDays={schedule.days} reminder={reminder.tip} />
        </div>
        <figure className="plan-portrait">
          <img src={photoPath('apresentacao', 480)}
            srcSet={`${photoPath('apresentacao', 480)} 480w, ${photoPath('apresentacao', 960)} 960w`}
            sizes="(max-width: 740px) 33vw, 410px" alt="Vanessa em pé junto à parede" fetchPriority="high" />
          <figcaption><Leaf aria-hidden="true" size={17} /> Pilates na Parede</figcaption>
        </figure>
      </div>

      <section className="program" aria-labelledby="program-title">
        <div className="plan-wrap program-inner">
          <div className="program-copy">
            <div className="plan-label">Conheça o programa</div>
            <h2 id="program-title">Pilates na Parede</h2>
            <p>{reminder.benefit}</p>
            <ul>
              <li><Video />9 aulas em vídeo pra seguir no seu ritmo.</li>
              <li><CalendarDays />Aulas para iniciantes e para quem já pratica.</li>
              <li><Smartphone />Aplicativo, guia de alimentação e 3 bônus.</li>
            </ul>
          </div>
          <div className="plan-order">
            <p className="price-caption">Programa completo</p>
            <p className="plan-price">R$ 29,90</p>
            <p className="terms"><strong>R$ 29,39 no Pix</strong> ou R$ 30,89 no cartão à vista.<br />Esses valores já incluem a taxa da Cakto, sem produtos extras.</p>
            <div className="plan-assurance"><ShieldCheck /> Garantia de 7 dias</div>
            <PurchaseLink />
            <p className="payment-note"><LockKeyhole size={13} /> O pagamento abre em outra aba, na Cakto.</p>
          </div>
        </div>
      </section>

      <section className="plan-wrap plan-more" aria-labelledby="more-title">
        <img src={photoPath('tablet', 480)} srcSet={`${photoPath('tablet', 480)} 480w, ${photoPath('tablet', 960)} 960w`}
          sizes="(max-width: 740px) 92vw, 400px" alt="Mulher consultando um tablet na sala" loading="lazy" />
        <div>
          <div className="plan-label">Dúvidas sobre o programa</div>
          <h2 id="more-title">E se o dia for corrido?</h2>
          <p>{time.tip}</p>
          <details>
            <summary>Quais são as 9 aulas?<ChevronDown /></summary>
            <ol>{modules.map((name, i) => (
              <li key={name}><span>0{i + 1}</span>{name}{name === level.guide && <small>Para você</small>}</li>
            ))}</ol>
          </details>
          <details>
            <summary>Como faço pra ver as aulas?<ChevronDown /></summary>
            <p>Assim que o pagamento for aprovado, a Cakto manda as instruções para o e-mail que você usou na compra. Se não encontrar, olhe na pasta de spam.</p>
          </details>
          <details>
            <summary>E se eu não gostar?<ChevronDown /></summary>
            <p>Você tem 7 dias a partir da compra pra pedir seu dinheiro de volta. O contato do suporte está no e-mail de confirmação.</p>
          </details>
          <div className="plan-repeat">
            <p>Programa completo <strong>R$ 29,90</strong></p>
            <PurchaseLink />
            <p className="payment-note">R$ 29,39 no Pix, com a taxa da Cakto e sem extras.</p>
          </div>
        </div>
      </section>
      <button type="button" className="plan-restart" onClick={onRestart}><RotateCcw size={15} /> Refazer o quiz</button>
    </section>
  )
}
