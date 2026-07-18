'use client'

import { useCallback, useEffect, useState } from 'react'
import { PUBLIC_API_URL } from '@/lib/api'
import { CheckIcon } from './Icons'
import './LeadModal.css'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function LeadModal() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', message: '' })

  const close = useCallback(() => {
    setOpen(false)
    // reset after the close animation
    window.setTimeout(() => {
      setStatus('idle')
      setError('')
      setForm({ name: '', phone: '', message: '' })
    }, 250)
  }, [])

  // Open when any [data-lead] element is clicked.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('[data-lead]')) {
        e.preventDefault()
        setOpen(true)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Lock scroll + close on Escape while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setError('')
    try {
      const res = await fetch(`${PUBLIC_API_URL}/api/leads/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        const msg =
          data.phone?.[0] || data.name?.[0] || data.detail || 'Не удалось отправить заявку'
        throw new Error(msg)
      }
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setError((err as Error).message || 'Ошибка сети. Попробуйте позже.')
    }
  }

  if (!open) return null

  return (
    <div className="lead-overlay" onMouseDown={close}>
      <div
        className="lead-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Оставить заявку"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button className="lead-modal__close" onClick={close} aria-label="Закрыть">
          ✕
        </button>

        {status === 'success' ? (
          <div className="lead-success">
            <span className="lead-success__icon">
              <CheckIcon size={28} />
            </span>
            <h3 className="lead-modal__title">Заявка отправлена!</h3>
            <p className="lead-modal__sub">
              Спасибо, {form.name || 'вы оставили заявку'}. Менеджер BIY.COM свяжется с вами в
              ближайшее время.
            </p>
            <button className="btn btn-primary btn-block" onClick={close}>
              Отлично
            </button>
          </div>
        ) : (
          <>
            <h3 className="lead-modal__title">Оставить заявку</h3>
            <p className="lead-modal__sub">
              Оставьте контакты — подберём квартиру и условия под ваш бюджет.
            </p>

            <form className="lead-form" onSubmit={submit}>
              <label className="lead-field">
                <span>Имя</span>
                <input
                  type="text"
                  required
                  placeholder="Ваше имя"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label className="lead-field">
                <span>Телефон</span>
                <input
                  type="tel"
                  required
                  placeholder="+996 700 00 00 00"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>

              <label className="lead-field">
                <span>Комментарий</span>
                <textarea
                  rows={3}
                  placeholder="Какая квартира вас интересует?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>

              {status === 'error' && <p className="lead-error">{error}</p>}

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Отправляем…' : 'Отправить заявку'}
              </button>

              <p className="lead-consent">
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
