import { Logo, ArrowRight, PhoneIcon } from './Icons'
import './Footer.css'

const COLS = [
  { title: 'Компания', links: ['О нас', 'Проекты', 'Новости', 'Вакансии', 'Контакты'] },
  { title: 'Покупателям', links: ['Каталог квартир', 'Рассрочка', 'Ипотека', 'Бартер', 'Ход строительства'] },
  { title: 'Поддержка', links: ['Документы', 'Вопросы и ответы', 'Обратная связь', 'Политика'] },
]

const SOCIALS = [
  { label: 'Instagram', icon: 'IG' },
  { label: 'Telegram', icon: 'TG' },
  { label: 'WhatsApp', icon: 'WA' },
  { label: 'YouTube', icon: 'YT' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" id="contacts">
      <div className="container">
        <div className="footer-cta reveal">
          <div className="footer-cta__text">
            <span className="eyebrow footer-cta__eyebrow">Начните сегодня</span>
            <h2 className="footer-cta__title">Готовы найти свою квартиру в BIY.COM?</h2>
            <p className="footer-cta__sub">
              Оставьте заявку — менеджер подберёт планировку и условия под ваш бюджет.
            </p>
          </div>
          <div className="footer-cta__actions">
            <button className="btn footer-cta__btn" data-lead>
              Оставить заявку <ArrowRight size={16} />
            </button>
            <a href="tel:+996700000000" className="footer-cta__phone">
              <PhoneIcon size={18} /> +996 700 00 00 00
            </a>
          </div>
        </div>

        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <Logo />
            </div>
            <p className="footer__tagline">
              Создаём пространство для изобилия. Своя квартира с первоначальным взносом в 15%.
            </p>
            <div className="footer__socials">
              {SOCIALS.map((s) => (
                <a key={s.label} href="#top" className="footer__social" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__cols">
            {COLS.map((col) => (
              <nav key={col.title} className="footer__col">
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#top">{l}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} BIY.COM. Все права защищены.</span>
          <span>Бишкек, Кыргызстан</span>
        </div>
      </div>
    </footer>
  )
}
