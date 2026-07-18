import type { CSSProperties } from 'react'
import type { Testimonial } from '@/lib/types'
import { StarIcon, QuoteIcon, ArrowRight } from '@/components/Icons'
import './Testimonials.css'

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="section section--paper" id="reviews">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Отзывы</span>
            <h2 className="section-title">Нам доверяют самое важное — будущий дом</h2>
          </div>
          <div className="testimonials__score">
            <div className="testimonials__stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} size={16} />
              ))}
            </div>
            <span>
              <strong>4.9</strong> · более 800 отзывов
            </span>
          </div>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <article key={t.id} className="testimonial-card reveal" style={{ '--i': i } as CSSProperties}>
              <QuoteIcon size={30} className="testimonial-card__quote" />
              <div className="testimonial-card__stars">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <StarIcon key={s} size={14} />
                ))}
              </div>
              <p className="testimonial-card__text">{t.text}</p>
              <div className="testimonial-card__foot">
                <img className="testimonial-card__avatar" src={t.avatar} alt={t.name} loading="lazy" />
                <div>
                  <p className="testimonial-card__name">{t.name}</p>
                  <p className="testimonial-card__role">{t.role}</p>
                </div>
                <button className="testimonial-card__link" data-lead aria-label="Оставить заявку">
                  <ArrowRight size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
