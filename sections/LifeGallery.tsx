import type { CSSProperties } from 'react'
import { gallery } from '@/lib/data'
import './LifeGallery.css'

export default function LifeGallery() {
  return (
    <section className="section" id="life">
      <div className="container">
        <div
          className="section-head--center reveal"
          style={{ textAlign: 'center', marginBottom: 34 } as CSSProperties}
        >
          <span className="eyebrow">Сообщество</span>
          <h2 className="section-title section-title--wide" style={{ marginInline: 'auto' } as CSSProperties}>
            Жизнь в BIY.COM
          </h2>
        </div>

        <div className="life__grid reveal">
          {gallery.map((src, i) => (
            <figure key={i} className={`life__item life__item--${i + 1}`}>
              <img src={src} alt="Жизнь в BIY.COM" loading="lazy" />
              <span className="life__shade" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
