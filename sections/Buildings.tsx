import type { CSSProperties } from 'react'
import type { Building } from '@/lib/types'
import { PinIcon, ClockIcon, ArrowRight } from '@/components/Icons'
import './Buildings.css'

export default function Buildings({ buildings }: { buildings: Building[] }) {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Наши проекты</span>
            <h2 className="section-title">Выберите дом, который подходит именно вам</h2>
          </div>
          <a href="#catalog" className="link-arrow buildings__all">
            Все проекты <ArrowRight size={16} />
          </a>
        </div>

        <div className="buildings__grid">
          {buildings.map((b, i) => (
            <article key={b.id} className="building-card reveal" style={{ '--i': i } as CSSProperties}>
              <div className="building-card__media">
                <img src={b.image} alt={b.name} loading="lazy" />
                <span className={`building-card__status status--${b.status === 'Сдан' ? 'done' : 'progress'}`}>
                  {b.status}
                </span>
                <span className="building-card__chip">
                  <ClockIcon size={14} /> {b.eta}
                </span>
              </div>

              <div className="building-card__body">
                <div className="building-card__top">
                  <h3 className="building-card__name">{b.name}</h3>
                  <p className="building-card__loc">
                    <PinIcon size={14} /> {b.location}
                  </p>
                </div>

                <div className="building-card__meta">
                  <div>
                    <span className="building-card__meta-label">Планировки</span>
                    <span className="building-card__meta-value">{b.rooms}</span>
                  </div>
                  <div>
                    <span className="building-card__meta-label">Цена</span>
                    <span className="building-card__meta-value building-card__price">{b.price}</span>
                  </div>
                </div>

                <button className="btn btn-ghost building-card__btn" data-lead>
                  Подробнее о проекте <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
