import { ArrowRight } from '@/components/Icons'
import { stats } from '@/lib/data'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero__grid">
          <article className="hero-card hero-card--green">
            <span className="hero__badge">
              <span className="hero__badge-dot" /> Чёрная пятница · до 31 июля
            </span>
            <div className="hero-card__body">
              <h1 className="hero-card__title">
                Своя квартира с первоначальным взносом в 15%
              </h1>
              <p className="hero-card__text">
                Успейте купить квартиру мечты на специальных условиях до конца акции.
              </p>
            </div>
            <div className="hero-card__actions">
              <button className="btn hero-card__btn" data-lead>
                Выбрать квартиру <ArrowRight size={16} />
              </button>
              <a href="#solutions" className="hero-card__link">
                Способы покупки
              </a>
            </div>
            <div className="hero-card__glow" aria-hidden />
          </article>

          <article className="hero-card hero-card--photo">
            <div className="hero-card__overlay" />
            <div className="hero-card__body hero-card__body--top">
              <span className="hero-card__kicker">BIY.COM</span>
              <h2 className="hero-card__heading">Создаём пространство для изобилия</h2>
              <p className="hero-card__sub">
                Современные жилые комплексы для комфортной жизни вашей семьи.
              </p>
            </div>
          </article>

          <a href="#solutions" className="hero-card hero-card--mini">
            <h3 className="hero-mini__title">Квартира в обмен на автомобиль</h3>
            <p className="hero-mini__text">Обменяйте своё авто на квартиру в BIY.COM.</p>
            <span className="hero-mini__link">
              Как это работает <ArrowRight size={14} />
            </span>
          </a>

          <a href="#catalog" className="hero-card hero-card--mini">
            <h3 className="hero-mini__title">Последние квартиры в ЖК «Гармония»</h3>
            <p className="hero-mini__text">Выберите свою среди последних планировок.</p>
            <span className="hero-mini__link">
              Смотреть квартиры <ArrowRight size={14} />
            </span>
          </a>
        </div>

        <div className="hero__stats reveal">
          {stats.map((s) => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
