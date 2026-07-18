import type { CSSProperties } from 'react'
import { CheckIcon, PlayIcon, ArrowRight } from '@/components/Icons'
import './Construction.css'

const POINTS = [
  'Фотоотчёты с площадки каждую неделю',
  'Видео со строительной площадки',
  'Актуальная степень готовности объектов',
]

export default function Construction() {
  return (
    <section className="section" id="progress">
      <div className="container">
        <div className="construction">
          <div className="construction__text reveal">
            <span className="eyebrow">Прозрачность</span>
            <h2 className="section-title">Мы открыто показываем каждый этап строительства</h2>
            <p className="construction__lead">
              Следите за ходом работ, чтобы быть уверенным в своём будущем доме.
            </p>

            <ul className="construction__list">
              {POINTS.map((p) => (
                <li key={p}>
                  <span className="construction__check">
                    <CheckIcon size={15} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <button className="btn btn-primary construction__cta" data-lead>
              Смотреть ход строительства <ArrowRight size={16} />
            </button>
          </div>

          <div className="construction__media reveal" style={{ '--i': 1 } as CSSProperties}>
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=75"
              alt="Строительная площадка BIY.COM"
              loading="lazy"
            />
            <button className="construction__play" aria-label="Смотреть видео">
              <PlayIcon size={22} />
            </button>
            <div className="construction__progress">
              <div className="construction__progress-head">
                <span>Готовность объекта</span>
                <span className="construction__progress-value">68%</span>
              </div>
              <div className="construction__bar">
                <span style={{ width: '68%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
