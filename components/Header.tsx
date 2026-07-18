'use client'

import { useEffect, useState } from 'react'
import { HeartIcon, UserIcon, ChevronDown, PhoneIcon, Logo } from './Icons'
import './Header.css'

const NAV = [
  { label: 'Проекты', href: '#projects' },
  { label: 'О нас', href: '#about' },
  { label: 'Способы покупки', href: '#solutions' },
  { label: 'Каталог', href: '#catalog' },
  { label: 'Контакты', href: '#contacts' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="header__logo" aria-label="BIY.COM — на главную">
          <Logo />
        </a>

        <nav className={`header__nav ${open ? 'is-open' : ''}`}>
          {NAV.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a href="tel:+996700000000" className="header__phone">
            <PhoneIcon size={16} />
            <span>+996 700 00 00 00</span>
          </a>
          <button className="icon-btn" aria-label="Избранное">
            <HeartIcon />
          </button>
          <button className="header__login">
            <UserIcon size={18} />
            <span>Войти</span>
          </button>
          <button className="header__lang">
            RU <ChevronDown size={14} />
          </button>
          <button
            className={`burger ${open ? 'is-open' : ''}`}
            aria-label="Меню"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
