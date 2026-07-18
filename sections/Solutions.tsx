import type { CSSProperties } from 'react'
import { solutions } from '@/lib/data'
import { solutionIcon } from '@/components/Icons'
import './Solutions.css'

export default function Solutions() {
  return (
    <section className="section section--paper" id="solutions">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <div>
            <span className="eyebrow">Способы покупки</span>
            <h2 className="section-title section-title--wide">Простые решения для важных моментов</h2>
          </div>
        </div>

        <div className="solutions__grid">
          {solutions.map((s, i) => {
            const Icon = solutionIcon[s.icon]
            return (
              <article key={s.id} className="solution-card reveal" style={{ '--i': i } as CSSProperties}>
                <span className="solution-card__icon">
                  <Icon size={24} />
                </span>
                <div className="solution-card__text-wrap">
                  <h3 className="solution-card__title">{s.title}</h3>
                  <p className="solution-card__text">{s.text}</p>
                </div>
                <span className="solution-card__num">0{i + 1}</span>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
