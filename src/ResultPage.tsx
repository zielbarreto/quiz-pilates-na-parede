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
      <p>Escolha os dias que cabem na sua rotina.</p>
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
      <p className="week-tip" role="status">{days.length ? reminder : 'Marque pelo menos um dia que caiba na sua rotina.'}</p>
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
          <h1 id="plan-title" ref={heading} tabIndex={-1}>Fortaleça <em>{goal.subject}</em> em casa</h1>
          <div className="plan-facts" aria-label="Suas preferências">
            <span><Clock3 />{time.label}</span>
            <span><CalendarDays />{schedule.label} por semana</span>
          </div>
          <div className="first-class">
            <h2>Por onde começar</h2>
            <p>{level.start} {goal.tip}</p>
          </div>
          <Week initialDays={schedule.days} reminder={reminder} />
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
            <p>Abra o cronograma, escolha a aula do dia e acompanhe os movimentos em vídeo, no seu horário.</p>
            <ul>
              <li><Video />9 módulos em vídeo, com 1 aula cada</li>
              <li><CalendarDays />Aquecimento e guias para dois níveis</li>
              <li><Smartphone />Aplicativo, guia de alimentação e 3 bônus</li>
            </ul>
          </div>
          <div className="plan-order">
            <p className="price-caption">Programa completo</p>
            <p className="plan-price">R$ 29,90</p>
            <p className="terms"><strong>R$ 29,39 no Pix</strong> ou R$ 30,89 no cartão à vista.<br />Totais com a taxa da Cakto, sem extras.</p>
            <div className="plan-assurance"><ShieldCheck /> Garantia de 7 dias</div>
            <PurchaseLink />
            <p className="payment-note"><LockKeyhole size={13} /> Pagamento na Cakto em nova aba</p>
          </div>
        </div>
      </section>

      <section className="plan-wrap plan-more" aria-labelledby="more-title">
        <img src={photoPath('tablet', 480)} srcSet={`${photoPath('tablet', 480)} 480w, ${photoPath('tablet', 960)} 960w`}
          sizes="(max-width: 740px) 92vw, 400px" alt="Mulher consultando um tablet na sala" loading="lazy" />
        <div>
          <div className="plan-label">Perguntas frequentes</div>
          <h2 id="more-title">Como usar o programa</h2>
          <p>{time.tip}</p>
          <details>
            <summary>O que vem nos 9 módulos?<ChevronDown /></summary>
            <ol>{modules.map((name, i) => (
              <li key={name}><span>0{i + 1}</span>{name}{name === level.guide && <small>Para você</small>}</li>
            ))}</ol>
          </details>
          <details>
            <summary>Como recebo o acesso?<ChevronDown /></summary>
            <p>Após a aprovação do pagamento, a Cakto envia as instruções para o e-mail informado na compra. Confira também a pasta de spam.</p>
          </details>
          <details>
            <summary>Como funciona a garantia?<ChevronDown /></summary>
            <p>Você tem 7 dias a partir da compra para conhecer o programa. Se decidir não continuar, pode solicitar o reembolso nesse prazo pelo suporte indicado no e-mail de confirmação.</p>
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
