import type { CSSProperties } from 'react'
import type { NewsItem } from '@/lib/types'
import { ArrowRight } from '@/components/Icons'
import './News.css'

const MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
]

function formatDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  if (!m) return iso
  const [, y, mm, dd] = m
  return `${Number(dd)} ${MONTHS[Number(mm) - 1]} ${y}`
}

export default function News({ news }: { news: NewsItem[] }) {
  return (
    <section className="section" id="news">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Медиа</span>
            <h2 className="section-title">Новости BIY.COM</h2>
          </div>
          <a href="#news" className="link-arrow news__all">
            Все новости <ArrowRight size={16} />
          </a>
        </div>

        <div className="news__grid">
          {news.map((n, i) => (
            <a key={n.id} href="#news" className="news-card reveal" style={{ '--i': i } as CSSProperties}>
              <div className="news-card__media">
                <img src={n.image} alt={n.title} loading="lazy" />
                <span className="news-card__tag">{n.tag}</span>
              </div>
              <div className="news-card__body">
                <span className="news-card__date">{formatDate(n.date)}</span>
                <h3 className="news-card__title">{n.title}</h3>
                <span className="news-card__more">
                  Читать <ArrowRight size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
